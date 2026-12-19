import { safeTryParseJson } from './safeFetchJson';

/**
 * Low-latency streaming voice engine for Spana.
 * - Streams raw L16 PCM (24kHz mono 16-bit LE) from /api/gemini/tts-stream and
 *   schedules AudioBuffers progressively so speech starts on the very first chunk.
 * - Caches completed AudioBuffers & raw PCM locally so replays and greetings are instant.
 * - Aborts stale requests immediately on stop/mute and enforces a fast first-byte
 *   timeout before falling back cleanly to chunked Browser SpeechSynthesis.
 */

const DEFAULT_SAMPLE_RATE = 24000;
const FIRST_BYTE_TIMEOUT_MS = 6000;
const TTS_CLIENT_CACHE_MAX = 40;

let sharedAudioCtx: AudioContext | null = null;
let audioUnlocked = false;
let speechSynthPrimed = false;
let unlockerInstalled = false;

const ttsBase64Cache = new Map<string, string>();
const ttsInflightCache = new Map<string, Promise<string | null>>();
const decodedBufferCache = new Map<string, AudioBuffer>();
let ttsQuotaCooldownUntil = 0;

let activeSourceNode: AudioBufferSourceNode | null = null;
const activeStreamSources = new Set<AudioBufferSourceNode>();
let activeStreamAbort: AbortController | null = null;
let activeHtmlAudio: HTMLAudioElement | null = null;
let activeHtmlAudioUrl: string | null = null;
let pendingBlockedPlay: (() => void) | null = null;
let currentPlaySeq = 0;
let lastSynthCancelAt = 0;
let synthDelayTimer: number | null = null;
let synthWatchdogTimer: number | null = null;
const activeUtterances = new Set<SpeechSynthesisUtterance>();

function isTtsInCooldown(): boolean {
  return Date.now() < ttsQuotaCooldownUntil;
}

function setBoundedCache<T>(map: Map<string, T>, key: string, value: T): void {
  if (map.has(key)) {
    map.delete(key);
  } else if (map.size >= TTS_CLIENT_CACHE_MAX) {
    const oldest = map.keys().next().value;
    if (oldest !== undefined) {
      map.delete(oldest);
    }
  }
  map.set(key, value);
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    try {
      sharedAudioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  return sharedAudioCtx;
}

function primeBrowserSpeechSynthesis(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || speechSynthPrimed) {
    return;
  }
  try {
    const synth = window.speechSynthesis;
    synth.getVoices();
    if (synth.paused) {
      synth.resume();
    }
    if (!synth.speaking && !synth.pending) {
      const primer = new SpeechSynthesisUtterance(' ');
      primer.volume = 0;
      primer.rate = 10;
      activeUtterances.add(primer);
      const cleanup = () => {
        activeUtterances.delete(primer);
      };
      primer.onend = cleanup;
      primer.onerror = cleanup;
      synth.speak(primer);
    }
    speechSynthPrimed = true;
  } catch {
    // Ignore browser speech priming errors
  }
}

export function isSpanaAudioUnlocked(): boolean {
  const ctx = getAudioContext();
  return audioUnlocked || Boolean(ctx && ctx.state === 'running');
}

export function unlockSpanaAudio(): void {
  const ctx = getAudioContext();
  if (ctx) {
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch {
      // ignore unlock buffer errors
    }
  }

  primeBrowserSpeechSynthesis();
  audioUnlocked = true;

  if (pendingBlockedPlay) {
    const fn = pendingBlockedPlay;
    pendingBlockedPlay = null;
    fn();
  }
}

export function installSpanaAudioUnlocker(): void {
  if (typeof window === 'undefined' || unlockerInstalled) return;
  unlockerInstalled = true;

  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.getVoices();
    } catch {
      // ignore voice preload errors
    }
  }

  const onGesture = (e: Event) => {
    if ((e.target as HTMLElement | null)?.closest?.('[data-voice-toggle="true"]')) {
      return;
    }
    unlockSpanaAudio();
  };

  window.addEventListener('pointerdown', onGesture, { capture: true, passive: true });
  window.addEventListener('touchstart', onGesture, { capture: true, passive: true });
  window.addEventListener('click', onGesture, { capture: true, passive: true });
  window.addEventListener('keydown', onGesture, { capture: true, passive: true });
}

