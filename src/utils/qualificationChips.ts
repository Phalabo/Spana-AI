import type { EducationItem, ResumeData } from '../types/resume';
import type {
  EvaluatedQualificationRequirement,
  EvaluatedRequirementStatus,
  ParsedQualificationRequirements,
  StructuredQualificationRequirement,
} from '../types/vacancy';

const NQF_FRIENDLY_NAME: Record<number, string> = {
  1: 'ABET 1–4',
  2: 'Grade 10',
  3: 'Grade 11',
  4: 'Matric',
  5: 'Higher Certificate',
  6: 'Diploma',
  7: 'Degree',
  8: 'Honours / PG Dip',
  9: "Master's",
  10: 'Doctorate',
};

const PLACEHOLDER_QUAL_RE =
  /^(?:unclear|none|not\s+specified|not\s+stated|not\s+explicitly\s+stated|not\s+applicable|not\s+required|n\/a|see\s+posting|see\s+official|tbc|tbd|-+|\.+)$/i;

const SAQA_RE = /\bsaqa[\s-]*(?:recogni[sz]ed|accredited|registered|verified|approved)\b|\baccredited\s+by\s+saqa\b/i;

const MATRIC_RE =
  /\b(?:grade\s*12|matric(?:ulation)?|nsc|national\s+senior\s+certificate|(?:amended\s+)?senior\s+certificate|ncv\s*(?:level\s*)?4|nated\s*n3)\b/i;

