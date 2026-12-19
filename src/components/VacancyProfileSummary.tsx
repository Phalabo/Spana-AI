import React from 'react';
import { Briefcase } from 'lucide-react';
import { SpanaReactionAvatar } from './SpanaReactionAvatar';
import {
  inferQualificationDeterministic,
  readCachedLlmInference,
  requestLlmQualificationInference,
  type InferredQualificationResult,
} from '../utils/qualificationInference';
import {
  extractVacancyProfileBuckets,
  type VacancyProfileContext,
} from '../utils/vacancyProfileBuckets';
import { evaluateVacancyProfileComparison } from '../utils/vacancyProfileComparison';
import { applySpanaFixToSections } from '../utils/vacancyCardQualityCheck';
import type { ResumeData } from '../types/resume';
import type {
  ApplyFourSectionScoreBreakdown,
  VacancyQualificationRequirements,
  VacancySpanaFixSnapshot,
  VacancyStructuredSections,
} from '../types/vacancy';

interface VacancyProfileSummaryProps {
  sections: VacancyStructuredSections;
  scoreBreakdown?: ApplyFourSectionScoreBreakdown;
  qualificationRequirements?: VacancyQualificationRequirements;
  advantageousRequirements?: string[];
  extraCompetencies?: string[];
  extraAptitudes?: string[];
  extraSkills?: string[];
  vacancyContext?: VacancyProfileContext;
  candidateResume?: ResumeData | null;
  savedSpanaFix?: VacancySpanaFixSnapshot | null;
  title?: string;
}

