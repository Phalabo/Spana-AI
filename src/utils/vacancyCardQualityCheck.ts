import type {
  ParsedQualificationRequirements,
  VacancySpanaFixSnapshot,
  VacancyStructuredSections,
} from '../types/vacancy';

export const EXPANDED_NOISE_HEADING_RE =
  /^(?:(?:and|or)\s+)?(?:knowledge[\s,&/]+competencies[\s,&/]+(?:and\s+)?skills|knowledge[\s,&/]+skills[\s,&/]+(?:and\s+)?competencies|skills[\s,&/]+knowledge[\s,&/]+(?:and\s+)?competencies|competencies[\s,&/]+(?:and\s+)?skills|skills[\s,&/]+(?:and\s+)?competencies|knowledge[\s,&/]+(?:and\s+)?skills|knowledge[\s,&/]+(?:and\s+)?competencies|core\s+competencies|key\s+competencies|functional\s+competencies|technical\s+competencies|behavio(?:u)?ral\s+competencies|competency\s+profile|person\s+profile|candidate\s+profile|job\s+profile|role\s+profile|personal\s+attributes|attributes|aptitudes(?:\s*(?:&|and)\s*values)?|technical\s+skills|skills\s+required|skills|knowledge|competencies|minimum\s+requirements?|other\s+requirements?|requirements?|prerequisites?|must\s+haves?|duties(?:\s*(?:&|and)\s*responsibilities)?|responsibilities|key\s+performance\s+areas?|note|notes)\s*[:–—.-]*$/i;

export const LEADING_NOISE_HEADING_PREFIX_RE =
  /^(?:(?:and|or)\s+)?(?:(?:knowledge|competencies|skills|abilities|attributes|duties|responsibilities|other\s+requirements|minimum\s+requirements|requirements|prerequisites|key\s+performance\s+areas)(?:\s*(?:,|&|and|or|\/)\s*(?:knowledge|competencies|skills|abilities|attributes|duties|responsibilities|other\s+requirements|minimum\s+requirements|requirements|prerequisites|key\s+performance\s+areas))*\s*)[:–—]+\s*/i;