function clearSynthTimers(): void {
  if (synthDelayTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(synthDelayTimer);
    synthDelayTimer = null;
  }
  if (synthWatchdogTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(synthWatchdogTimer);
    synthWatchdogTimer = null;
  }
}

export function stopSpanaAudio(): void {
  currentPlaySeq += 1;
  pendingBlockedPlay = null;
  clearSynthTimers();

  if (activeStreamAbort) {
    try {
      activeStreamAbort.abort();
    } catch {
      // ignore abort errors
    }
    activeStreamAbort = null;
  }

  for (const node of activeStreamSources) {
    try {
      node.onended = null;
      node.stop();
      node.disconnect();
    } catch {
      // ignore already stopped source
    }
  }
  activeStreamSources.clear();

  if (activeSourceNode) {
    try {
      activeSourceNode.onended = null;
      activeSourceNode.stop();
      activeSourceNode.disconnect();
    } catch {
      // ignore already stopped source
    }
    activeSourceNode = null;
  }

  if (activeHtmlAudio) {
    try {
      activeHtmlAudio.onended = null;
      activeHtmlAudio.onerror = null;
      activeHtmlAudio.pause();
      activeHtmlAudio.currentTime = 0;
    } catch {
      // ignore audio stop errors
    }
    activeHtmlAudio = null;
  }

  if (activeHtmlAudioUrl) {
    URL.revokeObjectURL(activeHtmlAudioUrl);
    activeHtmlAudioUrl = null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) {
        synth.cancel();
        lastSynthCancelAt = Date.now();
      }
      activeUtterances.clear();
    } catch {
      // ignore speechSynthesis cancel errors
    }
  }
}

