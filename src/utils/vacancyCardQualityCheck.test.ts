import test from 'node:test';
import assert from 'node:assert/strict';
import {
  auditVacancyCardQuality,
  cleanSectionBullets,
  ensureGrade12RequirementIncluded,
  splitCommaSeparatedRequirementBullet,
} from './vacancyCardQualityCheck';
import { parseAdvertisedQualificationSentence } from './qualificationChips';

test('cleanSectionBullets removes truncated experience fragment "in Hum" and keeps full item', () => {
  const raw = [
    '2-3+ years relevant experience in Hum',
    '2-3+ years relevant experience in Human Resource Development / Management',
  ];
  const cleaned = cleanSectionBullets(raw);
  assert.deepEqual(cleaned, [
    '2-3+ years relevant experience in Human Resource Development / Management',
  ]);
});

test('cleanSectionBullets removes "Knowledge, Competencies and Skills" heading, dangling disability fragment, and splits comma list', () => {
  const raw = [
    '(with the exception of people with disabilities)',
    'Knowledge, Competencies and Skills',
    'Deep knowledge of Human Resource Training and Development, Knowledge of Public Service Act, policies and procedures, Knowledge of Public Finance',
  ];
  const cleaned = cleanSectionBullets(raw);
  assert.deepEqual(cleaned, [
    'Deep knowledge of Human Resource Training and Development',
    'Knowledge of Public Service Act, policies and procedures',
    'Knowledge of Public Finance',
  ]);
});

test('splitCommaSeparatedRequirementBullet splits clear comma-separated knowledge items while keeping "policies and procedures" attached', () => {
  const parts = splitCommaSeparatedRequirementBullet(
    'Deep knowledge of Human Resource Training and Development, Knowledge of Public Service Act, policies and procedures, Knowledge of Public Finance'
  );
  assert.equal(parts.length, 3);
  assert.equal(parts[0], 'Deep knowledge of Human Resource Training and Development');
  assert.equal(parts[1], 'Knowledge of Public Service Act, policies and procedures');
  assert.equal(parts[2], 'Knowledge of Public Finance');
});

test('ensureGrade12RequirementIncluded keeps Grade 12 when mentioned in extra sources', () => {
  const parsed = parseAdvertisedQualificationSentence(
    'National Diploma in Human Resource Development / Human Resource Management (NQF Level 6)'
  );
  assert.equal(
    parsed.requirements.some((r) => r.type === 'matric'),
    false
  );

  const enriched = ensureGrade12RequirementIncluded(parsed, ['Grade 12']);
  assert.equal(enriched.requirements[0].type, 'matric');
  assert.equal(enriched.requirements[0].label, 'Grade 12 (Matric)');
  assert.ok(enriched.requirements.length >= 3);
});

test('auditVacancyCardQuality flags missing Grade 12, noise heading, truncated fragment, dangling fragment, and unsplit comma list', () => {
  const issues = auditVacancyCardQuality(
    {
      qualifications: ['NQF 6 (Diploma)'],
      licenses: [],
      registrations: [],
      experience: [
        '2-3+ years relevant experience in Hum',
        '2-3+ years relevant experience in Human Resource Development / Management',
      ],
      otherRequirements: [
        '(with the exception of people with disabilities)',
        'Knowledge, Competencies and Skills',
        'Deep knowledge of Human Resource Training and Development, Knowledge of Public Service Act, policies and procedures, Knowledge of Public Finance',
      ],
    },
    ['Grade 12 plus NQF 6 Diploma']
  );

  const codes = new Set(issues.map((i) => i.code));
  assert.ok(codes.has('missing_grade_12'));
  assert.ok(codes.has('truncated_fragment'));
  assert.ok(codes.has('dangling_fragment'));
  assert.ok(codes.has('noise_heading'));
  assert.ok(codes.has('unsplit_comma_list'));
});

test('cleanSectionBullets removes truncated experience fragment across differing year prefixes ("5+ years ... Acq" vs "3 -5+ years ... Acquisition Management")', () => {
  const raw = [
    '5+ years relevant experience in Acq',
    '3 -5+ years relevant experience in Acquisition Management / Supply Chain Management',
  ];
  const cleaned = cleanSectionBullets(raw, { splitCommas: false });
  assert.deepEqual(cleaned, [
    '3 -5+ years relevant experience in Acquisition Management / Supply Chain Management',
  ]);
});

test('cleanSectionBullets strips leading "and Skills:" prefix and preserves requirement text', () => {
  const raw = [
    'and Skills: Knowledge of clerical duties',
    'Skills: Computer literacy, communication skills',
  ];
  const cleaned = cleanSectionBullets(raw);
  assert.deepEqual(cleaned, [
    'Knowledge of clerical duties',
    'Computer literacy',
    'Communication skills',
  ]);
});

test('auditVacancyCardQuality flags "5+ years ... Acq" and "and Skills: Knowledge of clerical duties"', () => {
  const issues = auditVacancyCardQuality(
    {
      qualifications: ['Grade 12 (Matric)'],
      licenses: [],
      registrations: [],
      experience: [
        '5+ years relevant experience in Acq',
        '3 -5+ years relevant experience in Acquisition Management / Supply Chain Management',
      ],
      otherRequirements: ['and Skills: Knowledge of clerical duties'],
    },
    ['Grade 12']
  );

  const codes = new Set(issues.map((i) => i.code));
  assert.ok(codes.has('truncated_fragment'));
  assert.ok(codes.has('noise_heading'));
});