export const VacancyProfileSummary: React.FC<VacancyProfileSummaryProps> = ({
  sections,
  scoreBreakdown,
  qualificationRequirements,
  advantageousRequirements = [],
  extraCompetencies = [],
  extraAptitudes = [],
  extraSkills = [],
  vacancyContext,
  candidateResume,
  savedSpanaFix,
  title = 'Vacancy-Profile Comparison:',
}) => {
  const effectiveSections = React.useMemo(
    () => (savedSpanaFix ? applySpanaFixToSections(sections, savedSpanaFix) : sections),
    [sections, savedSpanaFix]
  );

  const buckets = React.useMemo(
    () =>
      extractVacancyProfileBuckets({
        sections: effectiveSections,
        scoreBreakdown: savedSpanaFix ? undefined : scoreBreakdown,
        qualificationRequirements,
        advantageousRequirements,
        extraCompetencies,
        extraAptitudes,
        extraSkills,
        vacancyContext,
      }),
    [
      effectiveSections,
      savedSpanaFix,
      scoreBreakdown,
      qualificationRequirements,
      advantageousRequirements,
      extraCompetencies,
      extraAptitudes,
      extraSkills,
      vacancyContext,
    ]
  );

  const {
    isQualificationsEmpty,
    inferJobTitle,
    inferLicence,
    inferExperience,
    inferRegistrations,
    inferEmployer,
  } = buckets;

  const [llmInferred, setLlmInferred] = React.useState<InferredQualificationResult | null>(() => {
    if (!isQualificationsEmpty || !inferJobTitle) return null;
    return readCachedLlmInference({
      jobTitle: inferJobTitle,
      licence: inferLicence,
      experience: inferExperience,
      registrations: inferRegistrations,
      employer: inferEmployer,
    });
  });

  React.useEffect(() => {
    if (!isQualificationsEmpty || !inferJobTitle) {
      return;
    }
    const params = {
      jobTitle: inferJobTitle,
      licence: inferLicence,
      experience: inferExperience,
      registrations: inferRegistrations,
      employer: inferEmployer,
    };
    const cached = readCachedLlmInference(params);
    if (cached) {
      setLlmInferred(cached);
      return;
    }
    let cancelled = false;
    void requestLlmQualificationInference(params).then((res) => {
      if (!cancelled && res) {
        setLlmInferred(res);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [
    isQualificationsEmpty,
    inferJobTitle,
    inferLicence,
    inferExperience,
    inferRegistrations,
    inferEmployer,
  ]);

  const effectiveInferredQualification = React.useMemo(() => {
    if (!isQualificationsEmpty || !inferJobTitle) return null;
    if (llmInferred) return llmInferred;
    return inferQualificationDeterministic({
      jobTitle: inferJobTitle,
      licence: inferLicence,
      experience: inferExperience,
      registrations: inferRegistrations,
      employer: inferEmployer,
    });
  }, [
    isQualificationsEmpty,
    inferJobTitle,
    llmInferred,
    inferLicence,
    inferExperience,
    inferRegistrations,
    inferEmployer,
  ]);

  const comparisonResult = React.useMemo(
    () =>
      evaluateVacancyProfileComparison({
        sections: effectiveSections,
        scoreBreakdown: savedSpanaFix ? undefined : scoreBreakdown,
        qualificationRequirements,
        advantageousRequirements,
        extraCompetencies,
        extraAptitudes,
        extraSkills,
        vacancyContext,
        candidateResume,
        inferredQualificationOverride: effectiveInferredQualification,
      }),
    [
      effectiveSections,
      savedSpanaFix,
      scoreBreakdown,
      qualificationRequirements,
      advantageousRequirements,
      extraCompetencies,
      extraAptitudes,
      extraSkills,
      vacancyContext,
      candidateResume,
      effectiveInferredQualification,
    ]
  );

  const comparisonBuckets = comparisonResult.buckets;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 shadow-xs">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h3 className="text-xs font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5 tracking-wide">
          <Briefcase className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>{title}</span>
        </h3>
        {candidateResume && (
          <span
            className={`text-[10.5px] font-extrabold tabular-nums px-2 py-0.5 rounded-md border ${
              !comparisonResult.prerequisitesPassed
                ? 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/80 dark:text-rose-300 dark:border-rose-800'
                : comparisonResult.totalScore >= 50
                ? 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800'
                : 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/80 dark:text-amber-300 dark:border-amber-800'
            }`}
            title={comparisonResult.tooltipSummary}
          >
            {comparisonResult.prerequisitesPassed
              ? `Total: ${comparisonResult.totalScore}%`
              : 'Prerequisites Not Met (0%)'}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-[11px]">
        {comparisonBuckets.map((bucket) => {
          const scoreBadgeClass =
            bucket.totalCount === 0 || bucket.matchedCount === bucket.totalCount
              ? 'text-emerald-700 dark:text-emerald-300'
              : bucket.matchedCount > 0
              ? 'text-amber-700 dark:text-amber-300'
              : 'text-rose-700 dark:text-rose-400';

          return (
            <div
              key={bucket.key}
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 space-y-2"
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 dark:border-slate-700/70 pb-1.5">
                <span className="font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider text-[10px]">
                  {bucket.title}
                </span>
                <span className={`font-bold text-[10px] tabular-nums whitespace-nowrap ${scoreBadgeClass}`}>
                  {bucket.scoreLabel}
                </span>
              </div>

              <div className="space-y-1">
                <span className="block font-semibold text-slate-700 dark:text-slate-200 text-[10.5px]">
                  What is required
                </span>
                {(() => {
                  const matchedReqSet = new Set(bucket.matchedRequiredIndices || []);
                  const partialReqSet = new Set(bucket.partialRequiredIndices || []);
                  const reqMarkerClass = (idx: number) =>
                    !candidateResume
                      ? 'marker:text-slate-400 dark:marker:text-slate-500'
                      : matchedReqSet.has(idx)
                      ? 'marker:text-emerald-600 dark:marker:text-emerald-400'
                      : partialReqSet.has(idx)
                      ? 'marker:text-amber-500 dark:marker:text-amber-400'
                      : 'marker:text-rose-500 dark:marker:text-rose-400';

                  if (bucket.requiredItems.length === 0 && !(bucket.requiredGroups && bucket.requiredGroups.length > 0)) {
                    return <p className="text-slate-400 italic pl-1">None stated</p>;
                  }
                  if (bucket.isInferredQualification) {
                    return (
                      <div className="space-y-1">
                        <ul className="list-disc ml-4 space-y-0.5 text-slate-700 dark:text-slate-200 font-medium">
                          {bucket.requiredItems.map((item, idx) => (
                            <li key={idx} className={reqMarkerClass(idx)}>
                              {item}
                            </li>
                          ))}
                        </ul>
                        {bucket.inferredFinePrint && (
                          <div className="flex items-start gap-1.5 pt-0.5">
                            <SpanaReactionAvatar state="thinking" size="xs" className="!w-4 !h-4 mt-0.5" />
                            <p className="text-[10px] italic text-slate-500 dark:text-slate-400 leading-snug">
                              {bucket.inferredFinePrint}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  }
                  if (bucket.requiredGroups && bucket.requiredGroups.length > 0) {
                    return (
                      <ul className="list-disc ml-4 space-y-1.5 text-slate-600 dark:text-slate-300">
                        {bucket.requiredGroups.map((grp, gIdx) => {
                          if (grp.kind === 'either_of') {
                            return (
                              <li key={gIdx} className={`space-y-0.5 ${reqMarkerClass(gIdx)}`}>
                                <span className="font-semibold text-slate-800 dark:text-slate-100">
                                  {grp.label || 'Qualification Requirement'}
                                </span>
                                <ul className="list-disc ml-4 space-y-0.5 mt-0.5 text-slate-600 dark:text-slate-300">
                                  <li className="font-semibold text-slate-700 dark:text-slate-200">Either of:</li>
                                  {grp.options.map((opt, oIdx) => (
                                    <li key={oIdx}>{opt}</li>
                                  ))}
                                  {grp.equivalentQualifications && grp.equivalentQualifications.length > 0 && (
                                    <>
                                      <li className="font-semibold text-slate-700 dark:text-slate-200 mt-1">Equivalent qualifications:</li>
                                      {grp.equivalentQualifications.map((eq, eqIdx) => (
                                        <li key={eqIdx}>{eq}</li>
                                      ))}
                                    </>
                                  )}
                                </ul>
                              </li>
                            );
                          }
                          if (grp.kind === 'with_equivalent') {
                            return (
                              <li key={gIdx} className={`space-y-0.5 ${reqMarkerClass(gIdx)}`}>
                                <span className="font-semibold text-slate-800 dark:text-slate-100">
                                  {grp.label || grp.options[0]}
                                </span>
                                {grp.equivalentQualifications && grp.equivalentQualifications.length > 0 && (
                                  <ul className="list-disc ml-4 space-y-0.5 mt-0.5 text-slate-600 dark:text-slate-300">
                                    {grp.equivalentQualifications.map((eq, eqIdx) => (
                                      <li key={eqIdx}>{eq}</li>
                                    ))}
                                  </ul>
                                )}
                              </li>
                            );
                          }
                          return (
                            <li key={gIdx} className={reqMarkerClass(gIdx)}>
                              {grp.label || grp.options[0]}
                            </li>
                          );
                        })}
                      </ul>
                    );
                  }
                  return (
                    <ul className="list-disc ml-4 space-y-0.5 text-slate-600 dark:text-slate-300">
                      {bucket.requiredItems.map((item, idx) => (
                        <li key={idx} className={reqMarkerClass(idx)}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                })()}
              </div>

              <div className="space-y-1 pt-1 border-t border-slate-200/50 dark:border-slate-700/50">
                <span className="block font-semibold text-slate-700 dark:text-slate-200 text-[10.5px]">
                  What you have
                </span>
                {!candidateResume ? (
                  <p className="text-slate-400 italic pl-1">Complete your CV to compare</p>
                ) : bucket.candidateItems.length > 0 ? (
                  <ul className="list-disc ml-4 space-y-0.5 text-slate-700 dark:text-slate-200">
                    {(() => {
                      const matchedCandSet = new Set(bucket.matchedCandidateIndices || []);
                      return bucket.candidateItems.map((item, idx) => (
                        <li
                          key={idx}
                          className={
                            matchedCandSet.has(idx)
                              ? 'marker:text-emerald-600 dark:marker:text-emerald-400'
                              : 'marker:text-slate-400 dark:marker:text-slate-500'
                          }
                        >
                          {item}
                        </li>
                      ));
                    })()}
                  </ul>
                ) : (
                  <p className="text-slate-400 italic pl-1">None listed</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