export function cleanTextForSpeech(text: string): string {
  return text
    .replace(/[*_`#•]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function pcm16BytesToAudioBuffer(
  ctx: AudioContext,
  pcmBytes: Uint8Array,
  sampleRate = DEFAULT_SAMPLE_RATE
): AudioBuffer | null {
  const sampleCount = Math.floor(pcmBytes.byteLength / 2);
  if (sampleCount <= 0) return null;
  const view = new DataView(pcmBytes.buffer, pcmBytes.byteOffset, sampleCount * 2);
  const floatData = new Float32Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    floatData[i] = view.getInt16(i * 2, true) / 32768;
  }
  const buffer = ctx.createBuffer(1, sampleCount, sampleRate);
  buffer.copyToChannel(floatData, 0);
  return buffer;
}

function concatUint8Arrays(chunks: Uint8Array[], totalBytes: number): Uint8Array<ArrayBuffer> {
  const buf = new ArrayBuffer(totalBytes);
  const out = new Uint8Array(buf);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

function pcmBytesToWavBytes(pcmBytes: Uint8Array, sampleRate = DEFAULT_SAMPLE_RATE): Uint8Array<ArrayBuffer> {
  const buf = new ArrayBuffer(44 + pcmBytes.byteLength);
  const out = new Uint8Array(buf);
  const view = new DataView(buf);
  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) out[offset + i] = str.charCodeAt(i);
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + pcmBytes.byteLength, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, pcmBytes.byteLength, true);
  out.set(pcmBytes, 44);
  return out;
}

export async function fetchSpanaTtsBase64(text: string): Promise<string | null> {
  const clean = cleanTextForSpeech(text);
  if (!clean) return null;

  const cached = ttsBase64Cache.get(clean);
  if (cached) return cached;

  if (isTtsInCooldown()) return null;

  const inflight = ttsInflightCache.get(clean);
  if (inflight) return inflight;

  const promise = (async () => {
    const controller = new AbortController();
    const timer =
      typeof window !== 'undefined'
        ? window.setTimeout(() => controller.abort(), 9000)
        : null;
    try {
      const res = await fetch('/api/gemini/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: clean }),
        signal: controller.signal,
      });
      if (timer !== null) window.clearTimeout(timer);
      const data = await safeTryParseJson<any>(res);
      if (res.status === 402 || res.status === 429 || data?.quotaExhausted || data?.billingDepleted) {
        const retrySecs = Number(data?.retryAfterSeconds);
        const cooldownSecs =
          Number.isFinite(retrySecs) && retrySecs > 0 ? Math.min(Math.max(retrySecs, 30), 6 * 3600) : 300;
        ttsQuotaCooldownUntil = Date.now() + cooldownSecs * 1000;
        return null;
      }
      if (!res.ok) {
        ttsQuotaCooldownUntil = Date.now() + 60_000;
        return null;
      }
      if (data?.audioBase64 && typeof data.audioBase64 === 'string') {
        setBoundedCache(ttsBase64Cache, clean, data.audioBase64);
        return data.audioBase64;
      }
      return null;
    } catch {
      if (timer !== null) window.clearTimeout(timer);
      return null;
    } finally {
      ttsInflightCache.delete(clean);
    }
  })();

  ttsInflightCache.set(clean, promise);
  return promise;
}

export function preloadSpanaTts(text: string): void {
  if (typeof window === 'undefined' || !text.trim() || isTtsInCooldown()) return;
  const clean = cleanTextForSpeech(text);
  if (!clean || decodedBufferCache.has(clean) || ttsBase64Cache.has(clean)) return;
  void fetchSpanaTtsBase64(clean).then(async (base64) => {
    if (!base64 || decodedBufferCache.has(clean)) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const bytes = base64ToUint8Array(base64);
      const arrayBuf = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
      const decoded = await ctx.decodeAudioData(arrayBuf);
      setBoundedCache(decodedBufferCache, clean, decoded);
    } catch {
      // ignore eager decode failures
    }
  });
}

function base64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const normalized = base64
    .replace(/^data:[^;]+;base64,/i, '')
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .replace(/\s+/g, '');
  const padLen = (4 - (normalized.length % 4)) % 4;
  const padded = padLen > 0 ? normalized + '='.repeat(padLen) : normalized;
  const binary = atob(padded);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function splitTextForSpeech(text: string, maxLen = 170): string[] {
  const sentences = text.match(/[^.!?]+[.!?]*/g) || [text];
  const chunks: string[] = [];
  let current = '';

  for (const rawSentence of sentences) {
    const sentence = rawSentence.trim();
    if (!sentence) continue;

    if ((current + ' ' + sentence).trim().length <= maxLen) {
      current = (current + ' ' + sentence).trim();
    } else {
      if (current) chunks.push(current);
      if (sentence.length <= maxLen) {
        current = sentence;
      } else {
        const words = sentence.split(/\s+/);
        let piece = '';
        for (const word of words) {
          if ((piece + ' ' + word).trim().length <= maxLen) {
            piece = (piece + ' ' + word).trim();
          } else {
            if (piece) chunks.push(piece);
            piece = word;
          }
        }
        current = piece;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks.length > 0 ? chunks : [text];
}

function pickPreferredFemaleEnglishVoice(synth: SpeechSynthesis): SpeechSynthesisVoice | null {
  const voices = synth.getVoices();
  if (!voices || voices.length === 0) return null;
  return (
    voices.find((v) => /en[-_]za/i.test(v.lang) && /female|libby|leah|tessa|kore/i.test(v.name)) ||
    voices.find(
      (v) =>
        /en/i.test(v.lang) &&
        /female|samantha|karen|victoria|libby|sonia|aria|jenny|zira|hazel|susan|natural|google uk english female|google us english/i.test(
          v.name
        )
    ) ||
    voices.find((v) => /en[-_]za|en[-_]gb|en[-_]us|en/i.test(v.lang)) ||
    null
  );
}

function speakWithBrowserSynthesis(
  cleanText: string,
  seq: number,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
    onBlocked?: () => void;
  }
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  const synth = window.speechSynthesis;
  const chunks = splitTextForSpeech(cleanText);
  let hasNotifiedStart = false;

  const beginChunks = () => {
    if (currentPlaySeq !== seq) return;
    try {
      if (synth.paused) {
        synth.resume();
      }
    } catch {
      // ignore resume errors
    }

    const preferredVoice = pickPreferredFemaleEnglishVoice(synth);

    const speakChunkAt = (index: number) => {
      if (currentPlaySeq !== seq) return;
      if (index >= chunks.length) {
        clearSynthTimers();
        callbacks?.onEnd?.();
        return;
      }

      const chunkText = chunks[index];
      const utterance = new SpeechSynthesisUtterance(chunkText);
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      utterance.rate = 1.02;
      utterance.pitch = 1.05;
      utterance.volume = 1;

      activeUtterances.add(utterance);
      let chunkSettled = false;
      let chunkStarted = false;

      const finishChunk = (advance: boolean) => {
        if (chunkSettled) return;
        chunkSettled = true;
        clearSynthTimers();
        activeUtterances.delete(utterance);
        if (currentPlaySeq !== seq) return;
        if (advance) {
          speakChunkAt(index + 1);
        } else {
          callbacks?.onEnd?.();
        }
      };

      utterance.onstart = () => {
        if (currentPlaySeq !== seq) return;
        chunkStarted = true;
        if (!hasNotifiedStart) {
          hasNotifiedStart = true;
          callbacks?.onStart?.();
        }
      };

      utterance.onend = () => {
        finishChunk(true);
      };

      utterance.onerror = (ev) => {
        if (currentPlaySeq !== seq) {
          activeUtterances.delete(utterance);
          return;
        }
        clearSynthTimers();
        activeUtterances.delete(utterance);
        if (!chunkStarted && (ev.error === 'not-allowed' || ev.error === 'audio-busy')) {
          chunkSettled = true;
          callbacks?.onBlocked?.();
        } else if (ev.error === 'interrupted' || ev.error === 'canceled') {
          chunkSettled = true;
          callbacks?.onEnd?.();
        } else {
          finishChunk(true);
        }
      };

      try {
        if (synth.paused) {
          synth.resume();
        }
        synth.speak(utterance);
        if (!hasNotifiedStart) {
          hasNotifiedStart = true;
          callbacks?.onStart?.();
        }

        const maxDurationMs = Math.max(9000, chunkText.length * 140);
        synthWatchdogTimer = window.setTimeout(() => {
          if (currentPlaySeq !== seq || chunkSettled) return;
          if (!chunkStarted && !synth.speaking && !synth.pending) {
            chunkSettled = true;
            activeUtterances.delete(utterance);
            if (index === 0 && !isSpanaAudioUnlocked()) {
              callbacks?.onBlocked?.();
            } else {
              callbacks?.onEnd?.();
            }
            return;
          }
          finishChunk(true);
        }, maxDurationMs);
      } catch {
        activeUtterances.delete(utterance);
        callbacks?.onEnd?.();
      }
    };

    speakChunkAt(0);
  };

  try {
    if (synth.speaking || synth.pending) {
      synth.cancel();
      lastSynthCancelAt = Date.now();
    }
    const elapsedSinceCancel = Date.now() - lastSynthCancelAt;
    const waitMs = elapsedSinceCancel < 80 ? 80 - elapsedSinceCancel : 0;

    if (waitMs > 0) {
      synthDelayTimer = window.setTimeout(beginChunks, waitMs);
    } else {
      beginChunks();
    }
    return true;
  } catch {
    return false;
  }
}

function playDecodedAudioBuffer(
  ctx: AudioContext,
  audioBuffer: AudioBuffer,
  seq: number,
  callbacks?: { onStart?: () => void; onEnd?: () => void }
): void {
  if (currentPlaySeq !== seq) return;
  try {
    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);
    activeSourceNode = source;
    source.onended = () => {
      if (activeSourceNode === source) {
        activeSourceNode = null;
      }
      if (currentPlaySeq === seq) {
        callbacks?.onEnd?.();
      }
    };
    source.start(0);
    callbacks?.onStart?.();
  } catch {
    if (currentPlaySeq === seq) {
      callbacks?.onEnd?.();
    }
  }
}

function playWavBytesWithHtmlAudio(
  bytes: Uint8Array<ArrayBuffer>,
  seq: number,
  callbacks?: { onStart?: () => void; onEnd?: () => void; onBlocked?: () => void; onError?: () => void }
): void {
  if (currentPlaySeq !== seq) return;
  const blob = new Blob([bytes], { type: 'audio/wav' });
  const url = URL.createObjectURL(blob);
  activeHtmlAudioUrl = url;
  const audio = new Audio(url);
  activeHtmlAudio = audio;

  const cleanupUrl = () => {
    if (activeHtmlAudio === audio) activeHtmlAudio = null;
    if (activeHtmlAudioUrl === url) {
      URL.revokeObjectURL(url);
      activeHtmlAudioUrl = null;
    }
  };

  audio.onended = () => {
    cleanupUrl();
    if (currentPlaySeq === seq) {
      callbacks?.onEnd?.();
    }
  };
  audio.onerror = () => {
    cleanupUrl();
    if (currentPlaySeq === seq) {
      callbacks?.onError?.();
    }
  };

  void audio.play().then(
    () => {
      if (currentPlaySeq === seq) {
        audioUnlocked = true;
        callbacks?.onStart?.();
      }
    },
    () => {
      cleanupUrl();
      if (currentPlaySeq === seq) {
        callbacks?.onBlocked?.();
      }
    }
  );
}

/**
 * Progressive streaming player: opens /api/gemini/tts-stream and begins playing
 * raw L16 PCM AudioBuffers as soon as the first delta arrives from Gemini TTS.
 * Returns 'started' | 'blocked' | 'failed'.
 */
async function tryStreamSpanaTts(
  clean: string,
  seq: number,
  ctx: AudioContext,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
    onBlocked?: () => void;
  }
): Promise<'started' | 'blocked' | 'failed'> {
  if (typeof ReadableStream === 'undefined' || typeof fetch === 'undefined') {
    return 'failed';
  }

  const controller = new AbortController();
  activeStreamAbort = controller;
  let firstByteTimer: number | null =
    typeof window !== 'undefined'
      ? window.setTimeout(() => controller.abort(), FIRST_BYTE_TIMEOUT_MS)
      : null;

  const clearFirstByteTimer = () => {
    if (firstByteTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(firstByteTimer);
      firstByteTimer = null;
    }
  };

  try {
    const res = await fetch('/api/gemini/tts-stream', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: clean }),
      signal: controller.signal,
    });

    if (currentPlaySeq !== seq) {
      clearFirstByteTimer();
      return 'started';
    }

    if (!res.ok) {
      clearFirstByteTimer();
      const data = await safeTryParseJson<any>(res);
      if (res.status === 402 || res.status === 429 || data?.quotaExhausted || data?.billingDepleted) {
        const retrySecs = Number(data?.retryAfterSeconds);
        const cooldownSecs =
          Number.isFinite(retrySecs) && retrySecs > 0 ? Math.min(Math.max(retrySecs, 30), 6 * 3600) : 300;
        ttsQuotaCooldownUntil = Date.now() + cooldownSecs * 1000;
      } else {
        ttsQuotaCooldownUntil = Date.now() + 60_000;
      }
      return 'failed';
    }

    if (!res.body) {
      clearFirstByteTimer();
      return 'failed';
    }

    const headerRate = Number(res.headers.get('X-Audio-Sample-Rate'));
    const sampleRate = Number.isFinite(headerRate) && headerRate > 0 ? headerRate : DEFAULT_SAMPLE_RATE;

    const reader = res.body.getReader();
    const collectedPcm: Uint8Array[] = [];
    let collectedBytes = 0;
    let carryByte: number | null = null;
    let nextStartTime = 0;
    let startedPlayback = false;
    let streamComplete = false;
    let activeCount = 0;
    let endedNotified = false;

    const maybeFinish = () => {
      if (streamComplete && activeCount === 0 && !endedNotified && currentPlaySeq === seq) {
        endedNotified = true;
        callbacks?.onEnd?.();
      }
    };

    const schedulePcmChunk = (evenBytes: Uint8Array) => {
      const audioBuf = pcm16BytesToAudioBuffer(ctx, evenBytes, sampleRate);
      if (!audioBuf || currentPlaySeq !== seq) return;

      const source = ctx.createBufferSource();
      source.buffer = audioBuf;
      source.connect(ctx.destination);
      activeStreamSources.add(source);
      activeCount += 1;

      const startAt = startedPlayback
        ? Math.max(nextStartTime, ctx.currentTime + 0.015)
        : ctx.currentTime + 0.04;
      nextStartTime = startAt + audioBuf.duration;

      source.onended = () => {
        activeStreamSources.delete(source);
        activeCount -= 1;
        maybeFinish();
      };

      source.start(startAt);

      if (!startedPlayback) {
        startedPlayback = true;
        callbacks?.onStart?.();
      }
    };

    const pushIncomingBytes = (rawChunk: Uint8Array) => {
      if (rawChunk.byteLength === 0) return;

      let merged: Uint8Array;
      if (carryByte !== null) {
        merged = new Uint8Array(1 + rawChunk.byteLength);
        merged[0] = carryByte;
        merged.set(rawChunk, 1);
        carryByte = null;
      } else {
        merged = rawChunk;
      }

      if (merged.byteLength % 2 === 1) {
        carryByte = merged[merged.byteLength - 1];
        merged = merged.subarray(0, merged.byteLength - 1);
      }
      if (merged.byteLength === 0) return;

      const copy = new Uint8Array(merged.byteLength);
      copy.set(merged);
      collectedPcm.push(copy);
      collectedBytes += copy.byteLength;

      if (ctx.state === 'running') {
        schedulePcmChunk(copy);
      }
    };

    // Read progressively until stream ends
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (currentPlaySeq !== seq) {
        clearFirstByteTimer();
        return 'started';
      }
      if (value && value.byteLength > 0) {
        clearFirstByteTimer();
        if (!startedPlayback && ctx.state === 'suspended') {
          try {
            await Promise.race([
              ctx.resume(),
              new Promise((resolve) => setTimeout(resolve, 120)),
            ]);
          } catch {
            // ignore resume error before user gesture
          }
        }
        pushIncomingBytes(value);
      }
    }

    clearFirstByteTimer();
    streamComplete = true;

    if (currentPlaySeq !== seq) return 'started';
    if (collectedBytes === 0) return 'failed';

    const fullPcm = concatUint8Arrays(collectedPcm, collectedBytes);
    const fullBuffer = pcm16BytesToAudioBuffer(ctx, fullPcm, sampleRate);
    if (fullBuffer) {
      setBoundedCache(decodedBufferCache, clean, fullBuffer);
    }

    if (startedPlayback) {
      maybeFinish();
      return 'started';
    }

    // AudioContext stayed suspended before first user gesture — cache is warmed; try HTMLAudioElement once
    const wavBytes = pcmBytesToWavBytes(fullPcm, sampleRate);
    await new Promise<void>((resolve) => {
      playWavBytesWithHtmlAudio(wavBytes, seq, {
        onStart: () => {
          callbacks?.onStart?.();
          resolve();
        },
        onEnd: () => {
          callbacks?.onEnd?.();
          resolve();
        },
        onBlocked: () => {
          pendingBlockedPlay = () => {
            if (currentPlaySeq === seq && fullBuffer) {
              playDecodedAudioBuffer(ctx, fullBuffer, seq, callbacks);
            }
          };
          callbacks?.onBlocked?.();
          resolve();
        },
        onError: () => {
          callbacks?.onEnd?.();
          resolve();
        },
      });
    });
    return 'started';
  } catch {
    clearFirstByteTimer();
    return 'failed';
  } finally {
    if (activeStreamAbort === controller) {
      activeStreamAbort = null;
    }
  }
}

export async function playSpanaSpeech(
  text: string,
  callbacks?: {
    onLoading?: () => void;
    onStart?: () => void;
    onEnd?: () => void;
    onBlocked?: () => void;
  }
): Promise<void> {
  const clean = cleanTextForSpeech(text);
  if (!clean) {
    callbacks?.onEnd?.();
    return;
  }

  installSpanaAudioUnlocker();
  stopSpanaAudio();
  const seq = currentPlaySeq;

  const fallbackToBrowserVoice = () => {
    if (currentPlaySeq !== seq) return;
    const started = speakWithBrowserSynthesis(clean, seq, {
      onStart: callbacks?.onStart,
      onEnd: callbacks?.onEnd,
      onBlocked: () => {
        if (currentPlaySeq === seq) {
          pendingBlockedPlay = () => {
            if (currentPlaySeq === seq) {
              speakWithBrowserSynthesis(clean, seq, callbacks);
            }
          };
          callbacks?.onBlocked?.();
        }
      },
    });
    if (!started && currentPlaySeq === seq) {
      callbacks?.onEnd?.();
    }
  };

  const ctx = getAudioContext();

  // Fast Path 1: already decoded in memory -> instant 0ms playback!
  const cachedDecoded = decodedBufferCache.get(clean);
  if (cachedDecoded && ctx) {
    if (ctx.state === 'suspended') {
      try {
        await Promise.race([
          ctx.resume(),
          new Promise((resolve) => setTimeout(resolve, 120)),
        ]);
      } catch {
        // ignore before gesture
      }
    }
    if (currentPlaySeq !== seq) return;
    if (ctx.state === 'running') {
      playDecodedAudioBuffer(ctx, cachedDecoded, seq, callbacks);
      return;
    }
  }

  // Fast Path 2: base64 WAV already cached -> decode & play immediately
  const cachedBase64 = ttsBase64Cache.get(clean);
  if (cachedBase64 && ctx) {
    try {
      const bytes = base64ToUint8Array(cachedBase64);
      const arrayBuf = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
      const decoded = await ctx.decodeAudioData(arrayBuf);
      setBoundedCache(decodedBufferCache, clean, decoded);
      if (currentPlaySeq !== seq) return;
      if (ctx.state === 'suspended') {
        try {
          await Promise.race([
            ctx.resume(),
            new Promise((resolve) => setTimeout(resolve, 120)),
          ]);
        } catch {
          // ignore
        }
      }
      if (ctx.state === 'running') {
        playDecodedAudioBuffer(ctx, decoded, seq, callbacks);
        return;
      }
      playWavBytesWithHtmlAudio(bytes, seq, {
        onStart: callbacks?.onStart,
        onEnd: callbacks?.onEnd,
        onBlocked: () => {
          pendingBlockedPlay = () => {
            if (currentPlaySeq === seq) {
              playDecodedAudioBuffer(ctx, decoded, seq, callbacks);
            }
          };
          callbacks?.onBlocked?.();
        },
        onError: () => fallbackToBrowserVoice(),
      });
      return;
    } catch {
      // Fall through to streaming/fallback
    }
  }

  // If TTS quota is cooling down, fall back immediately with zero loading delay
  if (isTtsInCooldown()) {
    fallbackToBrowserVoice();
    return;
  }

  callbacks?.onLoading?.();

  // Fast Path 3: Progressive PCM streaming over AudioContext (starts speaking on first delta)
  if (ctx) {
    const streamResult = await tryStreamSpanaTts(clean, seq, ctx, callbacks);
    if (currentPlaySeq !== seq || streamResult === 'started' || streamResult === 'blocked') {
      return;
    }
  }

  // Fallback: instant browser SpeechSynthesis if streaming failed or timed out
  if (currentPlaySeq === seq) {
    fallbackToBrowserVoice();
  }
}
