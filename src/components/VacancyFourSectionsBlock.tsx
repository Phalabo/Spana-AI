import React from 'react';
import { AlertTriangle, ShieldCheck, Sparkles } from 'lucide-react';
import { SpanaReactionAvatar } from './SpanaReactionAvatar';
import {
  dedupeSynonymousRequirements,
  expandCompoundQualificationRequirements,
  getRequirementSynonymKey,
  isAdvantageousClause,
  isCompetencyOrAptitudeOverlap,
  isQualificationRequirementItem,
  MIN_REQ_NOISE_HEADING_RE,
  splitCompoundRequirementClauses,
  splitEquivalentQualificationClause,
} from '../utils/qualificationHierarchy';
import {
  getTierDisplayBullets,
  hasCompactCardMissingCoreRequirements,
} from '../utils/vacancyProfileBuckets';
import {
  inferQualificationDeterministic,
  readCachedLlmInference,
  requestLlmQualificationInference,
  type InferredQualificationResult,
} from '../utils/qualificationInference';
import { QualificationRequirementChips } from './QualificationRequirementChips';
import { parseAdvertisedQualificationSentence } from '../utils/qualificationChips';
import {
  applySpanaFixToSections,
  auditVacancyCardQuality,
  cleanSectionBullets,
  ensureGrade12RequirementIncluded,
  sanitizeSpanaFixSnapshot,
  type VacancyCardSectionsSnapshot,
} from '../utils/vacancyCardQualityCheck';
import { evaluateVacancyProfileComparison } from '../utils/vacancyProfileComparison';
import type { ResumeData } from '../types/resume';
import type {
  ApplyFourSectionScoreBreakdown,
  VacancyQualificationRequirements,
  VacancySpanaFixSnapshot,
  VacancyStructuredSections,
} from '../types/vacancy';

interface VacancyFourSectionsBlockProps {
  vacancyId?: string;
  sections: VacancyStructuredSections;
  scoreBreakdown?: ApplyFourSectionScoreBreakdown;
  qualificationRequirements?: VacancyQualificationRequirements;
  advantageousRequirements?: string[];
  extraCompetencies?: string[];
  extraAptitudes?: string[];
  extraSkills?: string[];
  detailed?: boolean;
  hidePrerequisites?: boolean;
  sourceQualificationText?: string;
  candidateResume?: ResumeData | null;
  savedSpanaFix?: VacancySpanaFixSnapshot | null;
  onSpanaFixSaved?: (vacancyId: string, fix: VacancySpanaFixSnapshot) => void;
  vacancyContext?: {
    jobTitle: string;
    licence?: string;
    experience?: string;
    registrations?: string;
    employer?: string;
  };
}

const POST_REG_EXPERIENCE_RE =
  /\bpost[-\s]?registration\b[\s\S]*\bexperience\b|\byears?\s+(?:of\s+)?post[-\s]?registration\b/i;
