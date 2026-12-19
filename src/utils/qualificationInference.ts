export const INFERENCE_FINE_PRINT =
  '“The listed requirement was found missing and is inferred, confirm with listing company or institution”';

export interface InferQualificationParams {
  jobTitle: string;
  licence?: string;
  experience?: string;
  registrations?: string;
  employer?: string;
  statedQualification?: string;
}

export interface InferredQualificationResult {
  inferredText: string;
  inferredBullets: string[];
  nqfLevel?: string;
  rationale?: string;
  finePrint: string;
  source: 'database' | 'llm' | 'deterministic';
  discrepancyFlagged?: boolean;
  titleNotFound?: boolean;
  aiTriggeredReason?: 'title_not_found' | 'discrepancy' | null;
}

const CLIENT_INFER_CACHE_KEY = 'spana_inferred_qualification_cache_v2';
const MEMORY_INFER_CACHE = new Map<string, InferredQualificationResult>();
const INFLIGHT_INFER_REQUESTS = new Map<string, Promise<InferredQualificationResult | null>>();

export function splitInferredTextToBullets(text: string): string[] {
  const clean = String(text || '').trim();
  if (!clean) return [];
  const rawParts = clean
    .split(/\s*(?:\n+|;+|\s+\+\s+|\s+and\s+(?=(?:grade\s*12|matric|national\s+senior|higher\s+certificate|national\s+diploma|diploma|bachelor|degree|nqf\s*level|mbchb|bpharm|b\.?ed|bcom|bsc|bds|bsw|master|phd|red\s+seal|trade\s+test)))\s*/i)
    .map((p) => p.replace(/^[\s•\-*]+/, '').trim())
    .filter((p) => p.length >= 3);
  return Array.from(new Set(rawParts.length > 0 ? rawParts : [clean]));
}

