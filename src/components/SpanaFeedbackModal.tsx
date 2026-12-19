import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, MessageSquare, Send, Star, X } from 'lucide-react';
import { SpanaReactionAvatar } from './SpanaReactionAvatar';
import { safeTryParseJson } from '../utils/safeFetchJson';

export interface SpanaFeedbackModalProps {
  isOpen: boolean;
  onClose: (reason: 'skipped' | 'submitted') => void;
  userEmail?: string;
  userName?: string;
  cvCompletenessScore?: number;
}

const QUICK_TAGS = [
  'Easy to use',
  'Needs better suggestions',
  'Search missing options',
  'Layout / formatting',
  'Job matching',
];

export const SpanaFeedbackModal: React.FC<SpanaFeedbackModalProps> = ({
  isOpen,
  onClose,
  userEmail,
  userName,
  cvCompletenessScore,
}) => {
  const [rating, setRating] = useState<number>(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [message, setMessage] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        onClose(submitted ? 'submitted' : 'skipped');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, submitted, submitting]);

  if (!isOpen) return null;

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const canSubmit = rating > 0 || selectedTags.length > 0 || message.trim().length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rating: rating || undefined,
          topics: selectedTags,
          message: message.trim(),
          userEmail: userEmail || undefined,
          userName: userName || undefined,
          cvCompletenessScore,
          source: 'post_cv_draft',
        }),
      });
      const data = await safeTryParseJson<{ ok?: boolean; error?: string }>(res);
      if (!res.ok || data?.ok === false) {
        setErrorMsg(data?.error || 'Could not send feedback right now. Please try again or skip.');
        return;
      }
      setSubmitted(true);
      window.setTimeout(() => {
        onClose('submitted');
      }, 1100);
    } catch {
      setErrorMsg('Network error while sending feedback. You can skip and try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spana-feedback-title"
      onClick={() => {
        if (!submitting) onClose(submitted ? 'submitted' : 'skipped');
      }}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 p-4 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <SpanaReactionAvatar
              state={submitted ? 'thank_you' : 'curious'}
              size="md"
            />
            <div className="min-w-0">
              <h2
                id="spana-feedback-title"
                className="text-sm font-bold text-slate-900 dark:text-white leading-tight"
              >
                {submitted ? 'Thank you for your feedback!' : 'Your CV draft is ready!'}
              </h2>
              <p className="text-[11.5px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                {submitted
                  ? 'Spana has shared your suggestions with the team.'
                  : 'Got a quick suggestion or feedback to help Spana improve?'}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close feedback prompt"
            onClick={() => onClose(submitted ? 'submitted' : 'skipped')}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 flex flex-col items-center text-center gap-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              We really appreciate you taking a moment to share your thoughts.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-4 space-y-4">
            {/* Rating */}
            <div className="space-y-1.5">
              <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-300">
                How was drafting your CV?
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= rating;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} out of 5`}
                      className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'border-amber-300 bg-amber-50 dark:bg-amber-950/40 text-amber-500'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-300 dark:text-slate-600 hover:text-amber-400'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${active ? 'fill-amber-400' : ''}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick topic chips */}
            <div className="space-y-1.5">
              <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-300">
                What stood out? <span className="font-normal text-slate-400">(Optional)</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TAGS.map((tag) => {
                  const selected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Suggestion box */}
            <div className="space-y-1.5">
              <label
                htmlFor="spana-feedback-textarea"
                className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-300"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Suggestions or feedback</span>
              </label>
              <textarea
                id="spana-feedback-textarea"
                rows={3}
                maxLength={1000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us anything that was confusing, missing, or worked well..."
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
              />
            </div>

            {errorMsg && (
              <p className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                {errorMsg}
              </p>
            )}

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => onClose('skipped')}
                disabled={submitting}
                className="px-3.5 py-2 rounded-lg text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-50"
              >
                Skip
              </button>
              <button
                type="submit"
                disabled={!canSubmit || submitting}
                className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                <span>{submitting ? 'Sending...' : 'Send Feedback'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
