import {
  extractVacancyProfileBuckets,
  DRIVER_LICENCE_RE,
  STATUTORY_REG_RE,
  type VacancyProfileContext,
} from './vacancyProfileBuckets';
import {
  dedupeSynonymousRequirements,
  detectDisciplineFamilies,
  expandCanonicalSynonymsInText,
  extractSpecificQualificationTokens,
  inferQualificationTierOrder,
  isDisciplineCompatible,
  splitEquivalentQualificationClause,
} from './qualificationHierarchy';
import {
  inferQualificationDeterministic,
  type InferredQualificationResult,
} from './qualificationInference';
import { cleanSectionBullets } from './vacancyCardQualityCheck';
import type { EducationItem, ResumeData } from '../types/resume';
import type {
  ApplyFourSectionScoreBreakdown,
  QualificationDisplayGroup,
  VacancyProfileComparisonBucket,
  VacancyProfileComparisonBucketKey,
  VacancyProfileComparisonResult,
  VacancyQualificationRequirements,
  VacancyStructuredSections,
} from '../types/vacancy';

export const VACANCY_PROFILE_BUCKET_WEIGHTS: Record<VacancyProfileComparisonBucketKey, number> = {
  qualifications: 25,
  licenses: 10,
  registrations: 10,
  experience: 25,
  otherAdvantages: 30,
};

const STOP_WORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'that',
  'this',
  'from',
  'into',
  'must',
  'have',
  'will',
  'your',
  'able',
  'work',
  'working',
  'years',
  'year',
  'minimum',
  'least',
  'valid',
  'relevant',
  'appropriate',
  'required',
  'advantageous',
  'preferred',
  'including',
  'such',
  'skills',
  'skill',
  'knowledge',
  'experience',
  'ability',
  'strong',
  'good',
  'excellent',
  'proven',
  'track',
  'record',
  'plus',
  'added',
  'advantage',
  'grade',
  'level',
  'nqf',
  'undergraduate',
  'postgraduate',
  'qualification',
  'qualifications',
  'certificate',
  'diploma',
  'degree',
]);