function buildClientCacheKey(params: InferQualificationParams): string {
  return [
    params.jobTitle,
    params.licence || '',
    params.experience || '',
    params.registrations || '',
    params.statedQualification || '',
  ]
    .map((s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim())
    .join('|');
}

function loadPersistedCache(): Record<string, InferredQualificationResult> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(CLIENT_INFER_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function savePersistedCache(key: string, value: InferredQualificationResult): void {
  if (typeof window === 'undefined') return;
  try {
    const current = loadPersistedCache();
    const keys = Object.keys(current);
    if (keys.length > 150) {
      for (const oldKey of keys.slice(0, keys.length - 120)) {
        delete current[oldKey];
      }
    }
    current[key] = value;
    window.localStorage.setItem(CLIENT_INFER_CACHE_KEY, JSON.stringify(current));
  } catch {
    // Ignore quota errors
  }
}

export function readCachedLlmInference(
  params: InferQualificationParams
): InferredQualificationResult | null {
  const key = buildClientCacheKey(params);
  if (!key || !params.jobTitle.trim()) return null;
  const memHit = MEMORY_INFER_CACHE.get(key);
  if (memHit) {
    return {
      ...memHit,
      inferredBullets:
        Array.isArray(memHit.inferredBullets) && memHit.inferredBullets.length > 0
          ? memHit.inferredBullets
          : splitInferredTextToBullets(memHit.inferredText),
      finePrint: INFERENCE_FINE_PRINT,
    };
  }
  const persisted = loadPersistedCache()[key];
  if (persisted?.inferredText) {
    const normalized: InferredQualificationResult = {
      ...persisted,
      inferredBullets:
        Array.isArray(persisted.inferredBullets) && persisted.inferredBullets.length > 0
          ? persisted.inferredBullets
          : splitInferredTextToBullets(persisted.inferredText),
      finePrint: INFERENCE_FINE_PRINT,
    };
    MEMORY_INFER_CACHE.set(key, normalized);
    return normalized;
  }
  return null;
}

export function inferQualificationDeterministic(
  params: InferQualificationParams
): InferredQualificationResult {
  const jobTitle = String(params.jobTitle || '').trim();
  const experience = String(params.experience || '').trim();
  const registrations = String(params.registrations || '').trim();

  const titleLower = jobTitle.toLowerCase();
  const combinedLower = `${jobTitle} ${experience} ${registrations}`.toLowerCase();

  let bullets: string[] = [];
  let nqfLevel: string | undefined;

  if (/\b(dietician|dietitian|dietetics)\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 8';
    bullets = ['Grade 12 (Matric)', 'Bachelor of Science in Dietetics (NQF 8)'];
  } else if (/\bpharmacist\s+assistant\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 4–5';
    bullets = ['Grade 12 (Matric)', 'Higher Certificate (NQF 5) in Pharmacist Assistance'];
  } else if (/\b(pharmacist|pharmacy)\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 8';
    bullets = ['Grade 12 (Matric)', 'Bachelor of Pharmacy (NQF 8)'];
  } else if (/\b(physiotherapist|physiotherapy)\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 8';
    bullets = ['Grade 12 (Matric)', 'Bachelor of Science in Physiotherapy (NQF 8)'];
  } else if (/\b(occupational\s+therap)/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 8';
    bullets = ['Grade 12 (Matric)', 'Bachelor of Science in Occupational Therapy (NQF 8)'];
  } else if (/\b(speech\s+therap|audiolog)/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 8';
    bullets = ['Grade 12 (Matric)', 'Bachelor of Science in Speech-Language Pathology and Audiology (NQF 8)'];
  } else if (/\b(radiographer|radiography|sonographer)\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 6–8';
    bullets = ['Grade 12 (Matric)', 'National Diploma / Diploma (NQF 6) in Radiography'];
  } else if (/\b(clinical\s+associate)\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 7';
    bullets = ['Grade 12 (Matric)', 'Bachelor of Clinical Medical Practice (NQF 7)'];
  } else if (/\b(medical\s+officer|medical\s+practitioner|registrar|physician|surgeon|doctor)\b/i.test(titleLower)) {
    nqfLevel = 'NQF Level 8';
    bullets = ['Grade 12 (Matric)', 'Bachelor of Medicine and Bachelor of Surgery (MBChB · NQF 8)'];
  } else if (/\b(psychologist|clinical\s+psycholog)/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 9';
    bullets = ['Grade 12 (Matric)', "Master's Degree (NQF 9) in Psychology"];
  } else if (/\b(dentist|dental\s+practitioner|oral\s+hygienist|dental\s+therap)\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 7–8';
    bullets = /\boral\s+hygienist\b/i.test(combinedLower)
      ? ['Grade 12 (Matric)', 'Bachelor of Oral Hygiene (NQF 7)']
      : ['Grade 12 (Matric)', 'Bachelor of Dental Surgery (BDS / BChD · NQF 8)'];
  } else if (/\b(social\s+worker|social\s+work)\b/i.test(combinedLower) || /\bsacssp\b/i.test(registrations)) {
    nqfLevel = 'NQF Level 8';
    bullets = ['Grade 12 (Matric)', 'Bachelor of Social Work (NQF 8)'];
  } else if (/\b(nurse|nursing|sanc|midwi(?:fe|fery)|matron|ward\s+sister|nursing\s+sister)\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 6–8';
    bullets = ['Grade 12 (Matric)', 'National Diploma / Diploma (NQF 6) in Nursing'];
  } else if (/\b(account|finance|auditor|bookkeeper|tax|ledger|invoice)\b/i.test(combinedLower) || /\b(saica|saipa)\b/i.test(registrations)) {
    nqfLevel = /\bsaica\b/i.test(registrations) ? 'NQF Level 8' : 'NQF Level 6–7';
    bullets = /\bsaica\b/i.test(registrations)
      ? ['Grade 12 (Matric)', 'Honours Degree (NQF 8) in Accounting (CTA)']
      : ['Grade 12 (Matric)', 'National Diploma / Diploma (NQF 6) in Accounting or Financial Management'];
  } else if (/\banimal\s+health\s+technician\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 6';
    bullets = ['Grade 12 (Matric)', 'National Diploma in Animal Health (NQF 6)'];
  } else if (/\b(hr|human\s+resources?)\s+clerk\b/i.test(titleLower)) {
    nqfLevel = 'NQF Level 4';
    bullets = ['Grade 12 (Matric)'];
  } else if (/\b(mining|miner|mine\s+survey|rock\s+engineer|mineral\s+processing|blasting)\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 6';
    bullets = ['Grade 12 (Matric)', 'NQF Level 6 Diploma in Mining'];
  } else if (/\b(electrical|electrician|electronic|instrumentation)\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 6';
    bullets = ['Grade 12 (Matric)', 'NQF Level 6 Diploma in Electrical Engineering'];
  } else if (/\b(mechanical|fitter|millwright|boilermaker|welder|diesel\s+mechanic)\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 6';
    bullets = ['Grade 12 (Matric)', 'NQF Level 6 Diploma in Mechanical Engineering'];
  } else if (/\b(civil\s+engineer|structural\s+engineer|quantity\s+survey|construction)\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 6';
    bullets = ['Grade 12 (Matric)', 'NQF Level 6 Diploma in Civil Engineering'];
  } else if (/\b(software|developer|programmer|it\s+support|network\s+engineer|systems?\s+admin|ict)\b/i.test(combinedLower)) {
    nqfLevel = 'NQF Level 6';
    bullets = ['Grade 12 (Matric)', 'NQF Level 6 Diploma in Information Technology'];
  } else if (/\b(teacher|educator|lecturer|instructor|tutor)\b/i.test(titleLower) || /\bsace\b/i.test(registrations)) {
    nqfLevel = 'NQF Level 7';
    bullets = ['Grade 12 (Matric)', 'Bachelor of Education (NQF 7)'];
  } else if (/\b(driver|chauffeur|delivery\s+driver|truck\s+driver|courier|operator|cleaner|general\s+worker)\b/i.test(titleLower)) {
    nqfLevel = 'NQF Level 4';
    bullets = ['Grade 12 (Matric)'];
  } else if (/\b(admin|secretary|clerk|reception|office|data\s+captur)/i.test(titleLower)) {
    nqfLevel = 'NQF Level 4';
    bullets = ['Grade 12 (Matric)'];
  } else {
    // Do NOT fabricate non-existent qualifications from arbitrary job title text
    return {
      inferredText: '',
      inferredBullets: [],
      nqfLevel: undefined,
      finePrint: INFERENCE_FINE_PRINT,
      source: 'deterministic',
    };
  }

  return {
    inferredText: bullets.join('; '),
    inferredBullets: bullets,
    nqfLevel,
    finePrint: INFERENCE_FINE_PRINT,
    source: 'deterministic',
  };
}

const INFERENCE_LISTENERS = new Set<() => void>();

export function subscribeInferredQualificationUpdates(listener: () => void): () => void {
  INFERENCE_LISTENERS.add(listener);
  return () => {
    INFERENCE_LISTENERS.delete(listener);
  };
}

export async function requestLlmQualificationInference(
  params: InferQualificationParams
): Promise<InferredQualificationResult | null> {
  const jobTitle = String(params.jobTitle || '').trim();
  if (!jobTitle) return null;

  const cached = readCachedLlmInference(params);
  if (cached) return cached;

  const key = buildClientCacheKey(params);
  const existingFlight = INFLIGHT_INFER_REQUESTS.get(key);
  if (existingFlight) return existingFlight;

  const promise = (async (): Promise<InferredQualificationResult | null> => {
    try {
      const response = await fetch('/api/vacancies/infer-qualification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobTitle,
          licence: params.licence || '',
          experience: params.experience || '',
          registrations: params.registrations || '',
          employer: params.employer || '',
          statedQualification: params.statedQualification || '',
        }),
      });
      if (!response.ok) return null;
      const data = await response.json();
      const rawBullets: string[] = Array.isArray(data?.inferredBullets)
        ? data.inferredBullets.map((b: unknown) => String(b || '').trim()).filter(Boolean)
        : [];
      const inferredText = String(data?.inferredQualification || rawBullets.join('; ') || '').trim();
      if (!inferredText && rawBullets.length === 0) return null;
      const inferredBullets =
        rawBullets.length > 0 ? rawBullets : splitInferredTextToBullets(inferredText);
      const resultSource: 'database' | 'llm' | 'deterministic' =
        data?.source === 'database' ? 'database' : data?.source === 'deterministic' ? 'deterministic' : 'llm';
      const result: InferredQualificationResult = {
        inferredText: inferredBullets.join('; '),
        inferredBullets,
        nqfLevel: typeof data?.nqfLevel === 'string' ? data.nqfLevel.trim() : undefined,
        rationale: typeof data?.rationale === 'string' ? data.rationale.trim() : undefined,
        finePrint: INFERENCE_FINE_PRINT,
        source: resultSource,
        discrepancyFlagged: Boolean(data?.discrepancyFlagged),
        titleNotFound: Boolean(data?.titleNotFound),
        aiTriggeredReason: data?.aiTriggeredReason || null,
      };
      MEMORY_INFER_CACHE.set(key, result);
      savePersistedCache(key, result);
      INFERENCE_LISTENERS.forEach((cb) => {
        try {
          cb();
        } catch {
          // Ignore listener error
        }
      });
      return result;
    } catch {
      return null;
    } finally {
      INFLIGHT_INFER_REQUESTS.delete(key);
    }
  })();

  INFLIGHT_INFER_REQUESTS.set(key, promise);
  return promise;
}