const DANGLING_PAREN_FRAGMENT_RE =
  /^\s*\([^)]*\)\s*$|^\s*\(\s*(?:with\s+the\s+exception\s+of|except\s+for|people\s+with\s+disabilities)/i;

const MATRIC_MENTION_RE =
  /\b(?:grade\s*12|matric(?:ulation)?|nsc|national\s+senior\s+certificate|senior\s+certificate|ncv\s*(?:level\s*)?4|nated\s*n3)\b/i;

const NEW_REQUIREMENT_STARTER_RE =
  /^(?:deep\s+|sound\s+|good\s+|strong\s+|working\s+|extensive\s+|proven\s+|thorough\s+|basic\s+|advanced\s+)?(?:knowledge|understanding|ability|skill|skills|experience|proficiency|familiarity|awareness|competenc|exposure|fluency|certificat|valid\s+|must\s+|clear\s+|clean\s+|computer\s+|communication|analytical|planning|organis|interpersonal|leadership|management|financial|report)/i;

const NORMALIZED_EXPERIENCE_PREFIX_RE =
  /^(?:(?:minimum|min)(?:\s+of)?\s+|at\s+least\s+)?(?:\d+\s+(?:to\s+\d+\s+)?)?(?:\d+\s+)?years?(?:\s+or\s+more)?(?:\s+of)?(?:\s+(?:relevant|appropriate|practical|related|working|work|verified|post\s*registration))*\s+experience(?:\s+(?:in|within|of|with))?\s+(.+)$/i;

function normalizeForCompare(raw: string): string {
  return String(raw || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractExperienceComparisonTail(norm: string): string | null {
  const m = String(norm || '').match(NORMALIZED_EXPERIENCE_PREFIX_RE);
  return m && m[1] ? m[1].trim() : null;
}

export function isTruncatedPrefixPair(shortNorm: string, longNorm: string): boolean {
  if (!shortNorm || !longNorm) return false;
  if (longNorm.length > shortNorm.length + 2 && longNorm.startsWith(shortNorm)) {
    return true;
  }
  const shortTail = extractExperienceComparisonTail(shortNorm);
  const longTail = extractExperienceComparisonTail(longNorm);
  if (
    shortTail &&
    longTail &&
    shortTail.length >= 2 &&
    longTail.length > shortTail.length + 2 &&
    longTail.startsWith(shortTail)
  ) {
    const nextChar = longTail.charAt(shortTail.length);
    if (/[a-z]/.test(nextChar)) {
      return true;
    }
  }
  return false;
}

export function stripLeadingNoiseHeadingPrefix(raw: string): string {
  let text = String(raw || '').replace(/\s+/g, ' ').trim();
  while (LEADING_NOISE_HEADING_PREFIX_RE.test(text)) {
    const next = text.replace(LEADING_NOISE_HEADING_PREFIX_RE, '').trim();
    if (!next || next === text) break;
    text = next;
  }
  if (text && /^[a-z]/.test(text)) {
    text = text.charAt(0).toUpperCase() + text.slice(1);
  }
  return text;
}

export function stripUnbalancedEdges(raw: string): string {
  let text = String(raw || '')
    .replace(/\s+/g, ' ')
    .trim();
  // Strip trailing orphan opening paren e.g. "Human Resource Management (NQF 6"
  if (/\([^)]*$/.test(text) && !/\([^)]*\)/.test(text)) {
    text = text.replace(/\s*\([^)]*$/, '').trim();
  }
  return text.replace(/^[\s,;•–—-]+|[\s,;•–—-]+$/g, '').trim();
}

export function hasUnbalancedParens(raw: string): boolean {
  let depth = 0;
  for (const ch of String(raw || '')) {
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    if (depth < 0) return true;
  }
  return depth !== 0;
}

export function isNoiseHeadingBullet(raw: string): boolean {
  const clean = String(raw || '').trim();
  if (!clean) return true;
  if (EXPANDED_NOISE_HEADING_RE.test(clean)) return true;
  return false;
}

export function isDanglingFragment(raw: string): boolean {
  const clean = String(raw || '').trim();
  if (!clean) return true;
  if (DANGLING_PAREN_FRAGMENT_RE.test(clean)) return true;
  // Lone short lowercase parenthetical fragment
  if (clean.startsWith('(') && clean.endsWith(')') && clean.length < 70) return true;
  return false;
}

/**
 * Splits a bullet containing comma-separated requirements into distinct bullet points,
 * while preserving parentheses and keeping closely-linked tails like "policies and procedures"
 * attached to the preceding item.
 */
export function splitCommaSeparatedRequirementBullet(raw: string): string[] {
  const clean = stripLeadingNoiseHeadingPrefix(String(raw || '').replace(/\s+/g, ' ').trim());
  if (!clean || !clean.includes(',')) return clean ? [clean] : [];
  if (EXPANDED_NOISE_HEADING_RE.test(clean)) return [];

  // Split on top-level commas only (ignore commas inside parentheses)
  const rawParts: string[] = [];
  let buf = '';
  let depth = 0;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;

    if (ch === ',' && depth === 0) {
      const part = buf.trim();
      if (part) rawParts.push(part);
      buf = '';
    } else {
      buf += ch;
    }
  }
  const tail = buf.trim();
  if (tail) rawParts.push(tail);

  if (rawParts.length <= 1) return [clean];

  // Re-attach short lowercase continuation tails (e.g. "policies and procedures", "acts and regulations", "etc.")
  const merged: string[] = [];
  for (const part of rawParts) {
    const p = part.trim();
    if (!p) continue;
    if (merged.length === 0) {
      merged.push(p);
      continue;
    }
    const wordCount = p.split(/\s+/).length;
    const isShortContinuation =
      wordCount <= 4 &&
      /^(?:policies|procedures|acts|regulations|guidelines|standards|frameworks|systems|processes|tools|reports|etc\.?|and\s+procedures|and\s+regulations|and\s+policies)\b/i.test(
        p
      ) &&
      !NEW_REQUIREMENT_STARTER_RE.test(p);
    const prevEndsWithPrep = /\b(?:of|in|for|with|and|or|to|the|a|an)$/i.test(merged[merged.length - 1]);

    if (isShortContinuation || prevEndsWithPrep) {
      merged[merged.length - 1] = `${merged[merged.length - 1]}, ${p}`;
    } else {
      merged.push(p);
    }
  }

  return merged
    .map((m) => stripLeadingNoiseHeadingPrefix(stripUnbalancedEdges(m)))
    .filter((m) => m.length >= 2 && !isNoiseHeadingBullet(m));
}

/**
 * Drops bullets that are strict truncated prefixes of another, longer bullet in the same list.
 * Example: removes "2-3+ years relevant experience in Hum" when
 * "2-3+ years relevant experience in Human Resource Development / Management" is also present,
 * and removes "5+ years relevant experience in Acq" when
 * "3 -5+ years relevant experience in Acquisition Management / Supply Chain Management" is present.
 */
export function removeTruncatedPrefixDuplicates(items: string[]): string[] {
  if (items.length <= 1) return items;
  const norms = items.map((s) => normalizeForCompare(s));

  return items.filter((_, idx) => {
    const norm = norms[idx];
    if (!norm) return false;

    const isTruncatedPrefixOfAnother = norms.some(
      (otherNorm, otherIdx) => otherIdx !== idx && isTruncatedPrefixPair(norm, otherNorm)
    );
    if (isTruncatedPrefixOfAnother) return false;

    // Also drop exact case-insensitive duplicates (keep first)
    const firstIdx = norms.indexOf(norm);
    return firstIdx === idx;
  });
}

/**
 * Full deterministic cleanup pipeline applied to every card section across all vacancies.
 */
export function cleanSectionBullets(
  items: string[],
  options?: { splitCommas?: boolean; dropDanglingFragments?: boolean }
): string[] {
  const splitCommas = options?.splitCommas ?? true;
  const dropDanglingFragments = options?.dropDanglingFragments ?? true;

  const expanded: string[] = [];
  for (const raw of items) {
    const clean = stripLeadingNoiseHeadingPrefix(stripUnbalancedEdges(String(raw || '')));
    if (!clean) continue;
    if (isNoiseHeadingBullet(clean)) continue;
    if (dropDanglingFragments && isDanglingFragment(clean)) continue;

    if (splitCommas && clean.includes(',')) {
      const parts = splitCommaSeparatedRequirementBullet(clean);
      for (const p of parts) {
        const cleanedPart = stripLeadingNoiseHeadingPrefix(p);
        if (!cleanedPart || isNoiseHeadingBullet(cleanedPart)) continue;
        if (dropDanglingFragments && isDanglingFragment(cleanedPart)) continue;
        expanded.push(cleanedPart);
      }
    } else {
      expanded.push(clean);
    }
  }

  return removeTruncatedPrefixDuplicates(expanded);
}

/**
 * Checks whether Grade 12 / Matric / NSC is mentioned anywhere in the provided advert strings.
 */
export function hasGrade12Mentioned(sources: Array<string | undefined | null>): boolean {
  return sources.some((src) => {
    const clean = String(src || '').trim();
    return Boolean(clean && MATRIC_MENTION_RE.test(clean));
  });
}

/**
 * Guarantees that if Grade 12 / Matric is mentioned anywhere in the vacancy's source fields,
 * it is always included as the first bullet inside parsed qualification requirements.
 */
export function ensureGrade12RequirementIncluded(
  parsed: ParsedQualificationRequirements,
  extraSources: Array<string | undefined | null>
): ParsedQualificationRequirements {
  const alreadyHasMatric = parsed.requirements.some((r) => r.type === 'matric');
  if (alreadyHasMatric) return parsed;
  if (!hasGrade12Mentioned([parsed.source_text, ...extraSources])) return parsed;

  return {
    ...parsed,
    requirements: [
      {
        id: 'matric',
        type: 'matric',
        label: 'Grade 12 (Matric)',
        shortLabel: 'Grade 12 (Matric)',
        min_nqf: 4,
        accepted_levels: ['Grade 12', 'Matric', 'NSC'],
        must_have: true,
        source_text: parsed.source_text || 'Grade 12',
      },
      ...parsed.requirements,
    ],
  };
}

export type VacancyQualityIssueCode =
  | 'missing_grade_12'
  | 'noise_heading'
  | 'truncated_fragment'
  | 'unsplit_comma_list'
  | 'dangling_fragment'
  | 'unbalanced_parens';

export interface VacancyCardQualityIssue {
  code: VacancyQualityIssueCode;
  section: string;
  message: string;
  snippet: string;
}

export interface VacancyCardSectionsSnapshot {
  qualifications: string[];
  licenses: string[];
  registrations: string[];
  experience: string[];
  otherRequirements: string[];
}

/**
 * Audits a vacancy card's bullets for parsing/grammar defects so cards can flag them
 * for AI correction via `/api/vacancies/fix-card`.
 */
export function auditVacancyCardQuality(
  sections: VacancyCardSectionsSnapshot,
  sourceTexts: Array<string | undefined | null>
): VacancyCardQualityIssue[] {
  const issues: VacancyCardQualityIssue[] = [];

  // 1. Grade 12 mentioned in source advert but missing from card qualifications
  if (
    hasGrade12Mentioned(sourceTexts) &&
    !sections.qualifications.some((q) => MATRIC_MENTION_RE.test(q))
  ) {
    issues.push({
      code: 'missing_grade_12',
      section: 'QUALIFICATIONS',
      message: 'Grade 12 / Matric is mentioned in the advert but missing under QUALIFICATIONS.',
      snippet: 'Grade 12 (Matric)',
    });
  }

  const checkBucket = (label: string, items: string[]) => {
    const norms = items.map((s) => normalizeForCompare(s));
    items.forEach((item, idx) => {
      const clean = String(item || '').trim();
      if (!clean) return;

      if (isNoiseHeadingBullet(clean) || LEADING_NOISE_HEADING_PREFIX_RE.test(clean)) {
        issues.push({
          code: 'noise_heading',
          section: label,
          message: `Section heading "${clean}" should be removed.`,
          snippet: clean,
        });
      }

      if (isDanglingFragment(clean)) {
        issues.push({
          code: 'dangling_fragment',
          section: label,
          message: `Standalone fragment "${clean}" appears cut off from its sentence.`,
          snippet: clean,
        });
      }

      if (hasUnbalancedParens(clean)) {
        issues.push({
          code: 'unbalanced_parens',
          section: label,
          message: `Unbalanced parenthesis in "${clean}".`,
          snippet: clean,
        });
      }

      const norm = norms[idx];
      if (norm && norms.some((other, oi) => oi !== idx && isTruncatedPrefixPair(norm, other))) {
        issues.push({
          code: 'truncated_fragment',
          section: label,
          message: `Possible truncated duplicate: "${clean}".`,
          snippet: clean,
        });
      }

      if (clean.includes(',') && label !== 'QUALIFICATIONS') {
        const split = splitCommaSeparatedRequirementBullet(clean);
        if (split.length >= 2) {
          issues.push({
            code: 'unsplit_comma_list',
            section: label,
            message: `Multiple comma-separated items should be split into separate bullets.`,
            snippet: clean.slice(0, 80),
          });
        }
      }
    });
  };

  checkBucket('QUALIFICATIONS', sections.qualifications);
  checkBucket('LICENSES', sections.licenses);
  checkBucket('REGISTRATIONS', sections.registrations);
  checkBucket('EXPERIENCE', sections.experience);
  checkBucket('OTHER REQUIREMENTS', sections.otherRequirements);

  return issues;
}

export function sanitizeSpanaFixSnapshot(
  fix: VacancySpanaFixSnapshot
): VacancySpanaFixSnapshot {
  const toArr = (v: unknown) =>
    Array.isArray(v) ? v.map((x) => String(x || '').trim()).filter(Boolean) : [];
  return {
    qualifications: cleanSectionBullets(toArr(fix.qualifications), { splitCommas: false }),
    licenses: cleanSectionBullets(toArr(fix.licenses), { splitCommas: false }),
    registrations: cleanSectionBullets(toArr(fix.registrations), { splitCommas: true }),
    experience: cleanSectionBullets(toArr(fix.experience), { splitCommas: false }),
    otherRequirements: cleanSectionBullets(toArr(fix.otherRequirements), { splitCommas: true }),
    changes: toArr(fix.changes).slice(0, 12),
    updatedAt: String(fix.updatedAt || new Date().toISOString()),
  };
}

export function applySpanaFixToSections(
  sections: VacancyStructuredSections,
  spanaFix?: VacancySpanaFixSnapshot | null
): VacancyStructuredSections {
  if (!spanaFix) return sections;
  const cleanFix = sanitizeSpanaFixSnapshot(spanaFix);
  const existingQualNorms = new Set(
    [
      ...sections.prerequisites.qualificationLevels
        .filter((t) => t.stated)
        .flatMap((t) => [t.requirementText || '', ...(t.displayBullets || [])]),
      ...(sections.prerequisites.isolatedQualifications || []),
    ]
      .map((s) => normalizeForCompare(s))
      .filter(Boolean)
  );
  const extraFixQuals = cleanFix.qualifications.filter((q) => {
    const n = normalizeForCompare(q);
    if (!n) return false;
    return !Array.from(existingQualNorms).some(
      (en) => en === n || en.includes(n) || n.includes(en)
    );
  });
  const hasStatedTiers = sections.prerequisites.qualificationLevels.some(
    (t) => t.stated && Boolean(t.requirementText)
  );

  return {
    ...sections,
    prerequisites: {
      ...sections.prerequisites,
      isolatedQualifications: hasStatedTiers
        ? Array.from(
            new Set([
              ...(sections.prerequisites.isolatedQualifications || []),
              ...extraFixQuals,
            ])
          )
        : cleanFix.qualifications.length > 0
        ? cleanFix.qualifications
        : sections.prerequisites.isolatedQualifications,
      registrationsAndLicences: [
        ...cleanFix.licenses,
        ...cleanFix.registrations,
      ],
      mandatoryRequirements: [
        ...cleanFix.licenses,
        ...cleanFix.registrations,
        ...cleanFix.experience,
        ...cleanFix.otherRequirements,
      ],
    },
    relevantExperience: {
      ...sections.relevantExperience,
      trackRecord: cleanFix.experience,
      stated: cleanFix.experience.length > 0,
    },
  };
}