const LEVEL_PATTERNS: Array<{ label: string; nqf: number; re: RegExp }> = [
  { label: 'Doctorate', nqf: 10, re: /\b(?:phd|doctorate|doctoral|dphil|dtech)\b/i },
  { label: "Master's Degree", nqf: 9, re: /\b(?:master'?s?(?:\s+degree)?|mba|msc|mcom|mtech|mmed|llm|mpa|med|madmin)\b/i },
  { label: 'Postgraduate Diploma', nqf: 8, re: /\b(?:postgraduate\s+diploma|pg\s*dip|pgdip)\b/i },
  { label: 'Honours Degree', nqf: 8, re: /\b(?:honours(?:\s+degree)?|hons|b\.?\s*eng|mbchb|bpharm|bds|bchd|llb|b\.?\s*sw|bvsc|b\.?\s*physio|b\.?\s*optom|b\.?\s*occ\s*ther|dietetics)\b/i },
  { label: 'Postgraduate Certificate (PGCE)', nqf: 7, re: /\b(?:pgce|postgraduate\s+certificate\s+in\s+education)\b/i },
  { label: 'Advanced Diploma', nqf: 7, re: /\b(?:advanced\s+diploma|adv\.?\s*dip)\b/i },
  { label: 'Degree', nqf: 7, re: /\b(?:bachelor'?s?(?:\s+degree)?|b\.?\s*sc|b\.?\s*com|b\.?\s*a\b|b\.?\s*tech|b\.?\s*admin|university\s+degree|\bdegree\b)\b/i },
  { label: 'Advanced Certificate', nqf: 6, re: /\b(?:advanced\s+certificate|adv\.?\s*cert)\b/i },
  { label: 'Diploma', nqf: 6, re: /\b(?:national\s+n?-?diploma|ndip|3-year\s+diploma|\bdiploma\b|\bn6\b)\b/i },
  { label: 'Higher Certificate', nqf: 5, re: /\b(?:higher\s+certificate|national\s+certificate(?!\s*\(?\s*vocational)|n4|n5)\b/i },
];

const FIELD_STOP_WORDS = new Set([
  'the',
  'and',
  'or',
  'for',
  'with',
  'from',
  'in',
  'of',
  'to',
  'a',
  'an',
  'as',
  'at',
  'by',
  'related',
  'relevant',
  'equivalent',
  'appropriate',
  'recognised',
  'recognized',
  'accredited',
  'saqa',
  'field',
  'fields',
  'discipline',
  'disciplines',
  'area',
  'areas',
  'qualification',
  'qualifications',
  'degree',
  'diploma',
  'certificate',
  'nqf',
  'level',
  'any',
  'study',
  'studies',
  'such',
  'plus',
  'valid',
]);

export function formatNqfFriendlyLabel(nqf: number, acceptedLevels?: string[]): string {
  const cleanLevels = Array.from(
    new Set((acceptedLevels || []).map((l) => l.trim()).filter(Boolean))
  );
  if (cleanLevels.length === 1) {
    return `NQF ${nqf} (${cleanLevels[0]})`;
  }
  if (cleanLevels.length === 2) {
    return `NQF ${nqf}: ${cleanLevels[0]} or ${cleanLevels[1]}`;
  }
  if (cleanLevels.length > 2) {
    const head = cleanLevels.slice(0, -1).join(', ');
    return `NQF ${nqf}: ${head} or ${cleanLevels[cleanLevels.length - 1]}`;
  }
  const fallback = NQF_FRIENDLY_NAME[nqf];
  return fallback ? `NQF ${nqf} (${fallback})` : `NQF ${nqf}`;
}

export function formatFieldListHuman(fields: string[], matchMode: 'any' | 'all' = 'any'): string {
  const cleaned = fields.map((f) => f.trim()).filter(Boolean);
  if (cleaned.length === 0) return '';
  if (cleaned.length === 1) return cleaned[0];
  const conj = matchMode === 'all' ? 'and' : 'or';
  if (cleaned.length === 2) return `${cleaned[0]} ${conj} ${cleaned[1]}`;
  return `${cleaned.slice(0, -1).join(', ')} ${conj} ${cleaned[cleaned.length - 1]}`;
}

function cleanFieldToken(raw: string): string {
  return String(raw || '')
    .replace(/\(\s*(?:nqf|ndip|n4|n5|n6|diploma|degree|certificate)[^)]*\)?/gi, '')
    .replace(/\b(?:nqf\s*(?:level|lvl)?\s*[:\-]?\s*(?:10|[1-9]))\b/gi, '')
    .replace(/^[\s\-–—:,;•()]+|[\s\-–—:,;•()]+$/g, '')
    .replace(/\b(?:or\s+)?(?:any\s+)?(?:other\s+)?(?:closely\s+)?(?:related|relevant|equivalent)\s+(?:field|discipline|area|qualification)s?(?:\s+of\s+study)?\b/gi, '')
    .replace(/\b(?:with\s+(?:a\s+)?valid|must\s+(?:be|have)|registration\s+with|driver'?s?\s*licen[cs]e|plus\s+\d+)\b[\s\S]*$/i, '')
    .replace(/\b(?:experience|minimum\s+\d+\s+years?)\b[\s\S]*$/i, '')
    .replace(/\s*\([^)]*$/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s\-–—:,;•/()]+|[\s\-–—:,;•/()]+$/g, '')
    .trim();
}

function splitFieldsText(rawFields: string): { fields: string[]; match: 'any' | 'all' } {
  const cleaned = String(rawFields || '')
    .replace(/\b(?:with|plus|and\s+(?:must|valid|current|registered))\b[\s\S]*$/i, '')
    .replace(/\(\s*nqf\s*(?:level|lvl)?\s*[:\-]?\s*(?:10|[1-9])[^)]*\)/gi, '')
    .replace(/\.\s[\s\S]*$/, '')
    .trim();
  if (!cleaned) return { fields: [], match: 'any' };

  const hasSlashOr = /\/|\bor\b/i.test(cleaned);
  const parts = cleaned
    .split(/\s*(?:\/|,|;|\bor\b|\band\b)\s*/i)
    .map(cleanFieldToken)
    .filter((p) => p.length >= 2 && !/^(?:equivalent|related|relevant|similar|other|etc)$/i.test(p));

  const unique: string[] = [];
  const seen = new Set<string>();
  for (const p of parts) {
    const k = p.toLowerCase();
    if (!seen.has(k)) {
      seen.add(k);
      unique.push(p);
    }
  }
  return {
    fields: unique,
    match: hasSlashOr || unique.length > 1 ? 'any' : 'all',
  };
}

function extractExplicitNqfLevel(text: string): number | undefined {
  const m = String(text || '').match(/\bnqf\s*(?:level|lvl)?\s*[:\-]?\s*(10|[1-9])\b/i);
  if (!m) return undefined;
  const n = Number(m[1]);
  return Number.isFinite(n) && n >= 1 && n <= 10 ? n : undefined;
}

function extractAcceptedLevels(text: string): string[] {
  const low = String(text || '');
  const found: string[] = [];
  const add = (label: string) => {
    if (!found.some((f) => f.toLowerCase() === label.toLowerCase())) {
      found.push(label);
    }
  };

  for (const pat of LEVEL_PATTERNS) {
    if (!pat.re.test(low)) continue;
    // Avoid double-counting "Diploma" when only "Advanced Diploma" or "Postgraduate Diploma" appears
    if (pat.label === 'Diploma') {
      const stripped = low
        .replace(/\b(?:postgraduate|advanced)\s+diploma\b/gi, '')
        .replace(/\bpg\s*dip\b/gi, '');
      if (!pat.re.test(stripped)) continue;
    }
    // Avoid double-counting "Degree" when only "Honours Degree" or "Master's Degree" appears
    if (pat.label === 'Degree') {
      const stripped = low.replace(/\b(?:honours|master'?s?|doctoral)\s+degree\b/gi, '');
      if (!/\b(?:bachelor'?s?(?:\s+degree)?|b\.?\s*sc|b\.?\s*com|b\.?\s*a\b|b\.?\s*tech|b\.?\s*admin|university\s+degree|\bdegree\b)\b/i.test(stripped)) {
        continue;
      }
    }
    add(pat.label);
  }
  return found;
}

function gradeNumberToNqf(grade: number): number {
  if (grade >= 12) return 4;
  if (grade === 11) return 3;
  if (grade === 10) return 2;
  if (grade >= 1 && grade <= 9) return 1;
  return 0;
}

/**
 * Detects school grade alternatives such as "Grade 9/10", "Grade 9 / 10",
 * "Grade 9 or 10", "Grade 9 or Grade 10", or "Grade 9-10".
 * Returns the lowest grade as the minimum requirement so either grade or any higher grade matches.
 */
export function extractSchoolGradeRangeInfo(
  text: string
): { minGrade: number; maxGrade: number; minNqf: number; label: string } | null {
  const low = String(text || '').toLowerCase();
  const m = low.match(
    /\bgrade\s*(1[0-2]|[1-9])\s*(?:\/|\bor\b|[-–—])\s*(?:grade\s*)?(1[0-2]|[1-9])\b/i
  );
  if (!m) return null;
  const g1 = Number(m[1]);
  const g2 = Number(m[2]);
  if (!Number.isFinite(g1) || !Number.isFinite(g2)) return null;
  const minGrade = Math.min(g1, g2);
  const maxGrade = Math.max(g1, g2);
  return {
    minGrade,
    maxGrade,
    minNqf: gradeNumberToNqf(minGrade),
    label:
      minGrade === maxGrade
        ? minGrade === 12
          ? 'Grade 12 (Matric)'
          : `Grade ${minGrade}`
        : `Grade ${minGrade} or Grade ${maxGrade}`,
  };
}

export function inferNqfLevelFromText(text: string): number {
  const explicit = extractExplicitNqfLevel(text);
  if (explicit) return explicit;
  const low = String(text || '').toLowerCase();
  for (const pat of LEVEL_PATTERNS) {
    if (!pat.re.test(low)) continue;
    if (pat.label === 'Diploma') {
      const stripped = low.replace(/\b(?:postgraduate|advanced)\s+diploma\b/gi, '');
      if (!pat.re.test(stripped)) continue;
    }
    return pat.nqf;
  }
  const gradeRange = extractSchoolGradeRangeInfo(low);
  if (gradeRange) return gradeRange.minNqf;
  if (MATRIC_RE.test(low)) return 4;
  if (/\b(?:ncv\s*(?:level\s*)?4|\bn3\b|red\s*seal|trade\s*test)\b/.test(low)) return 4;
  if (/\b(?:grade\s*11|ncv\s*(?:level\s*)?3|\bn2\b)\b/.test(low)) return 3;
  if (/\b(?:grade\s*10|ncv\s*(?:level\s*)?2|\bn1\b)\b/.test(low)) return 2;
  if (/\b(?:grade\s*[1-9]|abet(?:\s*(?:level\s*)?[1-4])?|get\s*certificate|general\s+education\s+and\s+training)\b/.test(low)) return 1;
  return 0;
}

/**
 * Splits a single advertised qualification sentence into separate structured requirement objects.
 * Preserves `source_text` verbatim for the "Prerequisites (as advertised)" section.
 * Records `saqa_recognised` as a small note flag instead of a requirement chip.
 */
export function parseAdvertisedQualificationSentence(rawSentence: string): ParsedQualificationRequirements {
  const source_text = String(rawSentence || '').trim();
  if (!source_text || PLACEHOLDER_QUAL_RE.test(source_text)) {
    return {
      source_text: '',
      requirements: [],
      saqa_recognised: false,
      notes: [],
    };
  }

  const saqa_recognised = SAQA_RE.test(source_text);
  const notes = saqa_recognised ? ['SAQA-recognised'] : [];
  const requirements: StructuredQualificationRequirement[] = [];

  // 1. School grade range (e.g. "Grade 9/10" -> "Grade 9 or Grade 10") or Matric / Grade 12 check
  const gradeRange = extractSchoolGradeRangeInfo(source_text);
  const hasMatric = MATRIC_RE.test(source_text);
  if (gradeRange && gradeRange.minGrade < 12) {
    const accepted: string[] = [];
    for (let g = gradeRange.minGrade; g <= gradeRange.maxGrade; g++) {
      accepted.push(`Grade ${g}`);
    }
    requirements.push({
      id: `school_grade_${gradeRange.minGrade}_${gradeRange.maxGrade}`,
      type: 'matric',
      label: gradeRange.label,
      shortLabel: gradeRange.label,
      min_nqf: gradeRange.minNqf,
      accepted_levels: accepted,
      must_have: true,
      source_text,
    });
  } else if (hasMatric) {
    requirements.push({
      id: 'matric',
      type: 'matric',
      label: 'Grade 12 (Matric)',
      shortLabel: 'Grade 12 (Matric)',
      min_nqf: 4,
      accepted_levels: ['Grade 12', 'Matric', 'NSC'],
      must_have: true,
      source_text,
    });
  }

  // Strip the Matric prefix before scanning tertiary NQF/level/field details so it doesn't confuse field parsing
  const tertiaryPart = source_text
    .replace(
      /\b(?:grade\s*12(?:\s*(?:\/|or|,)\s*matric(?:ulation)?)?(?:\s*\((?:matric|nsc)[^)]*\))?|matric(?:ulation)?|nsc|national\s+senior\s+certificate|senior\s+certificate|ncv\s*(?:level\s*)?4|nated\s*n3)\b(?:\s*(?:certificate|with\s+[^,;]+))?(?:\s*(?:plus|\+|and|,|;|\bwith\b))?/i,
      ' '
    )
    .replace(SAQA_RE, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  // 2. NQF / Tertiary qualification level
  const explicitNqf = extractExplicitNqfLevel(tertiaryPart);
  const acceptedLevels = extractAcceptedLevels(tertiaryPart);
  let minNqf = explicitNqf;
  if (!minNqf && acceptedLevels.length > 0) {
    const matchingLevels = LEVEL_PATTERNS.filter((p) =>
      acceptedLevels.some((al) => al.toLowerCase() === p.label.toLowerCase())
    );
    if (matchingLevels.length > 0) {
      minNqf = Math.min(...matchingLevels.map((p) => p.nqf));
    }
  }

  if (minNqf && minNqf >= 5) {
    const friendlyLabel = formatNqfFriendlyLabel(minNqf, acceptedLevels);
    const shortFriendly = formatNqfFriendlyLabel(
      minNqf,
      acceptedLevels.length === 1 ? acceptedLevels : undefined
    );
    requirements.push({
      id: `nqf_${minNqf}`,
      type: 'nqf_level',
      label: friendlyLabel,
      shortLabel: shortFriendly,
      min_nqf: minNqf,
      ...(acceptedLevels.length > 0 ? { accepted_levels: acceptedLevels } : {}),
      must_have: true,
      source_text,
    });
  } else if (acceptedLevels.length > 0) {
    const inferred = Math.min(
      ...LEVEL_PATTERNS.filter((p) =>
        acceptedLevels.some((al) => al.toLowerCase() === p.label.toLowerCase())
      ).map((p) => p.nqf)
    );
    const nqfVal = Number.isFinite(inferred) ? inferred : 6;
    requirements.push({
      id: `nqf_${nqfVal}`,
      type: 'nqf_level',
      label: formatNqfFriendlyLabel(nqfVal, acceptedLevels),
      shortLabel: formatNqfFriendlyLabel(nqfVal),
      min_nqf: nqfVal,
      accepted_levels: acceptedLevels,
      must_have: true,
      source_text,
    });
  }

  // 3. Field(s) of study after "in ..."
  const inMatch = tertiaryPart.match(/\bin\s+(?:the\s+field\s+of\s+)?([^.;]+(?:\.[^.;]*)?)/i);
  if (inMatch && inMatch[1]) {
    const candidateFieldRaw = inMatch[1]
      .replace(/^\s*(?:a\s+|an\s+|the\s+|relevant\s+|related\s+)/i, '')
      .trim();
    const { fields, match } = splitFieldsText(candidateFieldRaw);
    if (fields.length > 0) {
      const formatted = formatFieldListHuman(fields, match);
      requirements.push({
        id: 'field',
        type: 'field',
        label: `Field: ${formatted}`,
        shortLabel: `Field: ${formatted}`,
        fields,
        field_match: match,
        must_have: true,
        source_text,
      });
    }
  }

  // Fallback: if nothing structured was extracted but the sentence is non-empty, keep a single short chip
  if (requirements.length === 0) {
    const trimmed = source_text.replace(SAQA_RE, '').replace(/\s{2,}/g, ' ').trim();
    if (trimmed && !PLACEHOLDER_QUAL_RE.test(trimmed)) {
      requirements.push({
        id: 'qual_0',
        type: 'qualification',
        label: trimmed,
        shortLabel: trimmed.length > 64 ? `${trimmed.slice(0, 61)}…` : trimmed,
        must_have: true,
        source_text,
      });
    }
  }

  return {
    source_text,
    requirements,
    saqa_recognised,
    notes,
  };
}

function buildEducationCorpus(edu: EducationItem): string {
  return [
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
}

function formatEduShort(edu: EducationItem): string {
  const deg = String(edu.degree || edu.course || edu.qualificationLevel || edu.highestLevelObtained || edu.level || '').trim();
  const field = String(edu.major || edu.field || edu.stream || '').trim();
  if (deg && field && !deg.toLowerCase().includes(field.toLowerCase())) {
    return `${deg} in ${field}`;
  }
  return deg || field || edu.institution || 'Education';
}

function tokenizeFieldText(raw: string): string[] {
  return String(raw || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !FIELD_STOP_WORDS.has(t));
}

function doesFieldMatchCandidateCorpus(fieldName: string, corpus: string): boolean {
  const lowField = fieldName.toLowerCase().trim();
  const lowCorpus = corpus.toLowerCase();
  if (!lowField || !lowCorpus) return false;
  if (lowCorpus.includes(lowField)) return true;

  const fieldTokens = tokenizeFieldText(lowField);
  if (fieldTokens.length === 0) return false;
  const corpusTokens = new Set(tokenizeFieldText(lowCorpus));

  let hits = 0;
  for (const tok of fieldTokens) {
    const stem = tok.length >= 5 ? tok.slice(0, tok.length - 2) : tok.length >= 4 ? tok.slice(0, 4) : tok;
    const matched =
      corpusTokens.has(tok) ||
      (stem.length >= 4 && lowCorpus.includes(stem));
    if (matched) hits++;
  }
  const threshold = fieldTokens.length === 1 ? 1 : Math.max(1, Math.ceil(fieldTokens.length * 0.6));
  return hits >= threshold;
}

/**
 * Evaluates each structured requirement object individually against the candidate's CV.
 * - `min_nqf` is treated as a minimum (so NQF 7 Degree satisfies NQF 6 Diploma).
 * - `field_match: "any"` means matching any single listed field satisfies the requirement.
 */
export function evaluateStructuredRequirements(
  parsed: ParsedQualificationRequirements,
  resume?: ResumeData | null
): EvaluatedQualificationRequirement[] {
  if (!resume) {
    return parsed.requirements.map((requirement) => ({
      requirement,
      status: 'unknown',
    }));
  }

  const completedEdus = (resume.education || []).filter((e) => e.enrollmentStatus !== 'enrolled');
  const eduRecords = completedEdus.map((edu) => {
    const corpus = buildEducationCorpus(edu);
    return {
      edu,
      corpus,
      label: formatEduShort(edu),
      nqf: inferNqfLevelFromText(corpus),
    };
  });

  // Also check aiDeducedProfile if no education entries are filled in yet
  if (eduRecords.length === 0 && resume.aiDeducedProfile?.qualificationLevel) {
    const deduced = resume.aiDeducedProfile.specialization
      ? `${resume.aiDeducedProfile.qualificationLevel} in ${resume.aiDeducedProfile.specialization}`
      : resume.aiDeducedProfile.qualificationLevel;
    eduRecords.push({
      edu: {} as EducationItem,
      corpus: deduced,
      label: deduced,
      nqf: inferNqfLevelFromText(deduced),
    });
  }

  if (eduRecords.length === 0) {
    return parsed.requirements.map((requirement) => ({
      requirement,
      status: 'missing' as EvaluatedRequirementStatus,
    }));
  }

  const maxNqf = eduRecords.reduce((max, r) => Math.max(max, r.nqf), 0);
  const allEduCorpus = eduRecords.map((r) => r.corpus).join(' | ');

  return parsed.requirements.map((requirement) => {
    if (requirement.type === 'matric') {
      const minRequired = requirement.min_nqf || 4;
      const hit = eduRecords.find(
        (r) => r.nqf >= minRequired || (minRequired >= 4 && MATRIC_RE.test(r.corpus))
      );
      return {
        requirement,
        status: (hit ? 'met' : 'missing') as EvaluatedRequirementStatus,
        ...(hit ? { matchedEvidence: hit.label } : {}),
      };
    }

    if (requirement.type === 'nqf_level') {
      const minRequired = requirement.min_nqf || 0;
      const hit = eduRecords.find((r) => r.nqf >= minRequired);
      return {
        requirement,
        status: (hit || maxNqf >= minRequired ? 'met' : 'missing') as EvaluatedRequirementStatus,
        ...(hit ? { matchedEvidence: `${hit.label}${hit.nqf ? ` (NQF ${hit.nqf})` : ''}` } : {}),
      };
    }

    if (requirement.type === 'field' && requirement.fields && requirement.fields.length > 0) {
      const matchedFields = requirement.fields.filter((f) =>
        doesFieldMatchCandidateCorpus(f, allEduCorpus)
      );
      const matchMode = requirement.field_match || 'any';
      if (matchMode === 'all') {
        const status: EvaluatedRequirementStatus =
          matchedFields.length === requirement.fields.length
            ? 'met'
            : matchedFields.length > 0
            ? 'partial'
            : 'missing';
        return {
          requirement,
          status,
          ...(matchedFields.length > 0
            ? { matchedEvidence: matchedFields.join(', ') }
            : {}),
        };
      }
      if (matchedFields.length > 0) {
        return {
          requirement,
          status: 'met' as EvaluatedRequirementStatus,
          matchedEvidence: matchedFields[0],
        };
      }
      // Relevant or alternative qualification check (show orange/partial instead of red/missing)
      const relatedGroups: RegExp[] = [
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
      const reqFieldsJoined = requirement.fields.join(' ');
      const altHit = eduRecords.find((r) => {
        if (r.nqf > 0 && r.nqf < 5) return false;
        const sharesGroup = relatedGroups.some(
          (re) => re.test(reqFieldsJoined) && re.test(r.corpus)
        );
        if (sharesGroup) return true;
        // Partial word stem overlap across candidate corpus
        const reqToks = tokenizeFieldText(reqFieldsJoined);
        const corpLow = r.corpus.toLowerCase();
        return reqToks.some((t) => t.length >= 5 && corpLow.includes(t.slice(0, 5)));
      });
      if (altHit) {
        return {
          requirement,
          status: 'partial' as EvaluatedRequirementStatus,
          matchedEvidence: `Related/alternative: ${altHit.label}`,
        };
      }
      return {
        requirement,
        status: 'missing' as EvaluatedRequirementStatus,
      };
    }

    // Generic qualification fallback
    const reqNqf = requirement.min_nqf || inferNqfLevelFromText(requirement.label);
    const nqfOk = reqNqf === 0 || maxNqf >= reqNqf;
    const textOk = doesFieldMatchCandidateCorpus(requirement.label, allEduCorpus);
    return {
      requirement,
      status: (nqfOk && textOk ? 'met' : 'missing') as EvaluatedRequirementStatus,
    };
  });
}

/**
 * Picks the best full original advertised qualification sentence from a vacancy-like object.
 */
export function getVacancySourceQualificationText(vacancy: {
  parsedQualificationRequirements?: ParsedQualificationRequirements;
  minimumQualification?: string;
  educationRequired?: string;
  structuredSections?: { prerequisites?: { summary?: string } };
}): string {
  const candidates = [
    vacancy.parsedQualificationRequirements?.source_text,
    vacancy.minimumQualification,
    vacancy.educationRequired,
    vacancy.structuredSections?.prerequisites?.summary,
  ];
  for (const c of candidates) {
    const clean = String(c || '').trim();
    if (clean && !PLACEHOLDER_QUAL_RE.test(clean)) {
      return clean;
    }
  }
  return '';
}