function normalizeText(raw: string): string {
  return expandCanonicalSynonymsInText(raw)
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTokens(raw: string): string[] {
  return normalizeText(raw)
    .split(' ')
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
}

function hasTokenOverlap(requirement: string, candidateCorpus: string): boolean {
  const normReq = normalizeText(requirement);
  const normCorpus = normalizeText(candidateCorpus);
  if (!normReq || !normCorpus) return false;
  if (normCorpus.includes(normReq)) return true;

  const reqTokens = extractTokens(requirement);
  if (reqTokens.length === 0) return false;
  const corpusWords = new Set(normCorpus.split(' '));
  let hits = 0;
  for (const tok of reqTokens) {
    if (corpusWords.has(tok) || (tok.length >= 4 && normCorpus.includes(tok))) {
      hits++;
    }
  }
  const threshold = reqTokens.length === 1 ? 1 : Math.max(1, Math.ceil(reqTokens.length * 0.45));
  return hits >= threshold;
}

function getQualOrderFromText(text: string): number {
  return inferQualificationTierOrder(text);
}

function getDrivingLicenceRank(text: string): number {
  const low = String(text || '').toLowerCase();
  if (/\b(code\s*14|ec1?|heavy\s+articulated)\b/.test(low)) return 4;
  if (/\b(code\s*10|c1|heavy\s+motor)\b/.test(low)) return 3;
  if (/\b(code\s*8|\beb\b|\bcode\s*b\b|light\s+motor|driver'?s?\s*licen[cs]e|driving\s*licen[cs]e|valid\s+licen[cs]e)\b/.test(low)) return 2;
  if (/\b(code\s*a|motorcycle|learner'?s)\b/.test(low)) return 1;
  return 0;
}

function formatEducationLabel(edu: EducationItem): string {
  const levelLower = String(edu.level || '').toLowerCase();
  const isEnrolled = edu.enrollmentStatus === 'enrolled';
  if (levelLower.includes('high school') || levelLower === 'school') {
    const base = String(
      edu.highestLevelObtained ||
        edu.degree ||
        edu.course ||
        edu.qualificationLevel ||
        'Grade 12'
    ).trim();
    return isEnrolled ? `${base} (In Progress)` : base;
  }
  const baseDeg = String(
    edu.degree || edu.course || edu.qualificationLevel || edu.level || ''
  ).trim();
  const spec = String(edu.major || edu.field || edu.stream || '').trim();
  let label =
    baseDeg && spec && !baseDeg.toLowerCase().includes(spec.toLowerCase())
      ? `${baseDeg} in ${spec}`
      : baseDeg || spec;
  if (!label && edu.institution) label = edu.institution;
  if (isEnrolled && label) label = `${label} (In Progress)`;
  return label;
}

function parseExperienceYearValue(rawDate?: string, isCurrent?: boolean): number | null {
  if (isCurrent) {
    const now = new Date();
    return now.getFullYear() + now.getMonth() / 12;
  }
  const str = String(rawDate || '').trim();
  if (!str) return null;
  if (/present|current|now/i.test(str)) {
    const now = new Date();
    return now.getFullYear() + now.getMonth() / 12;
  }
  const yearMatch = str.match(/\b(19\d{2}|20\d{2})\b/);
  if (!yearMatch) return null;
  const year = Number(yearMatch[1]);
  const monthNames = [
    'jan', 'feb', 'mar', 'apr', 'may', 'jun',
    'jul', 'aug', 'sep', 'oct', 'nov', 'dec',
  ];
  const low = str.toLowerCase();
  let monthIdx = 5;
  for (let i = 0; i < monthNames.length; i++) {
    if (low.includes(monthNames[i])) {
      monthIdx = i;
      break;
    }
  }
  return year + monthIdx / 12;
}

const NUMBER_WORDS: Record<string, number> = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
  fifteen: 15,
  twenty: 20,
};

function parseExperienceYearsFromText(text: string): number | null {
  const low = String(text || '').toLowerCase();
  if (
    /\b(?:no\s+(?:prior\s+)?experience(?:\s+required)?|experience\s+not\s+required|none\s+required|entry[\s-]?level|less\s+than\s+(?:1|one)\s*years?|up\s+to\s+(?:1|one)\s*years?|0\s*[-–to]+\s*(?:1|one)\s*years?|0\s*[-–to]+\s*(?:6|12)\s*months?)\b/i.test(
      low
    )
  ) {
    return 0;
  }
  const numMatch = low.match(
    /\b(?:minimum\s+(?:of\s+)?|at\s+least\s+)?(\d+)\s*\+?\s*(?:-\s*\d+\s*)?years?\b/i
  );
  if (numMatch) {
    const n = Number(numMatch[1]);
    return Number.isFinite(n) && n >= 0 && n <= 40 ? n : null;
  }
  const wordMatch = low.match(
    /\b(?:minimum\s+(?:of\s+)?|at\s+least\s+)?(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty)\s+years?\b/i
  );
  if (wordMatch) {
    return NUMBER_WORDS[wordMatch[1]] ?? null;
  }
  return null;
}

function getExplicitNqfFromText(text: string): number {
  const low = String(text || '').toLowerCase();
  const m = low.match(/\bnqf\s*(?:level|lvl)?\s*[:\-]?\s*(10|[1-9])\b/);
  if (m) return Number(m[1]);
  if (/\b(phd|doctorate|doctoral|dphil|dtech)\b/.test(low)) return 10;
  if (/\b(master'?s?|mba|msc|mcom|mtech|mmed|llm|mpa|med|madmin)\b/.test(low)) return 9;
  if (/\b(honours|hons|pgdip|postgraduate\s+diploma|pgce|cta|mbchb|bpharm|bds|bchd|bsw|llb|beng|professional\s+bachelor)\b/.test(low)) return 8;
  if (/\b(bachelor'?s?|b\.?\s*sc|b\.?\s*com|b\.?\s*a\b|b\.?\s*tech|b\.?\s*admin|advanced\s+diploma|adv\s*dip|university\s+degree|\bdegree\b)\b/.test(low)) return 7;
  if (/\b(national\s+diploma|ndip|advanced\s+certificate|n5|n6|\bdiploma\b)\b/.test(low) && !/\b(postgraduate\s+diploma|advanced\s+diploma)\b/.test(low)) return 6;
  if (/\b(higher\s+certificate|n4|national\s+certificate)\b/.test(low)) return 5;
  const gradeRangeMatch = low.match(
    /\bgrade\s*(1[0-2]|[1-9])\s*(?:\/|\bor\b|[-–—])\s*(?:grade\s*)?(1[0-2]|[1-9])\b/
  );
  if (gradeRangeMatch) {
    const minG = Math.min(Number(gradeRangeMatch[1]), Number(gradeRangeMatch[2]));
    if (minG >= 12) return 4;
    if (minG === 11) return 3;
    if (minG === 10) return 2;
    if (minG >= 1 && minG <= 9) return 1;
  }
  if (/\b(grade\s*12|matric|nsc|senior\s+certificate|ncv\s*(?:level\s*)?4|n3)\b/.test(low)) return 4;
  if (/\b(grade\s*11|ncv\s*(?:level\s*)?3|\bn2\b)\b/.test(low)) return 3;
  if (/\b(grade\s*10|ncv\s*(?:level\s*)?2|\bn1\b)\b/.test(low)) return 2;
  if (/\b(grade\s*[1-9]|abet(?:\s*(?:level\s*)?[1-4])?|get\s*certificate|general\s+education\s+and\s+training)\b/.test(low)) return 1;
  return 0;
}

const EXPERIENCE_ROLE_SYNONYM_GROUPS: RegExp[] = [
  /\b(doctor|medical\s+officer|medical\s+practitioner|physician|surgeon|general\s+practitioner|\bgp\b|clinician|registrar|mbchb)\b/i,
  /\b(driver|chauffeur|delivery\s+driver|truck\s+driver|heavy\s+duty\s+driver|courier|code\s*(?:8|10|14)\s+driver)\b/i,
  /\b(nurse|registered\s+nurse|professional\s+nurse|enrolled\s+nurse|staff\s+nurse|nursing\s+sister|midwife|ward\s+sister|matron|sanc)\b/i,
  /\b(pharmacist|pharmacy\s+manager|dispensary\s+pharmacist|sapc)\b/i,
  /\b(dentist|dental\s+practitioner|dental\s+surgeon|bds|bchd)\b/i,
  /\b(accountant|chartered\s+accountant|financial\s+accountant|auditor|bookkeeper|tax\s+specialist|finance\s+officer)\b/i,
  /\b(teacher|educator|lecturer|instructor|tutor|sace)\b/i,
  /\b(software\s+developer|software\s+engineer|programmer|full[\s-]?stack|frontend\s+developer|backend\s+developer|web\s+developer)\b/i,
  /\b(electrician|electrical\s+technician|electrical\s+engineer|wireman|instrumentation\s+technician)\b/i,
  /\b(mechanic|diesel\s+mechanic|fitter|millwright|boilermaker|welder|mechanical\s+technician|mechanical\s+engineer)\b/i,
  /\b(miner|mining\s+engineer|mining\s+supervisor|mining\s+technician|blaster|rock\s+engineer|mineral\s+processing)\b/i,
  /\b(admin|administrator|administrative\s+(?:clerk|officer|assistant)|office\s+administrator|secretary|receptionist|clerk)\b/i,
  /\b(security\s+officer|security\s+guard|psira|access\s+control|patrol\s+officer)\b/i,
  /\b(social\s+worker|sacssp|case\s+worker|community\s+worker)\b/i,
  /\b(dietitian|dietician|nutritionist|dietetics)\b/i,
  /\b(physiotherapist|physio|occupational\s+therapist|radiographer|sonographer|paramedic)\b/i,
];

const EXPERIENCE_FILLER_TOKENS = new Set([
  'relevant',
  'working',
  'work',
  'experience',
  'experienced',
  'worked',
  'acting',
  'serving',
  'years',
  'year',
  'yrs',
  'yr',
  'minimum',
  'least',
  'plus',
  'more',
  'less',
  'proven',
  'track',
  'record',
  'hands',
  'on',
  'field',
  'role',
  'position',
  'capacity',
  'environment',
  'sector',
  'industry',
  'hospital',
  'clinic',
  'company',
  'for',
  'as',
  'in',
  'of',
  'a',
  'an',
  'the',
  'and',
  'or',
  'with',
  'at',
  'to',
  'knowledge',
  'understanding',
  'exposure',
  'familiarity',
  'practical',
  'appropriate',
  'sound',
  'deep',
  'good',
  'strong',
  'extensive',
  'thorough',
  'ability',
  'demonstrated',
  'skills',
  'skill',
  'related',
  'required',
  'must',
  'have',
  'any',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
]);

interface ExperienceEntryRecord {
  index: number;
  role: string;
  company: string;
  years: number;
  corpus: string;
  displayLabel: string;
}

function buildExperienceEntryRecords(resume?: ResumeData | null): ExperienceEntryRecord[] {
  if (!resume || !Array.isArray(resume.experience)) return [];
  const records: ExperienceEntryRecord[] = [];
  for (const exp of resume.experience) {
    const role = String(exp.role || '').trim();
    const company = String(exp.company || '').trim();
    const highlights = Array.isArray(exp.highlights) ? exp.highlights.join(' ') : '';
    if (!role && !company && !highlights) continue;
    const start = parseExperienceYearValue(exp.startDate, false);
    const end = parseExperienceYearValue(exp.endDate, exp.isCurrent);
    let years = 0;
    if (start !== null && end !== null && end >= start) {
      years = Math.round(Math.max(0.25, end - start) * 10) / 10;
    } else {
      const explicitFromText = parseExperienceYearsFromText(`${role} ${highlights}`);
      if (explicitFromText !== null) {
        years = explicitFromText;
      }
    }
    const roundedYears = years > 0 ? Math.max(1, Math.round(years)) : 0;
    const roleLabel = role || company;
    let displayLabel = '';
    if (roundedYears > 0 && role) {
      displayLabel = `${roundedYears} ${roundedYears === 1 ? 'year' : 'years'} as ${role}${company ? ` (${company})` : ''}`;
    } else {
      displayLabel = role && company ? `${role} (${company})` : roleLabel;
    }
    records.push({
      index: records.length,
      role,
      company,
      years: years > 0 ? years : 0,
      corpus: `${role} ${company} ${highlights}`.trim(),
      displayLabel,
    });
  }
  return records;
}

function doesExperienceEntryMatchContext(
  requirementText: string,
  entry: ExperienceEntryRecord
): boolean {
  const reqLow = String(requirementText || '').toLowerCase();
  const entryLow = `${entry.role} ${entry.corpus}`.toLowerCase();

  // Special rule: "knowledge and experience in <field>" with no years specified
  // is satisfied by ANY amount of experience as long as it is in the required field.
  const knowledgeAndExpMatch = reqLow.match(
    /\b(?:knowledge\s+(?:of\s+)?and\s+(?:practical\s+|relevant\s+)?experience|experience\s+and\s+knowledge)\s+(?:in|of|with)\s+(.+)$/i
  );
  const targetTextForTokens = knowledgeAndExpMatch ? knowledgeAndExpMatch[1] : requirementText;

  // Check if requirement references a known occupational role family
  const matchedReqGroups = EXPERIENCE_ROLE_SYNONYM_GROUPS.filter((re) =>
    re.test(targetTextForTokens.toLowerCase())
  );
  if (matchedReqGroups.length > 0) {
    return matchedReqGroups.some((re) => re.test(entryLow));
  }

  // Extract meaningful non-filler domain/role tokens from the requirement
  const reqTokens = normalizeText(targetTextForTokens)
    .split(' ')
    .filter((t) => t.length >= 3 && !EXPERIENCE_FILLER_TOKENS.has(t));

  // If requirement is purely generic like "5 years experience" with no role/field stated, accept any entry
  if (reqTokens.length === 0) {
    return true;
  }

  const entryNorm = normalizeText(entry.corpus);
  const entryWords = new Set(entryNorm.split(' '));
  let hits = 0;
  for (const tok of reqTokens) {
    const stem = tok.length >= 5 ? tok.slice(0, tok.length - 1) : tok;
    if (
      entryWords.has(tok) ||
      (tok.length >= 4 && entryNorm.includes(tok)) ||
      (stem.length >= 4 && entryNorm.includes(stem))
    ) {
      hits++;
    }
  }
  const threshold = reqTokens.length === 1 ? 1 : Math.max(1, Math.ceil(reqTokens.length * 0.5));
  return hits >= threshold;
}

function computeCandidateYears(resume?: ResumeData | null): number {
  if (!resume) return 0;
  const explicit = resume.aiDeducedProfile?.experienceYears;
  let total = 0;
  for (const exp of resume.experience || []) {
    const start = parseExperienceYearValue(exp.startDate, false);
    const end = parseExperienceYearValue(exp.endDate, exp.isCurrent);
    if (start !== null && end !== null && end >= start) {
      total += Math.max(0.25, end - start);
    }
  }
  const rounded = Math.round(total * 10) / 10;
  if (rounded > 0) return Math.round(rounded);
  return typeof explicit === 'number' && explicit > 0 ? Math.round(explicit) : 0;
}

function extractRequiredYears(text: string): number | null {
  return parseExperienceYearsFromText(text);
}

export interface EvaluateVacancyProfileComparisonParams {
  sections: VacancyStructuredSections;
  scoreBreakdown?: ApplyFourSectionScoreBreakdown;
  qualificationRequirements?: VacancyQualificationRequirements;
  advantageousRequirements?: string[];
  extraCompetencies?: string[];
  extraAptitudes?: string[];
  extraSkills?: string[];
  vacancyContext?: VacancyProfileContext;
  candidateResume?: ResumeData | null;
  inferredQualificationOverride?: InferredQualificationResult | null;
}

export function evaluateVacancyProfileComparison({
  sections,
  scoreBreakdown,
  qualificationRequirements,
  advantageousRequirements = [],
  extraCompetencies = [],
  extraAptitudes = [],
  extraSkills = [],
  vacancyContext,
  candidateResume,
  inferredQualificationOverride,
}: EvaluateVacancyProfileComparisonParams): VacancyProfileComparisonResult {
  const extracted = extractVacancyProfileBuckets({
    sections,
    scoreBreakdown,
    qualificationRequirements,
    advantageousRequirements,
    extraCompetencies,
    extraAptitudes,
    extraSkills,
    vacancyContext,
  });

  const {
    statedQualifications,
    qualificationGroups,
    extractedLicenses: rawExtractedLicenses,
    extractedRegistrations: rawExtractedRegistrations,
    experienceBullets: rawExperienceBullets,
    otherAdvantages: rawOtherAdvantages,
    isQualificationsEmpty,
    inferJobTitle,
    inferLicence,
    inferExperience,
    inferRegistrations,
    inferEmployer,
  } = extracted;

  // Apply deterministic Spana fix cleanup so comparison & match scores reflect cleaned bullets
  const extractedLicenses = cleanSectionBullets(rawExtractedLicenses, { splitCommas: false });
  const extractedRegistrations = cleanSectionBullets(rawExtractedRegistrations, { splitCommas: true });
  const experienceBullets = cleanSectionBullets(rawExperienceBullets, { splitCommas: false });
  const otherAdvantages = cleanSectionBullets(rawOtherAdvantages, { splitCommas: true });

  const effectiveInferredQualification =
    inferredQualificationOverride ||
    (isQualificationsEmpty && inferJobTitle
      ? inferQualificationDeterministic({
          jobTitle: inferJobTitle,
          licence: inferLicence,
          experience: inferExperience,
          registrations: inferRegistrations,
          employer: inferEmployer,
        })
      : null);

  const hasResume = Boolean(candidateResume);

  // ------------------------------------------------------------------
  // 1. Qualifications (25%)
  // ------------------------------------------------------------------
  const inferredBullets = effectiveInferredQualification
    ? (Array.isArray(effectiveInferredQualification.inferredBullets) &&
      effectiveInferredQualification.inferredBullets.length > 0
        ? effectiveInferredQualification.inferredBullets.filter(Boolean)
        : effectiveInferredQualification.inferredText
        ? [effectiveInferredQualification.inferredText]
        : [])
    : [];

  const reqQuals =
    statedQualifications.length > 0
      ? statedQualifications.slice(0, 8)
      : inferredBullets;

  const completedEdus = (candidateResume?.education || []).filter(
    (e) => e.enrollmentStatus !== 'enrolled'
  );
  const enrolledEdus = (candidateResume?.education || []).filter(
    (e) => e.enrollmentStatus === 'enrolled'
  );
  const candQualRecords: Array<{ label: string; corpus: string; order: number; completed: boolean }> = [];

  for (const edu of [...completedEdus, ...enrolledEdus]) {
    const label = formatEducationLabel(edu);
    if (!label) continue;
    const corpus = [
      edu.level,
      edu.tertiaryType,
      edu.qualificationLevel,
      edu.degree,
      edu.course,
      edu.stream,
      edu.major,
      edu.field,
      edu.highestLevelObtained,
      edu.honors,
      ...(Array.isArray(edu.subjects) ? edu.subjects : []),
    ]
      .filter(Boolean)
      .join(' ');
    candQualRecords.push({
      label,
      corpus,
      order: getQualOrderFromText(corpus),
      completed: edu.enrollmentStatus !== 'enrolled',
    });
  }

  for (const cert of candidateResume?.certificationsWorkplace || []) {
    if (/\b(red\s*seal|trade\s*test|r\.?\s*425|nursing\s+management|post[\s-]?basic)\b/i.test(cert)) {
      candQualRecords.push({
        label: cert,
        corpus: cert,
        order: getQualOrderFromText(cert) || 3,
        completed: true,
      });
    }
  }

  if (candQualRecords.length === 0 && candidateResume?.aiDeducedProfile?.qualificationLevel) {
    const deducedTitle = candidateResume.aiDeducedProfile.specialization
      ? `${candidateResume.aiDeducedProfile.qualificationLevel} in ${candidateResume.aiDeducedProfile.specialization}`
      : candidateResume.aiDeducedProfile.qualificationLevel;
    candQualRecords.push({
      label: deducedTitle,
      corpus: deducedTitle,
      order: getQualOrderFromText(deducedTitle),
      completed: true,
    });
  }

  const candQualLabels = Array.from(new Set(candQualRecords.map((r) => r.label))).slice(0, 4);
  const completedQuals = candQualRecords.filter((r) => r.completed);

  const groupsToScore: Array<{ tierKey?: string; options: string[] }> =
    qualificationGroups.length > 0
      ? qualificationGroups
      : inferredBullets.map((b) => ({ options: [b] }));
  const qualTotal = groupsToScore.length;
  const requiredGroups: QualificationDisplayGroup[] = [];
  const matchedQualReqIndices = new Set<number>();
  const partialQualReqIndices = new Set<number>();
  const matchedQualCandIndices = new Set<number>();

  let qualMatched = 0;
  let qualPartialCredit = 0;
  for (let gIdx = 0; gIdx < groupsToScore.length; gIdx++) {
    const group = groupsToScore[gIdx];
    const splitItems = group.options.map((opt) => splitEquivalentQualificationClause(opt));
    const anchorOptions = dedupeSynonymousRequirements(
      splitItems.flatMap((sp) => sp.anchorOptions)
    );
    const equivalentQualifications = dedupeSynonymousRequirements(
      splitItems.flatMap((sp) => sp.equivalentQualifications)
    ).filter((eq) => !anchorOptions.some((a) => a.toLowerCase() === eq.toLowerCase()));

    if (anchorOptions.length > 1) {
      requiredGroups.push({
        kind: 'either_of',
        options: anchorOptions,
        ...(equivalentQualifications.length > 0 ? { equivalentQualifications } : {}),
      });
    } else if (equivalentQualifications.length > 0) {
      requiredGroups.push({
        kind: 'with_equivalent',
        label: anchorOptions[0] || group.options[0],
        options: anchorOptions.length > 0 ? anchorOptions : [group.options[0]],
        equivalentQualifications,
      });
    } else if (anchorOptions.length > 0) {
      requiredGroups.push({
        kind: 'single',
        label: anchorOptions[0],
        options: anchorOptions,
      });
    }

    if (!hasResume) continue;

    const alternatives = Array.from(
      new Set([...anchorOptions, ...equivalentQualifications])
    );
    let matchedAnyCandIdx = -1;
    const isMetDirect = alternatives.some((alt) => {
      const rawReqOrder = getQualOrderFromText(alt);
      const reqOrder =
        rawReqOrder > 0
          ? rawReqOrder
          : /\b(?:tertiary|saqa|formal|recogni[sz]ed|post[\s-]?matric|academic)\b/i.test(alt)
          ? 2
          : 0;
      const reqNqf = getExplicitNqfFromText(alt);
      const reqFams = detectDisciplineFamilies(alt);
      const reqSpecific = extractSpecificQualificationTokens(alt);
      return completedQuals.some((cand) => {
        const candNqf = getExplicitNqfFromText(cand.corpus);
        const nqfSatisfied = reqNqf > 0 && candNqf >= reqNqf;
        if (reqOrder > 0 && cand.order < reqOrder && !nqfSatisfied) return false;
        if (reqNqf > 0 && candNqf > 0 && candNqf < reqNqf) return false;
        const isSchoolGradeReq =
          reqNqf >= 1 && reqNqf <= 4 && reqFams.length === 0 && reqSpecific.length === 0;
        let hit = false;
        if (isSchoolGradeReq && (candNqf >= reqNqf || cand.order >= 1)) {
          hit = true;
        } else if (reqOrder === 1 && reqFams.length === 0 && reqSpecific.length === 0 && (cand.order >= 1 || candNqf >= 4)) {
          hit = true;
        } else if (reqFams.length > 0) {
          const dc = isDisciplineCompatible(alt, cand.corpus);
          const cleanedAltForField = alt
            .replace(
              /\b(?:allowing|allows?|enabling|that\s+allows?|for|with)\s+(?:current\s+|annual\s+|full\s+|independent\s+practice\s+)?(?:registration|registering)\s+(?:with|by|under|at)\b.*$/i,
              ' '
            )
            .replace(/\b(hpcsa|sanc|sapc|saica|saipa|ecsa|sace|sacssp|psira|lpc)\b/gi, ' ')
            .replace(/\s+/g, ' ')
            .trim();
          const altFieldSpecific = extractSpecificQualificationTokens(cleanedAltForField);
          const hasDirectFieldMatch =
            altFieldSpecific.length === 0 || hasTokenOverlap(cleanedAltForField, cand.corpus);
          hit = dc.matched && dc.exact && !dc.viaEquivalent && hasDirectFieldMatch;
        } else if (reqSpecific.length === 0) {
          hit = reqOrder > 0 ? cand.order >= reqOrder || nqfSatisfied : nqfSatisfied;
        } else {
          const dc = isDisciplineCompatible(alt, cand.corpus);
          hit = (dc.matched && dc.exact && !dc.viaEquivalent) || hasTokenOverlap(alt, cand.corpus);
        }
        if (hit && matchedAnyCandIdx === -1) {
          const labelIdx = candQualLabels.indexOf(cand.label);
          if (labelIdx >= 0) matchedAnyCandIdx = labelIdx;
        }
        return hit;
      });
    });

    if (isMetDirect) {
      qualMatched++;
      matchedQualReqIndices.add(gIdx);
      if (matchedAnyCandIdx >= 0) matchedQualCandIndices.add(matchedAnyCandIdx);
      continue;
    }

    const cascadeTierMatch =
      group.tierKey &&
      scoreBreakdown?.prerequisiteCascade?.find(
        (t) =>
          t.stated &&
          t.key === group.tierKey &&
          t.status === 'met' &&
          (t.qualificationComparison?.matchType === 'general' ||
            Boolean(t.equivalentApplied) ||
            (t.requiredOptionGroups?.length || 1) <= 1)
      );
    if (cascadeTierMatch) {
      const tierHasHighSchoolOnly = cascadeTierMatch.key === 'high_school';
      const candHasTertiaryOrMatric = completedQuals.some((c) => c.order >= 1);
      if (
        (tierHasHighSchoolOnly &&
          cascadeTierMatch.qualificationComparison?.matchType === 'general' &&
          candHasTertiaryOrMatric) ||
        Boolean(
          scoreBreakdown?.formalQualificationsCompliance?.score === 18 &&
            /partial|equivalent/i.test(scoreBreakdown?.formalQualificationsCompliance?.reason || '')
        )
      ) {
        qualMatched++;
        matchedQualReqIndices.add(gIdx);
        if (candQualLabels.length > 0) matchedQualCandIndices.add(0);
        continue;
      }
    }

    // Orange (partial) match: relevant or alternative qualification at the required tier/NQF
    const RELATED_FIELD_GROUPS: RegExp[] = [
      /\b(agric\w*|natural\s+resource\w*|environmental\w*|animal\s+health|forestry|horticultur\w*|conservation|veterinary|ecology|land\s+management)\b/i,
      /\b(account\w*|financ\w*|audit\w*|econom\w*|commerce|tax|banking|bookkeep\w*|financial\s+management)\b/i,
      /\b(human\s+resource\w*|\bhr\b|\bhrm\b|industrial\s+psycholog\w*|public\s+admin\w*|public\s+management|business\s+admin\w*|business\s+management|labour\s+relations)\b/i,
      /\b(information\s+technolog\w*|\bit\b|computer\s+science|software|informatics|information\s+systems|cyber\w*|data\s+science|networking)\b/i,
      /\b(nurs\w*|health\s+science\w*|medical|clinical|pharmac\w*|public\s+health|dietet\w*|physiotherap\w*|occupational\s+therap\w*|social\s+work\w*)\b/i,
      /\b(civil|mechanical|electrical|industrial|mining|chemical|engineering|artisan|metallurg\w*|construction|quantity\s+survey\w*)\b/i,
      /\b(law|legal|llb|criminolog\w*|policing|forensic\w*|compliance|governance|justice)\b/i,
      /\b(supply\s+chain|logistics|procurement|purchasing|operations|transport\w*|fleet)\b/i,
      /\b(educat\w*|teach\w*|training|development|early\s+childhood|psycholog\w*|social\s+science\w*|sociolog\w*)\b/i,
      /\b(market\w*|communicat\w*|journalis\w*|media|public\s+relations|graphic\s+design|advertis\w*)\b/i,
    ];
    let partialCandIdx = -1;
    const isRelevantOrAlternative = alternatives.some((alt) => {
      const reqNqf = getExplicitNqfFromText(alt);
      const rawReqOrder = getQualOrderFromText(alt);
      const reqNeedsTradeTest = /\b(trade\s*test|red\s*seal|artisan|section\s*(?:13|26d)|qualified\s+(?:electrician|plumber|fitter|boilermaker|mechanic|millwright|welder|toolmaker|carpenter|bricklayer|rigger))\b/i.test(alt);
      const acceptsAlternative = /\b(relevant|related|appropriate|equivalent|similar|any\s+field)\b/i.test(alt);
      return completedQuals.some((cand) => {
        const candNqf = getExplicitNqfFromText(cand.corpus);
        const candHasTradeOrTertiary =
          cand.order >= 2 ||
          candNqf >= 5 ||
          /\b(trade\s*test|red\s*seal|artisan|section\s*(?:13|26d)|occupational\s+certificate|n[4-6]\b|diploma|degree|btech|b\.?eng|b\.?sc|b\.?com)\b/i.test(cand.corpus);
        if (reqNeedsTradeTest && !candHasTradeOrTertiary) return false;
        const meetsLevel =
          (reqNqf > 0 && candNqf >= reqNqf) ||
          (rawReqOrder > 0 && cand.order >= rawReqOrder);
        if (!meetsLevel) return false;
        const sharesRelatedGroup = RELATED_FIELD_GROUPS.some(
          (re) => re.test(alt) && re.test(cand.corpus)
        );
        const hasPartialOverlap = hasTokenOverlap(alt, cand.corpus);
        if (sharesRelatedGroup || hasPartialOverlap || acceptsAlternative) {
          const idx = candQualLabels.indexOf(cand.label);
          if (idx >= 0 && partialCandIdx === -1) partialCandIdx = idx;
          return true;
        }
        return false;
      });
    });

    if (isRelevantOrAlternative) {
      partialQualReqIndices.add(gIdx);
      qualPartialCredit += 0.6;
      if (partialCandIdx >= 0) matchedQualCandIndices.add(partialCandIdx);
    }
  }

  // ------------------------------------------------------------------
  // 2. Licenses (10%)
  // ------------------------------------------------------------------
  const reqLicenses = extractedLicenses.slice(0, 4);
  const rawDriving = String(candidateResume?.personalInfo?.drivingLicense || '').trim();
  const hasDriving =
    Boolean(rawDriving) && !/^(none|not\s+applicable|not\s+specified|n\/a)$/i.test(rawDriving);
  const candLicensePool = Array.from(
    new Set(
      [
        ...(hasDriving ? [rawDriving] : []),
        ...(candidateResume?.certificationsWorkplace || []),
        ...(candidateResume?.certificationsTools || []),
        ...(candidateResume?.certificationsGeneral || []),
        ...(candidateResume?.certifications || []),
        ...(candidateResume?.professionalRegistrations || []),
        ...(candidateResume?.certificationsAndRegistrations || []),
      ]
        .map((s) => String(s || '').trim())
        .filter(
          (s) =>
            Boolean(s) &&
            (s === rawDriving ||
              DRIVER_LICENCE_RE.test(s) ||
              /\b(forklift|crane|rigging|reach\s*truck|firearm|skipper|pilot)\b/i.test(s))
        )
    )
  );
  const candLicCorpus = candLicensePool.join(' | ');
  const candMaxDrivingRank = candLicensePool.reduce(
    (max, item) => Math.max(max, getDrivingLicenceRank(item)),
    0
  );

  const candLicSlice = candLicensePool.slice(0, 4);
  const matchedLicReqIndices = new Set<number>();
  const matchedLicCandIndices = new Set<number>();
  let licMatched = 0;
  if (hasResume) {
    for (let i = 0; i < reqLicenses.length; i++) {
      const reqLic = reqLicenses[i];
      const mcHit = scoreBreakdown?.mandatoryRequirementChecks?.some(
        (mc) =>
          mc.met &&
          (normalizeText(mc.requirement) === normalizeText(reqLic) ||
            normalizeText(mc.requirement).includes(normalizeText(reqLic)))
      );
      if (mcHit) {
        licMatched++;
        matchedLicReqIndices.add(i);
        const ci = candLicSlice.findIndex((c) => hasTokenOverlap(reqLic, c) || getDrivingLicenceRank(c) >= Math.max(1, getDrivingLicenceRank(reqLic)));
        if (ci >= 0) matchedLicCandIndices.add(ci);
        continue;
      }
      const reqRank = getDrivingLicenceRank(reqLic);
      if (reqRank > 0 || DRIVER_LICENCE_RE.test(reqLic)) {
        const needsPrdp = /\b(prdp|pdp|public\s+driving)\b/i.test(reqLic);
        const hasPrdp = !needsPrdp || /\b(prdp|pdp|public\s+driving)\b/i.test(candLicCorpus);
        if (hasPrdp && candMaxDrivingRank >= Math.max(1, reqRank)) {
          licMatched++;
          matchedLicReqIndices.add(i);
          candLicSlice.forEach((c, ci) => {
            if (getDrivingLicenceRank(c) >= Math.max(1, reqRank)) matchedLicCandIndices.add(ci);
          });
          continue;
        }
      }
      if (hasTokenOverlap(reqLic, candLicCorpus)) {
        licMatched++;
        matchedLicReqIndices.add(i);
        const ci = candLicSlice.findIndex((c) => hasTokenOverlap(reqLic, c));
        if (ci >= 0) matchedLicCandIndices.add(ci);
      }
    }
  }

  // ------------------------------------------------------------------
  // 3. Registrations (10%)
  // ------------------------------------------------------------------
  const reqRegs = extractedRegistrations.slice(0, 4);
  const candRegPool = Array.from(
    new Set(
      [
        ...(candidateResume?.professionalRegistrations || []),
        ...(candidateResume?.certificationsAndRegistrations || []).filter(
          (s) => !DRIVER_LICENCE_RE.test(s)
        ),
        ...(candidateResume?.certificationsWorkplace || []).filter((s) =>
          STATUTORY_REG_RE.test(s)
        ),
        ...(candidateResume?.certificationsGeneral || []).filter((s) =>
          STATUTORY_REG_RE.test(s)
        ),
        ...(candidateResume?.certifications || []).filter((s) => STATUTORY_REG_RE.test(s)),
        ...(candidateResume?.aiDeducedProfile?.professionalRegistrations || []),
      ]
        .map((s) => String(s || '').trim())
        .filter(Boolean)
    )
  );
  const candRegCorpus = candRegPool.join(' | ');
  const candRegSlice = candRegPool.slice(0, 4);
  const matchedRegReqIndices = new Set<number>();
  const matchedRegCandIndices = new Set<number>();

  let regMatched = 0;
  if (hasResume) {
    const bodies = ['sanc', 'hpcsa', 'sapc', 'psira', 'ecsa', 'saica', 'saipa', 'sace', 'lpc', 'sacnasp', 'sacssp', 'plato'];
    for (let i = 0; i < reqRegs.length; i++) {
      const reqReg = reqRegs[i];
      const mcHit = scoreBreakdown?.mandatoryRequirementChecks?.some(
        (mc) =>
          mc.met &&
          (normalizeText(mc.requirement) === normalizeText(reqReg) ||
            normalizeText(mc.requirement).includes(normalizeText(reqReg)))
      );
      const reqLow = reqReg.toLowerCase();
      const candLow = candRegCorpus.toLowerCase();
      const bodyMatch = bodies.some((b) => new RegExp(`\\b${b}\\b`, 'i').test(reqLow) && new RegExp(`\\b${b}\\b`, 'i').test(candLow));
      if (mcHit || bodyMatch || hasTokenOverlap(reqReg, candRegCorpus)) {
        regMatched++;
        matchedRegReqIndices.add(i);
        candRegSlice.forEach((c, ci) => {
          const cLow = c.toLowerCase();
          if (
            bodies.some((b) => new RegExp(`\\b${b}\\b`, 'i').test(reqLow) && new RegExp(`\\b${b}\\b`, 'i').test(cLow)) ||
            hasTokenOverlap(reqReg, c)
          ) {
            matchedRegCandIndices.add(ci);
          }
        });
      }
    }
  }

  // ------------------------------------------------------------------
  // 4. Experience (25%) — contextual role matching + per-role years
  // ------------------------------------------------------------------
  const reqExps = experienceBullets.slice(0, 4);
  const expRecords = buildExperienceEntryRecords(candidateResume);
  const candExpSlice = expRecords.slice(0, 4);
  const candExpItems = candExpSlice.map((rec) => rec.displayLabel);
  const candTotalYears = computeCandidateYears(candidateResume);
  const matchedExpReqIndices = new Set<number>();
  const matchedExpCandIndices = new Set<number>();

  let expMatched = 0;
  if (hasResume) {
    for (let i = 0; i < reqExps.length; i++) {
      const reqExp = reqExps[i];
      const reqYears = extractRequiredYears(reqExp);
      const relevantEntries = expRecords.filter((rec) =>
        doesExperienceEntryMatchContext(reqExp, rec)
      );

      if (reqYears === 0) {
        // 0-1 year / no experience required is always satisfied even with no experience in CV
        expMatched++;
        matchedExpReqIndices.add(i);
        relevantEntries.forEach((rec) => {
          if (rec.index < candExpSlice.length) matchedExpCandIndices.add(rec.index);
        });
      } else if (reqYears !== null) {
        // Sum years ONLY across contextually relevant entries (never count driving toward doctor!)
        const relevantYears = relevantEntries.reduce((sum, rec) => sum + rec.years, 0);
        const isPurelyGeneric =
          normalizeText(reqExp)
            .split(' ')
            .filter((t) => t.length >= 3 && !EXPERIENCE_FILLER_TOKENS.has(t)).length === 0 &&
          !EXPERIENCE_ROLE_SYNONYM_GROUPS.some((re) => re.test(reqExp));
        const effectiveYears = isPurelyGeneric && relevantYears === 0 ? candTotalYears : relevantYears;
        if (relevantEntries.length > 0 && Math.round(effectiveYears * 10) / 10 >= reqYears) {
          expMatched++;
          matchedExpReqIndices.add(i);
          relevantEntries.forEach((rec) => {
            if (rec.index < candExpSlice.length) matchedExpCandIndices.add(rec.index);
          });
        }
      } else if (relevantEntries.length > 0) {
        expMatched++;
        matchedExpReqIndices.add(i);
        relevantEntries.forEach((rec) => {
          if (rec.index < candExpSlice.length) matchedExpCandIndices.add(rec.index);
        });
      }
    }
  }

  // ------------------------------------------------------------------
  // 5. Other Advantages (30%)
  // ------------------------------------------------------------------
  const reqAdvantages = otherAdvantages;
  const candLicSet = new Set(candLicensePool.map((s) => s.toLowerCase()));
  const candRegSet = new Set(candRegPool.map((s) => s.toLowerCase()));

  const candLanguagePool = (candidateResume?.languages || [])
    .map((l) => String(l?.language || '').trim())
    .filter(Boolean);
  const candLocationPool = [
    candidateResume?.personalInfo?.location,
    candidateResume?.personalInfo?.city,
    candidateResume?.personalInfo?.suburb,
    candidateResume?.personalInfo?.areaCode,
  ]
    .map((s) => String(s || '').trim())
    .filter(Boolean);

  const candAdvantagePool = Array.from(
    new Set(
      [
        ...(candidateResume?.skills?.tools || []),
        ...(candidateResume?.skills?.technical || []),
        ...(candidateResume?.certificationsTools || []),
        ...(candidateResume?.aptitudes || []),
        ...(candidateResume?.skills?.soft || []),
        ...(candidateResume?.certificationsWorkplace || []),
        ...(candidateResume?.certificationsGeneral || []),
        ...(candidateResume?.certifications || []),
        ...candLanguagePool,
        ...candLocationPool,
      ]
        .map((s) => String(s || '').trim())
        .filter(
          (s) =>
            Boolean(s) &&
            !candLicSet.has(s.toLowerCase()) &&
            !candRegSet.has(s.toLowerCase())
        )
    )
  );
  const candExpCorpus = [
    candidateResume?.personalInfo?.title || '',
    ...expRecords.map((e) => e.corpus),
    ...(candidateResume?.skills?.technical || []),
    ...(candidateResume?.skills?.tools || []),
  ]
    .filter(Boolean)
    .join(' | ');
  const candAdvCorpus = [
    ...candAdvantagePool,
    candExpCorpus,
    candidateResume?.summary || '',
  ]
    .filter(Boolean)
    .join(' | ');
  const candAdvCorpusLow = normalizeText(candAdvCorpus);

  const matchedBreakdownSet = new Set(
    [
      ...(scoreBreakdown?.roleSpecificCompetencies?.matchedItems || []),
      ...(scoreBreakdown?.cultureAddValues?.matchedItems || []),
    ].map((s) => normalizeText(s))
  );

  const matchedAdvReqIndices = new Set<number>();
  const partialAdvReqIndices = new Set<number>();
  let advMatched = 0;
  if (hasResume) {
    for (let i = 0; i < reqAdvantages.length; i++) {
      const reqAdv = reqAdvantages[i];
      if (
        matchedBreakdownSet.has(normalizeText(reqAdv)) ||
        hasTokenOverlap(reqAdv, candAdvCorpus)
      ) {
        advMatched++;
        matchedAdvReqIndices.add(i);
      } else {
        const reqStemTokens = normalizeText(reqAdv)
          .split(' ')
          .filter((t) => t.length >= 5);
        if (reqStemTokens.some((t) => candAdvCorpusLow.includes(t.slice(0, 5)))) {
          partialAdvReqIndices.add(i);
        }
      }
    }
  }

  const sortedCandAdv = [...candAdvantagePool].sort((a, b) => {
    const aHits = reqAdvantages.some((r) => hasTokenOverlap(r, a) || hasTokenOverlap(a, r)) ? 0 : 1;
    const bHits = reqAdvantages.some((r) => hasTokenOverlap(r, b) || hasTokenOverlap(b, r)) ? 0 : 1;
    return aHits - bHits;
  });
  const candAdvSlice = sortedCandAdv.slice(0, 5);
  const matchedAdvCandIndices = new Set<number>();
  if (hasResume) {
    candAdvSlice.forEach((c, ci) => {
      if (reqAdvantages.some((r) => hasTokenOverlap(r, c) || hasTokenOverlap(c, r))) {
        matchedAdvCandIndices.add(ci);
      }
    });
  }

  const buildBucket = (
    key: VacancyProfileComparisonBucketKey,
    title: string,
    requiredItems: string[],
    candidateItems: string[],
    matchedCount: number,
    totalCount: number,
    extra?: {
      isInferredQualification?: boolean;
      inferredFinePrint?: string;
      requiredGroups?: QualificationDisplayGroup[];
      matchedRequiredIndices?: number[];
      partialRequiredIndices?: number[];
      matchedCandidateIndices?: number[];
      effectiveMatchedScore?: number;
    }
  ): VacancyProfileComparisonBucket => {
    const weight = VACANCY_PROFILE_BUCKET_WEIGHTS[key];
    const effectiveCredit =
      extra?.effectiveMatchedScore !== undefined ? extra.effectiveMatchedScore : matchedCount;
    const earnedPct =
      totalCount > 0 ? Math.round((effectiveCredit / totalCount) * weight) : weight;
    const scoreLabel =
      totalCount > 0
        ? `Score: ${matchedCount}${extra?.partialRequiredIndices?.length ? `+${extra.partialRequiredIndices.length}~` : ''}/${totalCount} = ${earnedPct}%`
        : `Score: Auto = ${weight}%`;
    return {
      key,
      title,
      weight,
      requiredItems,
      candidateItems,
      matchedCount,
      totalCount,
      earnedPct,
      scoreLabel,
      ...extra,
    };
  };

  const buckets: VacancyProfileComparisonBucket[] = [
    buildBucket(
      'qualifications',
      'Qualifications',
      reqQuals,
      candQualLabels,
      qualMatched,
      qualTotal,
      {
        isInferredQualification: statedQualifications.length === 0 && Boolean(effectiveInferredQualification),
        inferredFinePrint: effectiveInferredQualification?.finePrint?.replace(/^spana\s+/i, ''),
        requiredGroups,
        matchedRequiredIndices: Array.from(matchedQualReqIndices),
        partialRequiredIndices: Array.from(partialQualReqIndices),
        matchedCandidateIndices: Array.from(matchedQualCandIndices),
        effectiveMatchedScore: qualMatched + qualPartialCredit,
      }
    ),
    buildBucket('licenses', 'Licenses', reqLicenses, candLicSlice, licMatched, reqLicenses.length, {
      matchedRequiredIndices: Array.from(matchedLicReqIndices),
      matchedCandidateIndices: Array.from(matchedLicCandIndices),
    }),
    buildBucket('registrations', 'Registrations', reqRegs, candRegSlice, regMatched, reqRegs.length, {
      matchedRequiredIndices: Array.from(matchedRegReqIndices),
      matchedCandidateIndices: Array.from(matchedRegCandIndices),
    }),
    buildBucket('experience', 'Experience', reqExps, candExpItems, expMatched, reqExps.length, {
      matchedRequiredIndices: Array.from(matchedExpReqIndices),
      matchedCandidateIndices: Array.from(matchedExpCandIndices),
    }),
    buildBucket('otherAdvantages', 'Other Advantages', reqAdvantages, candAdvSlice, advMatched, reqAdvantages.length, {
      matchedRequiredIndices: Array.from(matchedAdvReqIndices),
      partialRequiredIndices: Array.from(partialAdvReqIndices),
      matchedCandidateIndices: Array.from(matchedAdvCandIndices),
    }),
  ];

  const rawTotalScore = Math.max(
    0,
    Math.min(
      100,
      buckets.reduce((sum, b) => sum + b.earnedPct, 0)
    )
  );
  const isNqfPartialPass = Boolean(
    scoreBreakdown &&
      scoreBreakdown.prerequisitesPassed &&
      scoreBreakdown.formalQualificationsCompliance?.score === 18 &&
      /partial|equivalent/i.test(scoreBreakdown.formalQualificationsCompliance?.reason || '')
  );
  const qualSatisfiedCount = qualMatched + partialQualReqIndices.size;
  const qualGateFailedHere =
    hasResume &&
    qualTotal > 0 &&
    qualSatisfiedCount < qualTotal &&
    !isNqfPartialPass;
  const allHardRequirementsMet =
    hasResume &&
    (qualTotal === 0 || qualSatisfiedCount >= qualTotal || isNqfPartialPass) &&
    (reqLicenses.length === 0 || licMatched >= reqLicenses.length) &&
    (reqRegs.length === 0 || regMatched >= reqRegs.length);
  const prerequisitesPassed =
    (scoreBreakdown ? scoreBreakdown.prerequisitesPassed : true) && !qualGateFailedHere;
  // Hard-wired rule: requirements always outweigh experience title.
  // Never exclude a candidate (score < 50) when they meet all required qualifications, licences, and registrations.
  const totalScore = prerequisitesPassed
    ? allHardRequirementsMet
      ? Math.max(50, rawTotalScore)
      : rawTotalScore
    : 0;

  const bucketScores: Record<VacancyProfileComparisonBucketKey, number> = {
    qualifications: buckets[0].earnedPct,
    licenses: buckets[1].earnedPct,
    registrations: buckets[2].earnedPct,
    experience: buckets[3].earnedPct,
    otherAdvantages: buckets[4].earnedPct,
  };

  const tooltipSummary = buckets
    .map((b) => `${b.title} ${b.earnedPct}/${b.weight}`)
    .join(' · ');

  return {
    buckets,
    rawTotalScore,
    totalScore,
    prerequisitesPassed,
    tooltipSummary,
    bucketScores,
  };
}
