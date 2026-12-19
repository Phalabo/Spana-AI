import React from 'react';
import { AlertCircle, Check, FileText, X } from 'lucide-react';
import {
  evaluateStructuredRequirements,
  parseAdvertisedQualificationSentence,
} from '../utils/qualificationChips';
import type { ResumeData } from '../types/resume';
import type {
  EvaluatedRequirementStatus,
  ParsedQualificationRequirements,
} from '../types/vacancy';

interface QualificationRequirementChipsProps {
  sourceText?: string;
  parsed?: ParsedQualificationRequirements;
  candidateResume?: ResumeData | null;
  className?: string;
  useShortLabel?: boolean;
  variant?: 'chips' | 'bullets';
  heading?: string;
}

const CHIP_STYLE_BY_STATUS: Record<EvaluatedRequirementStatus, string> = {
  met: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  partial:
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  missing:
    'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
  unknown:
    'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700',
};

const MARKER_CLASS_BY_STATUS: Record<EvaluatedRequirementStatus, string> = {
  met: 'marker:text-emerald-600 dark:marker:text-emerald-400',
  partial: 'marker:text-amber-500 dark:marker:text-amber-400',
  missing: 'marker:text-rose-500 dark:marker:text-rose-400',
  unknown: 'marker:text-slate-400 dark:marker:text-slate-500',
};

const STATUS_LABEL: Record<EvaluatedRequirementStatus, string> = {
  met: 'Met',
  partial: 'Partially met',
  missing: 'Missing',
  unknown: 'Required',
};

export const QualificationRequirementChips: React.FC<QualificationRequirementChipsProps> = ({
  sourceText = '',
  parsed,
  candidateResume,
  className = '',
  useShortLabel = false,
  variant = 'chips',
  heading,
}) => {
  const effectiveParsed = React.useMemo(() => {
    if (parsed && parsed.requirements.length > 0) return parsed;
    if (!sourceText.trim()) return null;
    const result = parseAdvertisedQualificationSentence(sourceText);
    return result.requirements.length > 0 ? result : null;
  }, [parsed, sourceText]);

  const evaluated = React.useMemo(() => {
    if (!effectiveParsed) return [];
    return evaluateStructuredRequirements(effectiveParsed, candidateResume);
  }, [effectiveParsed, candidateResume]);

  if (!effectiveParsed || evaluated.length === 0) return null;

  if (variant === 'bullets') {
    return (
      <div className={`space-y-1 ${className}`}>
        {heading && (
          <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            {heading}
          </p>
        )}
        <ul
          aria-label="Must-have qualification requirements"
          className="list-disc ml-4 space-y-1 text-[11px] text-slate-700 dark:text-slate-300"
        >
          {evaluated.map(({ requirement, status, matchedEvidence }) => {
            const text = useShortLabel ? requirement.shortLabel : requirement.label;
            const tooltipParts = [STATUS_LABEL[status]];
            if (matchedEvidence) {
              tooltipParts.push(`Matched: ${matchedEvidence}`);
            } else if (status === 'missing') {
              tooltipParts.push('Not found on your CV');
            }
            if (requirement.type === 'nqf_level' && requirement.min_nqf) {
              tooltipParts.push(`Minimum NQF ${requirement.min_nqf} (higher levels accepted)`);
            }
            if (requirement.type === 'field' && requirement.field_match === 'any' && (requirement.fields?.length || 0) > 1) {
              tooltipParts.push('Any one listed field matches');
            }

            return (
              <li
                key={requirement.id}
                aria-label={`${text} — ${STATUS_LABEL[status]}`}
                title={tooltipParts.join(' · ')}
                className={`leading-snug ${MARKER_CLASS_BY_STATUS[status]}`}
              >
                <span className="text-slate-700 dark:text-slate-300 font-medium">{text}</span>
              </li>
            );
          })}
        </ul>
        {effectiveParsed.saqa_recognised && (
          <p className="text-[10px] italic text-slate-500 dark:text-slate-400 leading-snug">
            Note: SAQA-recognised qualification
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={`space-y-1 ${className}`}>
      <div
        role="list"
        aria-label="Must-have qualification requirements"
        className="flex flex-wrap gap-1.5"
      >
        {evaluated.map(({ requirement, status, matchedEvidence }) => {
          const text = useShortLabel ? requirement.shortLabel : requirement.label;
          const tooltipParts = [STATUS_LABEL[status]];
          if (matchedEvidence) {
            tooltipParts.push(`Matched: ${matchedEvidence}`);
          } else if (status === 'missing') {
            tooltipParts.push('Not found on your CV');
          }
          if (requirement.type === 'nqf_level' && requirement.min_nqf) {
            tooltipParts.push(`Minimum NQF ${requirement.min_nqf} (higher levels accepted)`);
          }
          if (requirement.type === 'field' && requirement.field_match === 'any' && (requirement.fields?.length || 0) > 1) {
            tooltipParts.push('Any one listed field matches');
          }

          return (
            <span
              key={requirement.id}
              role="listitem"
              aria-label={`${text} — ${STATUS_LABEL[status]}`}
              title={tooltipParts.join(' · ')}
              className={`inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-0.5 rounded-md border leading-snug max-w-full ${CHIP_STYLE_BY_STATUS[status]}`}
            >
              {status === 'met' && <Check className="w-3 h-3 shrink-0 text-emerald-600 dark:text-emerald-400" />}
              {status === 'partial' && <AlertCircle className="w-3 h-3 shrink-0 text-amber-600 dark:text-amber-400" />}
              {status === 'missing' && <X className="w-3 h-3 shrink-0 text-rose-600 dark:text-rose-400" />}
              <span className="truncate whitespace-normal">{text}</span>
            </span>
          );
        })}
      </div>
      {effectiveParsed.saqa_recognised && (
        <p className="text-[10px] italic text-slate-500 dark:text-slate-400 leading-snug">
          Note: SAQA-recognised qualification
        </p>
      )}
    </div>
  );
};

interface PrerequisitesAsAdvertisedBlockProps {
  sourceText?: string;
  className?: string;
}

export const PrerequisitesAsAdvertisedBlock: React.FC<PrerequisitesAsAdvertisedBlockProps> = ({
  sourceText = '',
  className = '',
}) => {
  const clean = String(sourceText || '').trim();
  if (!clean) return null;

  return (
    <div
      className={`p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 space-y-1 text-[11px] ${className}`}
    >
      <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
        <FileText className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
        <span>Prerequisites (as advertised)</span>
      </h3>
      <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
        {clean}
      </p>
    </div>
  );
};