const DRIVER_LICENCE_RE =
  /\b(driver'?s?\s*licen[cs]e|driving\s*licen[cs]e|code\s*(?:8|10|14|a|b|eb|c|c1|ec|ec1)\b|prdp|pdp|driving\s*permit)\b/i;
const STATUTORY_REG_RE =
  /\b(registration|registered\s+with|sanc|hpcsa|eisa|plato|sace|sabinet|saica|saipa|ecsa|sacnasp|sacssp|sapc|lpc|psira)\b/i;
const EXPERIENCE_CLAUSE_RE =
  /\b(\d+\s*\+?\s*years?(?:\s+or\s+more)?\s+(?:of\s+)?(?:relevant\s+|practical\s+|appropriate\s+|post[-\s]?registration\s+)?[\w\s/-]{0,40}experience|minimum\s+(?:of\s+)?\d+\s+years?|at\s+least\s+\d+\s+years?|proven\s+track\s+record)\b/i;

export const VacancyFourSectionsBlock: React.FC<VacancyFourSectionsBlockProps> = ({
  vacancyId,
  sections,
  scoreBreakdown,
  qualificationRequirements,
  advantageousRequirements = [],
  extraCompetencies = [],
  extraAptitudes = [],
  extraSkills = [],
  detailed = false,
  hidePrerequisites = false,
  sourceQualificationText = '',
  candidateResume = null,
  savedSpanaFix = null,
  onSpanaFixSaved,
  vacancyContext,
}) => {
  const cascade =
    scoreBreakdown?.prerequisiteCascade && scoreBreakdown.prerequisiteCascade.length > 0
      ? scoreBreakdown.prerequisiteCascade
      : sections.prerequisites.qualificationLevels;

  const seenSynonymKeys = new Set<string>();
  const registerUniqueItem = (rawLabel: string): string | null => {
    const clean = String(rawLabel || '').trim();
    if (!clean || MIN_REQ_NOISE_HEADING_RE.test(clean)) return null;
    const synKey = getRequirementSynonymKey(clean);
    if (!synKey || seenSynonymKeys.has(synKey)) return null;
    seenSynonymKeys.add(synKey);
    return clean;
  };

  const rawStated = cascade.filter((t) => t.stated && t.requirementText);
  const statedTiers = rawStated.filter((t) => {
    const clean = String(t.requirementText || '').trim();
    const synKey = getRequirementSynonymKey(clean);
    if (!synKey || seenSynonymKeys.has(synKey)) return false;
    seenSynonymKeys.add(synKey);
    for (const db of getTierDisplayBullets(t)) {
      const dbKey = getRequirementSynonymKey(db);
      if (dbKey) seenSynonymKeys.add(dbKey);
    }
    return true;
  });
  const tiersToRender = statedTiers;

  const formalScore = scoreBreakdown?.formalQualificationsCompliance;
  const compScore = scoreBreakdown?.roleSpecificCompetencies;
  const cultureScore = scoreBreakdown?.cultureAddValues;

  const tierTextNorms = Array.from(
    new Set(
      statedTiers.flatMap((t) => [
        String(t.requirementText || '').toLowerCase().replace(/[^a-z0-9]/g, ''),
        ...getTierDisplayBullets(t).map((b) => b.toLowerCase().replace(/[^a-z0-9]/g, '')),
      ])
    )
  ).filter(Boolean);
  const crossRefCompetencies = Array.from(
    new Set(
      [...(sections.roleSpecificCompetencies?.items || []), ...extraCompetencies, ...extraSkills]
        .map((s) => String(s || '').trim())
        .filter(Boolean)
    )
  );
  const crossRefAptitudes = Array.from(
    new Set(
      [...(sections.cultureAddAndValues?.items || []), ...extraAptitudes]
        .map((s) => String(s || '').trim())
        .filter(Boolean)
    )
  );
  const crossRefSkills = extraSkills.map((s) => String(s || '').trim()).filter(Boolean);

  const mandatoryChecks = scoreBreakdown?.mandatoryRequirementChecks || [];
  const rawMandatoryList =
    sections.prerequisites.mandatoryRequirements && sections.prerequisites.mandatoryRequirements.length > 0
      ? sections.prerequisites.mandatoryRequirements
      : [
          ...sections.prerequisites.registrationsAndLicences,
          ...(sections.prerequisites.mandatoryExperienceSummary
            ? [sections.prerequisites.mandatoryExperienceSummary]
            : []),
        ];

  const extraIsolatedQuals: string[] = [];
  const pushExtraIsolatedQual = (label: string) => {
    for (const expanded of expandCompoundQualificationRequirements(label)) {
      const clean = String(expanded || '').trim();
      if (!clean || MIN_REQ_NOISE_HEADING_RE.test(clean) || isAdvantageousClause(clean)) continue;
      const norm = clean.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (!norm || tierTextNorms.some((tn) => tn === norm || tn.includes(norm) || norm.includes(tn))) continue;
      if (isCompetencyOrAptitudeOverlap(clean, crossRefCompetencies, crossRefAptitudes, crossRefSkills)) continue;
      const unique = registerUniqueItem(clean);
      if (unique) {
        extraIsolatedQuals.push(unique);
      }
    }
  };
  for (const iq of sections.prerequisites.isolatedQualifications || []) {
    pushExtraIsolatedQual(iq);
  }

  const collectedAdvantageous: string[] = [
    ...advantageousRequirements,
    ...(sections.advantageousItems || []),
  ];
  const mandatoryItemsToRender: Array<{ label: string; met?: boolean; evidence?: string }> = [];

  const processRequirementCandidate = (
    rawReq: string,
    meta?: { met?: boolean; evidence?: string }
  ) => {
    const clauses = splitCompoundRequirementClauses(rawReq);
    for (const clause of clauses) {
      const clean = String(clause || '').trim();
      if (!clean || MIN_REQ_NOISE_HEADING_RE.test(clean)) continue;

      if (isAdvantageousClause(clean)) {
        collectedAdvantageous.push(clean);
        continue;
      }

      const norm = clean.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (tierTextNorms.some((tn) => tn === norm)) continue;

      // Preserve Computer Literacy / licence clauses even if listed in skills/tools
      const isDriverOrLit =
        DRIVER_LICENCE_RE.test(clean) || /\bcomputer\s+literacy\b/i.test(clean);
      if (
        !isDriverOrLit &&
        isCompetencyOrAptitudeOverlap(clean, crossRefCompetencies, crossRefAptitudes, crossRefSkills)
      ) {
        continue;
      }

      if (isQualificationRequirementItem(clean)) {
        pushExtraIsolatedQual(clean);
        continue;
      }

      const unique = registerUniqueItem(clean);
      if (unique) {
        mandatoryItemsToRender.push({
          label: unique,
          met: meta?.met,
          evidence: meta?.evidence,
        });
      }
    }
  };

  if (mandatoryChecks.length > 0) {
    for (const mc of mandatoryChecks) {
      processRequirementCandidate(mc.requirement, { met: mc.met, evidence: mc.evidence });
    }
  } else {
    for (const reqLabel of rawMandatoryList) {
      processRequirementCandidate(reqLabel);
    }
  }

  // Classify Licenses, Registrations, Experience, Other Requirements in strict order
  const extractedLicenses: string[] = [];
  const extractedRegistrations: string[] = [];
  const experienceBullets: string[] = [];
  const otherMandatoryItems: Array<{ label: string; met?: boolean; evidence?: string }> = [];

  for (const item of mandatoryItemsToRender) {
    const text = String(item.label || '').trim();
    if (!text) continue;
    if (DRIVER_LICENCE_RE.test(text)) {
      extractedLicenses.push(text);
    } else if (POST_REG_EXPERIENCE_RE.test(text)) {
      // Context-aware disambiguation: "7+ years post-registration nursing experience" belongs to Experience, NOT Registrations
      experienceBullets.push(text);
    } else if (STATUTORY_REG_RE.test(text)) {
      extractedRegistrations.push(text);
    } else if (EXPERIENCE_CLAUSE_RE.test(text)) {
      experienceBullets.push(text);
    } else {
      otherMandatoryItems.push(item);
    }
  }

  // Append relevant non-advantageous experience trackRecord/summary not already represented
  const rawTrack = sections.relevantExperience.trackRecord || [];
  for (const item of rawTrack) {
    for (const clause of splitCompoundRequirementClauses(item)) {
      const clean = String(clause || '').trim();
      if (!clean) continue;
      if (isAdvantageousClause(clean)) {
        collectedAdvantageous.push(clean);
        continue;
      }
      const unique = registerUniqueItem(clean);
      if (unique) {
        experienceBullets.push(unique);
      }
    }
  }
  if (
    experienceBullets.length === 0 &&
    sections.relevantExperience.stated &&
    sections.relevantExperience.summary &&
    !isAdvantageousClause(sections.relevantExperience.summary)
  ) {
    const unique = registerUniqueItem(sections.relevantExperience.summary);
    if (unique) {
      experienceBullets.push(unique);
    }
  }

  const isPlaceholderContextVal = (val?: string): boolean => {
    const clean = String(val || '').trim();
    if (!clean) return true;
    return /^(unclear|none|not\s+specified|not\s+stated|not\s+explicitly\s+stated|not\s+applicable|not\s+required|n\/a|0\s*years?|no\s+(?:prior\s+)?experience(?:\s+required)?|see\s+posting|see\s+official|experience\s+criteria\s+in\s+requirements)$/i.test(
      clean
    );
  };

  if (extractedLicenses.length === 0 && !isPlaceholderContextVal(vacancyContext?.licence)) {
    extractedLicenses.push(String(vacancyContext?.licence).trim());
  }
  if (extractedRegistrations.length === 0 && !isPlaceholderContextVal(vacancyContext?.registrations)) {
    for (const part of String(vacancyContext?.registrations || '').split(/;|,|\n/)) {
      const cleanReg = part.trim();
      if (cleanReg && !isPlaceholderContextVal(cleanReg)) {
        extractedRegistrations.push(cleanReg);
      }
    }
  }
  if (experienceBullets.length === 0 && !isPlaceholderContextVal(vacancyContext?.experience)) {
    experienceBullets.push(String(vacancyContext?.experience).trim());
  }

  // Deterministic cleanup across ALL vacancy cards:
  // - Removes noise headings like "Knowledge, Competencies and Skills"
  // - Splits comma-separated requirement items into separate bullets
  // - Removes truncated prefix duplicates like "...in Hum" vs "...in Human Resource Development"
  // - Drops dangling parenthetical fragments like "(with the exception of people with disabilities)"
  const rawExpSnapshot = [...experienceBullets];
  const rawOtherSnapshot = otherMandatoryItems.map((i) => i.label);
  const cleanedLicenses = cleanSectionBullets(extractedLicenses, { splitCommas: false });
  const cleanedRegistrations = cleanSectionBullets(extractedRegistrations, { splitCommas: true });
  const cleanedExperience = cleanSectionBullets(experienceBullets, { splitCommas: false });
  const cleanedOtherRequirements = cleanSectionBullets(
    otherMandatoryItems.map((i) => i.label),
    { splitCommas: true }
  );

  const workplaceToolsItems = cleanSectionBullets(
    dedupeSynonymousRequirements(
      crossRefCompetencies.filter(
        (s) =>
          Boolean(s) &&
          !MIN_REQ_NOISE_HEADING_RE.test(s) &&
          !DRIVER_LICENCE_RE.test(s) &&
          !isQualificationRequirementItem(s)
      )
    ),
    { splitCommas: true }
  );
  const aptitudeItems = cleanSectionBullets(
    dedupeSynonymousRequirements(
      crossRefAptitudes.filter(
        (s) =>
          Boolean(s) &&
          !MIN_REQ_NOISE_HEADING_RE.test(s) &&
          !DRIVER_LICENCE_RE.test(s) &&
          !isQualificationRequirementItem(s)
      )
    ),
    { splitCommas: true }
  );

  const missingExpLicensesAndOther = hasCompactCardMissingCoreRequirements({
    experienceBullets: cleanedExperience,
    extractedLicenses: cleanedLicenses,
    otherMandatoryItems: cleanedOtherRequirements,
  });
  const showWorkplaceTools = detailed || missingExpLicensesAndOther;
  const showAptitudes = detailed || missingExpLicensesAndOther;

  const dedupedAdvantageous = cleanSectionBullets(
    dedupeSynonymousRequirements(
      collectedAdvantageous
        .flatMap((a) => splitCompoundRequirementClauses(a))
        .map((a) => String(a || '').trim())
        .filter((a) => Boolean(a) && !MIN_REQ_NOISE_HEADING_RE.test(a))
    ),
    { splitCommas: true }
  );

  const isQualificationsEmpty =
    !hidePrerequisites &&
    statedTiers.length === 0 &&
    extraIsolatedQuals.length === 0 &&
    !(
      qualificationRequirements &&
      qualificationRequirements.minimumNqfLevel > 0 &&
      qualificationRequirements.matchedQualifications.length > 0
    );

  const inferJobTitle = String(vacancyContext?.jobTitle || '').trim();
  const inferLicence = extractedLicenses.join('; ') || String(vacancyContext?.licence || '').trim();
  const inferExperience =
    experienceBullets.join('; ') || String(vacancyContext?.experience || '').trim();
  const inferRegistrations =
    extractedRegistrations.join('; ') || String(vacancyContext?.registrations || '').trim();
  const inferEmployer = String(vacancyContext?.employer || '').trim();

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
  }, [isQualificationsEmpty, inferJobTitle, inferLicence, inferExperience, inferRegistrations, inferEmployer]);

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

  const grade12Sources = [
    sourceQualificationText,
    sections.prerequisites.summary,
    ...tiersToRender.map((t) => t.requirementText),
    ...extraIsolatedQuals,
  ];
  const parsedStructuredQuals = sourceQualificationText.trim()
    ? ensureGrade12RequirementIncluded(
        parseAdvertisedQualificationSentence(sourceQualificationText),
        grade12Sources
      )
    : null;
  const hasStructuredQuals = Boolean(
    parsedStructuredQuals && parsedStructuredQuals.requirements.length > 0
  );

  const qualLabelsForAudit = hasStructuredQuals && parsedStructuredQuals
    ? parsedStructuredQuals.requirements.map((r) => r.label)
    : [
        ...tiersToRender.flatMap((t) => getTierDisplayBullets(t)),
        ...extraIsolatedQuals,
      ];

  const cardQualityIssues = auditVacancyCardQuality(
    {
      qualifications: qualLabelsForAudit,
      licenses: extractedLicenses,
      registrations: extractedRegistrations,
      experience: rawExpSnapshot,
      otherRequirements: rawOtherSnapshot,
    },
    grade12Sources
  );

  const sanitizedSavedSpanaFix = React.useMemo(
    () => (savedSpanaFix ? sanitizeSpanaFixSnapshot(savedSpanaFix) : null),
    [savedSpanaFix]
  );

  const [aiCorrectedSections, setAiCorrectedSections] =
    React.useState<VacancyCardSectionsSnapshot | null>(() =>
      sanitizedSavedSpanaFix
        ? {
            qualifications: sanitizedSavedSpanaFix.qualifications,
            licenses: sanitizedSavedSpanaFix.licenses,
            registrations: sanitizedSavedSpanaFix.registrations,
            experience: sanitizedSavedSpanaFix.experience,
            otherRequirements: sanitizedSavedSpanaFix.otherRequirements,
          }
        : null
    );
  const [spanaFixChanges, setSpanaFixChanges] = React.useState<string[]>(
    () => sanitizedSavedSpanaFix?.changes || []
  );
  const [showSpanaFixPanel, setShowSpanaFixPanel] = React.useState(false);
  const [isFixingWithAi, setIsFixingWithAi] = React.useState(false);

  React.useEffect(() => {
    if (!sanitizedSavedSpanaFix) return;
    setAiCorrectedSections({
      qualifications: sanitizedSavedSpanaFix.qualifications,
      licenses: sanitizedSavedSpanaFix.licenses,
      registrations: sanitizedSavedSpanaFix.registrations,
      experience: sanitizedSavedSpanaFix.experience,
      otherRequirements: sanitizedSavedSpanaFix.otherRequirements,
    });
    if (sanitizedSavedSpanaFix.changes.length > 0) {
      setSpanaFixChanges(sanitizedSavedSpanaFix.changes);
    }
  }, [sanitizedSavedSpanaFix]);

  const savedStillHasIssues = React.useMemo(() => {
    if (!sanitizedSavedSpanaFix) return false;
    return auditVacancyCardQuality(sanitizedSavedSpanaFix, grade12Sources).length > 0;
  }, [sanitizedSavedSpanaFix, grade12Sources]);

  const deterministicFixSummary = React.useMemo(() => {
    const items: string[] = [];
    for (const issue of cardQualityIssues) {
      const sectionLabel =
        issue.section === 'otherRequirements'
          ? 'Other Requirements'
          : issue.section.charAt(0).toUpperCase() + issue.section.slice(1);
      items.push(`${sectionLabel}: ${issue.message}`);
    }
    return items;
  }, [cardQualityIssues]);

  const autoFixSignatureRef = React.useRef<string>('');
  const runSpanaFix = React.useCallback(
    async (openPanel: boolean) => {
      if (isFixingWithAi) return;
      if (openPanel) setShowSpanaFixPanel(true);
      setIsFixingWithAi(true);
      try {
        const res = await fetch('/api/vacancies/fix-card', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            vacancyId,
            jobTitle: inferJobTitle,
            sourceText: sourceQualificationText || sections.prerequisites.summary || '',
            sections: {
              qualifications: qualLabelsForAudit,
              licenses: cleanedLicenses,
              registrations: cleanedRegistrations,
              experience: cleanedExperience,
              otherRequirements: cleanedOtherRequirements,
            },
            issues: cardQualityIssues,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          const serverChanges: string[] = Array.isArray(data?.changes)
            ? data.changes.map((c: unknown) => String(c || '').trim()).filter(Boolean)
            : Array.isArray(data?.corrected?.changes)
            ? data.corrected.changes.map((c: unknown) => String(c || '').trim()).filter(Boolean)
            : [];
          const merged = Array.from(new Set([...deterministicFixSummary, ...serverChanges]));
          const finalChanges = merged.length > 0 ? merged : ['Checked and verified card bullets.'];
          if (data?.corrected) {
            const sanitized = sanitizeSpanaFixSnapshot({
              qualifications: Array.isArray(data.corrected.qualifications)
                ? data.corrected.qualifications
                : qualLabelsForAudit,
              licenses: Array.isArray(data.corrected.licenses)
                ? data.corrected.licenses
                : cleanedLicenses,
              registrations: Array.isArray(data.corrected.registrations)
                ? data.corrected.registrations
                : cleanedRegistrations,
              experience: Array.isArray(data.corrected.experience)
                ? data.corrected.experience
                : cleanedExperience,
              otherRequirements: Array.isArray(data.corrected.otherRequirements)
                ? data.corrected.otherRequirements
                : cleanedOtherRequirements,
              changes: finalChanges,
              updatedAt: String(data.corrected.updatedAt || new Date().toISOString()),
            });
            setAiCorrectedSections({
              qualifications: sanitized.qualifications,
              licenses: sanitized.licenses,
              registrations: sanitized.registrations,
              experience: sanitized.experience,
              otherRequirements: sanitized.otherRequirements,
            });
            if (vacancyId && onSpanaFixSaved) {
              onSpanaFixSaved(vacancyId, sanitized);
            }
          }
          setSpanaFixChanges(finalChanges);
        } else {
          setSpanaFixChanges(
            deterministicFixSummary.length > 0
              ? deterministicFixSummary
              : ['Applied automatic cleanup rules to card bullets.']
          );
        }
      } catch {
        setSpanaFixChanges(
          deterministicFixSummary.length > 0
            ? deterministicFixSummary
            : ['Applied automatic cleanup rules to card bullets.']
        );
      } finally {
        setIsFixingWithAi(false);
      }
    },
    [
      isFixingWithAi,
      vacancyId,
      onSpanaFixSaved,
      inferJobTitle,
      sourceQualificationText,
      sections.prerequisites.summary,
      qualLabelsForAudit,
      cleanedLicenses,
      cleanedRegistrations,
      cleanedExperience,
      cleanedOtherRequirements,
      cardQualityIssues,
      deterministicFixSummary,
    ]
  );

  const handleRequestSpanaFix = React.useCallback(async () => {
    // If already fixed & persisted (and passes quality audit), tapping toggles what Spana fix changed
    if ((aiCorrectedSections || spanaFixChanges.length > 0) && !savedStillHasIssues) {
      setShowSpanaFixPanel((prev) => !prev);
      return;
    }
    await runSpanaFix(true);
  }, [aiCorrectedSections, spanaFixChanges.length, savedStillHasIssues, runSpanaFix]);

  // Spana fix runs automatically ONLY when quality issues exist and no clean persisted fix is stored yet
  const autoFixKey = `${vacancyId || inferJobTitle}::${cardQualityIssues.map((i) => `${i.section}:${i.code}`).join('|')}`;
  React.useEffect(() => {
    if (cardQualityIssues.length === 0) return;
    if (sanitizedSavedSpanaFix && !savedStillHasIssues) return;
    if (autoFixSignatureRef.current === autoFixKey) return;
    autoFixSignatureRef.current = autoFixKey;
    void runSpanaFix(false);
  }, [cardQualityIssues.length, sanitizedSavedSpanaFix, savedStillHasIssues, autoFixKey, runSpanaFix]);

  const effectiveLicenses = aiCorrectedSections?.licenses ?? cleanedLicenses;
  const effectiveRegistrations = aiCorrectedSections?.registrations ?? cleanedRegistrations;
  const effectiveExperience = aiCorrectedSections?.experience ?? cleanedExperience;
  const effectiveOtherRequirements = aiCorrectedSections?.otherRequirements ?? cleanedOtherRequirements;

  const effectiveComparisonSections = React.useMemo<VacancyStructuredSections>(() => {
    if (!aiCorrectedSections) return sections;
    return applySpanaFixToSections(sections, {
      ...aiCorrectedSections,
      changes: spanaFixChanges,
      updatedAt: sanitizedSavedSpanaFix?.updatedAt || '',
    });
  }, [sections, aiCorrectedSections, spanaFixChanges, sanitizedSavedSpanaFix]);

  const activeComparison = React.useMemo(() => {
    if (!aiCorrectedSections && scoreBreakdown?.vacancyProfileComparison) {
      return scoreBreakdown.vacancyProfileComparison;
    }
    if (!candidateResume) return null;
    try {
      return evaluateVacancyProfileComparison({
        sections: effectiveComparisonSections,
        scoreBreakdown: aiCorrectedSections ? undefined : scoreBreakdown,
        qualificationRequirements,
        advantageousRequirements,
        extraCompetencies,
        extraAptitudes,
        extraSkills,
        vacancyContext,
        candidateResume,
        inferredQualificationOverride: effectiveInferredQualification,
      });
    } catch {
      return null;
    }
  }, [
    aiCorrectedSections,
    scoreBreakdown,
    candidateResume,
    effectiveComparisonSections,
    qualificationRequirements,
    advantageousRequirements,
    extraCompetencies,
    extraAptitudes,
    extraSkills,
    vacancyContext,
    effectiveInferredQualification,
  ]);

  const { matchedNormalizedByBucket, partialNormalizedByBucket } = React.useMemo(() => {
    const matched: Record<string, Set<string>> = {
      qualifications: new Set(),
      licenses: new Set(),
      registrations: new Set(),
      experience: new Set(),
      otherAdvantages: new Set(),
    };
    const partial: Record<string, Set<string>> = {
      qualifications: new Set(),
      licenses: new Set(),
      registrations: new Set(),
      experience: new Set(),
      otherAdvantages: new Set(),
    };
    const normalize = (s: string) =>
      String(s || '')
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    if (!activeComparison) {
      return { matchedNormalizedByBucket: matched, partialNormalizedByBucket: partial };
    }
    for (const bucket of activeComparison.buckets) {
      const mTarget = matched[bucket.key];
      const pTarget = partial[bucket.key];
      if (mTarget) {
        for (const idx of bucket.matchedRequiredIndices || []) {
          const reqText = bucket.requiredItems[idx];
          if (reqText) {
            const n = normalize(reqText);
            if (n) mTarget.add(n);
          }
        }
      }
      if (pTarget) {
        for (const idx of bucket.partialRequiredIndices || []) {
          const reqText = bucket.requiredItems[idx];
          if (reqText) {
            const n = normalize(reqText);
            if (n) pTarget.add(n);
          }
        }
      }
    }
    return { matchedNormalizedByBucket: matched, partialNormalizedByBucket: partial };
  }, [activeComparison]);

  const candidateCorpusNormalized = React.useMemo(() => {
    if (!candidateResume) return { full: '', toolsSkills: '', aptitudes: '', quals: '' };
    const norm = (s: string) =>
      String(s || '')
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    const toolsSkills = norm(
      [
        ...(candidateResume.skills?.tools || []),
        ...(candidateResume.skills?.technical || []),
        ...(candidateResume.certificationsTools || []),
        ...(candidateResume.certifications || []),
        ...(candidateResume.certificationsGeneral || []),
        ...(candidateResume.certificationsWorkplace || []),
      ].join(' ')
    );
    const aptitudes = norm(
      [...(candidateResume.aptitudes || []), ...(candidateResume.skills?.soft || [])].join(' ')
    );
    const quals = norm(
      (candidateResume.education || [])
        .map((e) => [e.level, e.degree, e.course, e.major, e.field, e.stream].filter(Boolean).join(' '))
        .join(' ')
    );
    const langs = norm(
      (candidateResume.languages || [])
        .map((l) => String(l?.language || '').trim())
        .filter(Boolean)
        .join(' ')
    );
    const location = norm(
      [
        candidateResume.personalInfo?.location,
        candidateResume.personalInfo?.city,
        candidateResume.personalInfo?.suburb,
        candidateResume.personalInfo?.areaCode,
      ]
        .filter(Boolean)
        .join(' ')
    );
    const exp = norm(
      [
        candidateResume.personalInfo?.title || '',
        candidateResume.summary || '',
        ...(candidateResume.experience || []).flatMap((e) => [e.role, e.company, ...(e.highlights || [])]),
      ].join(' ')
    );
    return {
      full: [toolsSkills, aptitudes, quals, langs, location, exp].filter(Boolean).join(' '),
      toolsSkills: [toolsSkills, exp].filter(Boolean).join(' '),
      aptitudes: [aptitudes, exp].filter(Boolean).join(' '),
      quals,
    };
  }, [candidateResume]);

  const MATCH_STOP_WORDS = new Set([
    'with', 'from', 'that', 'this', 'have', 'your', 'will', 'must', 'into', 'over',
    'under', 'more', 'less', 'than', 'also', 'able', 'good', 'strong', 'skills',
    'skill', 'knowledge', 'ability', 'experience', 'proficiency', 'proficient',
    'working', 'using', 'required', 'preferred', 'advantage', 'years', 'year',
    'minimum', 'level', 'related', 'relevant', 'field', 'qualification', 'equivalent',
  ]);

  const getBulletMarkerClass = (
    itemText: string,
    bucketKey: 'qualifications' | 'licenses' | 'registrations' | 'experience' | 'otherAdvantages'
  ): string => {
    if (!candidateResume) return '';
    const norm = String(itemText || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!norm) return '';

    if (activeComparison) {
      const matchedSet = matchedNormalizedByBucket[bucketKey];
      if (matchedSet && matchedSet.size > 0) {
        for (const m of matchedSet) {
          if (m === norm || m.includes(norm) || norm.includes(m)) {
            return 'marker:text-emerald-600 dark:marker:text-emerald-400';
          }
        }
      }
      const partialSet = partialNormalizedByBucket[bucketKey];
      if (partialSet && partialSet.size > 0) {
        for (const p of partialSet) {
          if (p === norm || p.includes(norm) || norm.includes(p)) {
            return 'marker:text-amber-500 dark:marker:text-amber-400';
          }
        }
      }
    }

    // Fallback direct match for Workplace Tools, Aptitudes & Other Requirements bullets
    if (bucketKey === 'otherAdvantages' && candidateCorpusNormalized.full) {
      const tokens = norm
        .split(' ')
        .filter((t) => t.length >= 3 && !MATCH_STOP_WORDS.has(t));
      if (tokens.length > 0) {
        const corpus = candidateCorpusNormalized.full;
        const exactHits = tokens.filter((t) => corpus.includes(t)).length;
        if (exactHits >= Math.max(1, Math.ceil(tokens.length * 0.6))) {
          return 'marker:text-emerald-600 dark:marker:text-emerald-400';
        }
        const stemHit = tokens.some((t) => t.length >= 5 && corpus.includes(t.slice(0, 5)));
        if (exactHits > 0 || stemHit) {
          return 'marker:text-amber-500 dark:marker:text-amber-400';
        }
      }
    }

    return 'marker:text-rose-500 dark:marker:text-rose-400';
  };

  return (
    <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 space-y-2.5 text-xs">
      {/* 1. Minimum requirements */}
      {!hidePrerequisites && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>REQUIREMENTS</span>
            </span>
            <div className="flex items-center gap-1.5">
              {(cardQualityIssues.length > 0 || aiCorrectedSections || spanaFixChanges.length > 0) && (
                <button
                  type="button"
                  onClick={() => void handleRequestSpanaFix()}
                  disabled={isFixingWithAi}
                  aria-expanded={showSpanaFixPanel}
                  title={
                    aiCorrectedSections || spanaFixChanges.length > 0
                      ? 'Show or hide what Spana fix changed'
                      : cardQualityIssues.map((i) => `${i.section}: ${i.message}`).join('\n')
                  }
                  className={`inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded border cursor-pointer transition-colors disabled:opacity-60 ${
                    aiCorrectedSections || spanaFixChanges.length > 0
                      ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
                      : 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/50'
                  }`}
                >
                  {isFixingWithAi ? (
                    <Sparkles className="w-3 h-3 animate-pulse shrink-0" />
                  ) : aiCorrectedSections || spanaFixChanges.length > 0 ? (
                    <ShieldCheck className="w-3 h-3 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-3 h-3 shrink-0" />
                  )}
                  <span>
                    {isFixingWithAi
                      ? 'Fixing…'
                      : aiCorrectedSections || spanaFixChanges.length > 0
                      ? `Spana fixed (${spanaFixChanges.length || cardQualityIssues.length})`
                      : `Spana fix (${cardQualityIssues.length})`}
                  </span>
                </button>
              )}
              {formalScore && (
                <span
                  className={`text-[10.5px] font-extrabold tabular-nums px-1.5 py-0.5 rounded border ${
                    scoreBreakdown?.prerequisitesPassed === false
                      ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'
                      : 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                  }`}
                  title={formalScore.reason}
                >
                  Formal &amp; Compliance: {formalScore.score}% / {formalScore.maxScore}%
                  {formalScore.autoAwarded ? ' (Auto)' : ''}
                </span>
              )}
            </div>
          </div>

          {showSpanaFixPanel && (
            <div className="rounded-lg border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 px-2.5 py-2 text-[10.5px] text-slate-800 dark:text-slate-200 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-amber-900 dark:text-amber-300">
                  {isFixingWithAi ? 'Spana fix is checking…' : 'What Spana fix cleaned up'}
                </span>
                <button
                  type="button"
                  onClick={() => setShowSpanaFixPanel(false)}
                  className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  Hide
                </button>
              </div>
              {!isFixingWithAi && (
                <ul className="list-disc ml-4 space-y-0.5 text-slate-700 dark:text-slate-300">
                  {(spanaFixChanges.length > 0 ? spanaFixChanges : deterministicFixSummary).map(
                    (change, idx) => (
                      <li key={`sfix-${idx}`} className="leading-snug">
                        {change}
                      </li>
                    )
                  )}
                </ul>
              )}
            </div>
          )}

          {qualificationRequirements && qualificationRequirements.minimumNqfLevel > 0 && (
            <div className="pt-1 pb-1 text-[11px] text-slate-600 dark:text-slate-300 space-y-0.5 border-l-2 border-blue-500/60 pl-2">
              <div className="font-semibold text-slate-800 dark:text-slate-100 tabular-nums">
                Minimum NQF Level {qualificationRequirements.minimumNqfLevel}
                {qualificationRequirements.preferredNqfLevel
                  ? ` (Preferred NQF ${qualificationRequirements.preferredNqfLevel})`
                  : ''}
                {' · '}
                <span className="text-[10.5px] font-normal text-slate-500 dark:text-slate-400">
                  {qualificationRequirements.resolutionMethod === 'deterministic'
                    ? 'SAQA Indexed Match'
                    : 'Parsed NQF Level'}
                </span>
              </div>
              {qualificationRequirements.matchedQualifications.length > 0 && (
                <div className="text-[10.5px] text-slate-600 dark:text-slate-400 leading-snug">
                  {qualificationRequirements.matchedQualifications
                    .slice(0, detailed ? 4 : 2)
                    .map((q) => `${q.title} (SAQA ${q.saqaId}, NQF ${q.nqfLevel})`)
                    .join(' · ')}
                </div>
              )}
            </div>
          )}

          <div className="space-y-2">
            {/* Strict Order: 1. Qualifications, 2. Licenses, 3. Registrations, 4. Experience, 5. Other Requirements */}

            {/* Subsection 1: QUALIFICATIONS */}
            {(() => {
              if (aiCorrectedSections && aiCorrectedSections.qualifications.length > 0) {
                return (
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                      QUALIFICATIONS
                    </p>
                    <ul className="list-disc ml-4 space-y-1 text-[11px] text-slate-700 dark:text-slate-300">
                      {aiCorrectedSections.qualifications.map((q, idx) => (
                        <li
                          key={`aiq-${idx}`}
                          className={`leading-snug ${getBulletMarkerClass(q, 'qualifications')}`}
                        >
                          <span className="text-slate-700 dark:text-slate-300 font-medium">{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }
              if (hasStructuredQuals && parsedStructuredQuals) {
                return (
                  <QualificationRequirementChips
                    parsed={parsedStructuredQuals}
                    candidateResume={candidateResume}
                    variant="bullets"
                    heading="QUALIFICATIONS"
                  />
                );
              }
              if (!(tiersToRender.length > 0 || extraIsolatedQuals.length > 0 || effectiveInferredQualification)) {
                return null;
              }
              return (
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  QUALIFICATIONS
                </p>
                <ul className="list-disc ml-4 space-y-1 text-[11px] text-slate-700 dark:text-slate-300">
                  {tiersToRender.flatMap((tier) => {
                    const tierStatus = tier.status || (tier.stated ? undefined : 'auto_met');
                    const bullets = tier.stated && tier.requirementText ? getTierDisplayBullets(tier) : [];
                    if (bullets.length === 0) {
                      return (
                        <li
                          key={tier.key}
                          className="leading-snug marker:text-emerald-600 dark:marker:text-emerald-400"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <span className="text-slate-500 dark:text-slate-400 italic">
                                Not stated — automatically met in Apply matching
                              </span>
                            </div>
                            {tierStatus && (
                              <span className="shrink-0 text-[10px] font-bold text-slate-500">
                                {tierStatus}
                              </span>
                            )}
                          </div>
                        </li>
                      );
                    }
                    return bullets.map((bullet, bIdx) => {
                      const split = splitEquivalentQualificationClause(bullet);
                      const hasSub = split.hasEquivalent && split.equivalentQualifications.length > 0;
                      return (
                        <li
                          key={`${tier.key}-${bIdx}`}
                          className={`leading-snug space-y-0.5 ${getBulletMarkerClass(
                            split.hasEquivalent ? split.anchorClause : bullet,
                            'qualifications'
                          )}`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <span className="text-slate-700 dark:text-slate-300 font-medium">
                                {split.hasEquivalent ? split.anchorClause : bullet}
                              </span>
                            </div>
                            {tierStatus && bIdx === 0 && (
                              <span className="shrink-0 text-[10px] font-bold text-slate-500">
                                {tierStatus}
                              </span>
                            )}
                          </div>
                          {hasSub && (
                            <ul className="list-disc ml-4 space-y-0.5 mt-0.5 text-[10.5px] text-slate-600 dark:text-slate-400">
                              {split.equivalentQualifications.map((eq, eqIdx) => (
                                <li
                                  key={eqIdx}
                                  className={getBulletMarkerClass(eq, 'qualifications')}
                                >
                                  {eq}
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    });
                  })}
                  {extraIsolatedQuals.map((iq, idx) => {
                    const split = splitEquivalentQualificationClause(iq);
                    const hasSub = split.hasEquivalent && split.equivalentQualifications.length > 0;
                    return (
                      <li
                        key={`iso-${idx}`}
                        className={`leading-snug space-y-0.5 ${getBulletMarkerClass(
                          split.hasEquivalent ? split.anchorClause : iq,
                          'qualifications'
                        )}`}
                      >
                        <span className="text-slate-700 dark:text-slate-300 font-medium">
                          {split.hasEquivalent ? split.anchorClause : iq}
                        </span>
                        {hasSub && (
                          <ul className="list-disc ml-4 space-y-0.5 mt-0.5 text-[10.5px] text-slate-600 dark:text-slate-400">
                            {split.equivalentQualifications.map((eq, eqIdx) => (
                              <li
                                key={eqIdx}
                                className={getBulletMarkerClass(eq, 'qualifications')}
                              >
                                {eq}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                  {statedTiers.length === 0 && extraIsolatedQuals.length === 0 && effectiveInferredQualification && (
                    (effectiveInferredQualification.inferredBullets && effectiveInferredQualification.inferredBullets.length > 0
                      ? effectiveInferredQualification.inferredBullets
                      : effectiveInferredQualification.inferredText
                      ? [effectiveInferredQualification.inferredText]
                      : []
                    ).map((bullet, idx) => (
                      <li
                        key={`inf-${idx}`}
                        className={`leading-snug ${getBulletMarkerClass(bullet, 'qualifications')}`}
                      >
                        <span className="font-semibold text-amber-900 dark:text-amber-200">
                          {bullet}
                        </span>
                      </li>
                    ))
                  )}
                </ul>
                {statedTiers.length === 0 && extraIsolatedQuals.length === 0 && effectiveInferredQualification && (effectiveInferredQualification.inferredBullets?.length > 0 || effectiveInferredQualification.inferredText) && (
                  <div className="flex items-start gap-1.5 pt-0.5">
                    <SpanaReactionAvatar state="thinking" size="xs" className="!w-4 !h-4 mt-0.5" />
                    <p className="text-[10px] italic text-slate-500 dark:text-slate-400 leading-snug">
                      {effectiveInferredQualification.finePrint.replace(/^spana\s+/i, '')}
                    </p>
                  </div>
                )}
              </div>
              );
            })()}

            {/* Subsection 2: LICENSES */}
            {effectiveLicenses.length > 0 && (
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  LICENSES
                </p>
                <ul className="list-disc ml-4 space-y-1 text-[11px] text-slate-700 dark:text-slate-300">
                  {effectiveLicenses.map((lic, idx) => (
                    <li
                      key={`lic-${idx}`}
                      className={`leading-snug ${getBulletMarkerClass(lic, 'licenses')}`}
                    >
                      <span className="text-slate-700 dark:text-slate-300">{lic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Subsection 3: REGISTRATIONS */}
            {effectiveRegistrations.length > 0 && (
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  REGISTRATIONS
                </p>
                <ul className="list-disc ml-4 space-y-1 text-[11px] text-slate-700 dark:text-slate-300">
                  {effectiveRegistrations.map((reg, idx) => (
                    <li
                      key={`reg-${idx}`}
                      className={`leading-snug ${getBulletMarkerClass(reg, 'registrations')}`}
                    >
                      <span className="text-slate-700 dark:text-slate-300">{reg}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Subsection 4: EXPERIENCE */}
            {effectiveExperience.length > 0 && (
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  EXPERIENCE
                </p>
                <ul className="list-disc ml-4 space-y-1 text-[11px] text-slate-700 dark:text-slate-300">
                  {effectiveExperience.map((exp, idx) => (
                    <li
                      key={`exp-${idx}`}
                      className={`leading-snug ${getBulletMarkerClass(exp, 'experience')}`}
                    >
                      <span className="text-slate-700 dark:text-slate-300">{exp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Subsection 5: OTHER REQUIREMENTS */}
            {effectiveOtherRequirements.length > 0 && (
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  OTHER REQUIREMENTS
                </p>
                <ul className="list-disc ml-4 space-y-1 text-[11px] text-slate-700 dark:text-slate-300">
                  {effectiveOtherRequirements.map((item, idx) => (
                    <li
                      key={`other-${idx}`}
                      className={`leading-snug ${getBulletMarkerClass(item, 'otherAdvantages')}`}
                    >
                      <span className="text-slate-700 dark:text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. Workplace Tools */}
      {showWorkplaceTools && (
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-bold text-blue-700 dark:text-blue-400">
              Workplace Tools
            </span>
            {compScore && (
              <span
                className="text-[10.5px] font-bold tabular-nums text-slate-700 dark:text-slate-200"
                title={compScore.reason}
              >
                {compScore.score}% / {compScore.maxScore}%
              </span>
            )}
          </div>
          {workplaceToolsItems.length > 0 ? (
            <ul className="list-disc ml-4 space-y-0.5 text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
              {workplaceToolsItems.slice(0, detailed ? 8 : 5).map((item, i) => (
                <li key={i} className={getBulletMarkerClass(item, 'otherAdvantages')}>
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
              Not explicitly stated (Automatic 30% in Apply matching)
            </p>
          )}
        </div>
      )}

      {/* 3. Aptitudes & Values Alignment */}
      {showAptitudes && (
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-bold text-blue-700 dark:text-blue-400">
              Aptitudes &amp; Values Alignment
            </span>
            {cultureScore && (
              <span
                className="text-[10.5px] font-bold tabular-nums text-slate-700 dark:text-slate-200"
                title={cultureScore.reason}
              >
                {cultureScore.score}% / {cultureScore.maxScore}%
              </span>
            )}
          </div>
          {aptitudeItems.length > 0 ? (
            <ul className="list-disc ml-4 space-y-0.5 text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
              {aptitudeItems.slice(0, detailed ? 6 : 4).map((item, i) => (
                <li key={i} className={getBulletMarkerClass(item, 'otherAdvantages')}>
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
              Not explicitly stated (Automatic 15% in Apply matching)
            </p>
          )}
        </div>
      )}

      {/* 4. Advantageous (Strictly below Aptitudes) */}
      {detailed && dedupedAdvantageous.length > 0 && (
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-bold text-slate-900 dark:text-white">
              Advantageous
            </span>
          </div>
          <ul className="list-disc ml-4 space-y-0.5 text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
            {dedupedAdvantageous.map((adv, idx) => (
              <li key={`adv-${idx}`} className={getBulletMarkerClass(adv, 'otherAdvantages')}>
                {adv}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
