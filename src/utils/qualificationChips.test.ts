import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateStructuredRequirements,
  formatNqfFriendlyLabel,
  parseAdvertisedQualificationSentence,
} from './qualificationChips';
import type { ResumeData } from '../types/resume';

function makeResume(education: ResumeData['education']): ResumeData {
  return {
    personalInfo: {
      fullName: 'Test User',
      title: '',
      email: 'test@example.com',
      phone: '0820000000',
      location: 'Pretoria',
    },
    summary: '',
    experience: [],
    education,
    skills: { technical: [], soft: [], tools: [] },
    languages: [],
    certifications: [],
    projects: [],
  } as ResumeData;
}

const SAMPLE_SENTENCE =
  'Grade 12 / Matric plus a SAQA-recognised NQF 6 qualification (Diploma or Advanced Certificate) in Agriculture / Natural Resource Management / Environmental Science';

test('parseAdvertisedQualificationSentence splits compound sentence into separate structured objects and keeps source_text', () => {
  const parsed = parseAdvertisedQualificationSentence(SAMPLE_SENTENCE);

  assert.equal(parsed.source_text, SAMPLE_SENTENCE);
  assert.equal(parsed.saqa_recognised, true);
  assert.ok(parsed.notes.includes('SAQA-recognised'));

  // SAQA-recognised must NOT appear as a requirement chip
  assert.equal(
    parsed.requirements.some((r) => /saqa/i.test(r.label)),
    false
  );

  const matric = parsed.requirements.find((r) => r.type === 'matric');
  const nqf = parsed.requirements.find((r) => r.type === 'nqf_level');
  const field = parsed.requirements.find((r) => r.type === 'field');

  assert.ok(matric);
  assert.equal(matric.label, 'Grade 12 (Matric)');
  assert.equal(matric.source_text, SAMPLE_SENTENCE);

  assert.ok(nqf);
  assert.equal(nqf.min_nqf, 6);
  assert.equal(nqf.label, 'NQF 6: Advanced Certificate or Diploma');
  assert.equal(nqf.shortLabel, 'NQF 6 (Diploma)');

  assert.ok(field);
  assert.equal(field.field_match, 'any');
  assert.deepEqual(field.fields, [
    'Agriculture',
    'Natural Resource Management',
    'Environmental Science',
  ]);
  assert.equal(
    field.label,
    'Field: Agriculture, Natural Resource Management or Environmental Science'
  );
});

test('formatNqfFriendlyLabel writes NQF 6 (Diploma) instead of bare NQF 6', () => {
  assert.equal(formatNqfFriendlyLabel(6), 'NQF 6 (Diploma)');
  assert.equal(formatNqfFriendlyLabel(7), 'NQF 7 (Degree)');
  assert.equal(
    formatNqfFriendlyLabel(6, ['Diploma', 'Advanced Certificate']),
    'NQF 6: Diploma or Advanced Certificate'
  );
});

test('higher NQF level (NQF 7 Degree) satisfies minimum NQF 6 and field_match any passes on a single matching field', () => {
  const parsed = parseAdvertisedQualificationSentence(SAMPLE_SENTENCE);
  const resume = makeResume([
    {
      id: 'e1',
      level: 'University',
      degree: "Bachelor's Degree",
      field: 'Environmental Science',
      major: 'Environmental Science',
      institution: 'UP',
      graduationDate: '2022',
      enrollmentStatus: 'completed',
    },
  ]);

  const evaluated = evaluateStructuredRequirements(parsed, resume);
  const byType = new Map(evaluated.map((e) => [e.requirement.type, e]));

  assert.equal(byType.get('matric')?.status, 'met');
  assert.equal(byType.get('nqf_level')?.status, 'met');
  assert.equal(byType.get('field')?.status, 'met');
});

test('candidate with Grade 12 only gets Grade 12 met, NQF 6 missing, and field missing', () => {
  const parsed = parseAdvertisedQualificationSentence(SAMPLE_SENTENCE);
  const resume = makeResume([
    {
      id: 'e1',
      level: 'High School',
      degree: 'Grade 12',
      field: '',
      highestLevelObtained: 'Grade 12',
      institution: 'High School',
      graduationDate: '2019',
      enrollmentStatus: 'completed',
    },
  ]);

  const evaluated = evaluateStructuredRequirements(parsed, resume);
  const byType = new Map(evaluated.map((e) => [e.requirement.type, e]));

  assert.equal(byType.get('matric')?.status, 'met');
  assert.equal(byType.get('nqf_level')?.status, 'missing');
  assert.equal(byType.get('field')?.status, 'missing');
});

test('candidate with Diploma in Accounting gets Grade 12 met, NQF 6 met, but field missing', () => {
  const parsed = parseAdvertisedQualificationSentence(SAMPLE_SENTENCE);
  const resume = makeResume([
    {
      id: 'e1',
      level: 'Tertiary',
      degree: 'Diploma',
      field: 'Accounting',
      major: 'Accounting',
      institution: 'DUT',
      graduationDate: '2021',
      enrollmentStatus: 'completed',
    },
  ]);

  const evaluated = evaluateStructuredRequirements(parsed, resume);
  const byType = new Map(evaluated.map((e) => [e.requirement.type, e]));

  assert.equal(byType.get('matric')?.status, 'met');
  assert.equal(byType.get('nqf_level')?.status, 'met');
  assert.equal(byType.get('field')?.status, 'missing');
});

test('unknown resume returns unknown status for all requirement chips', () => {
  const parsed = parseAdvertisedQualificationSentence(SAMPLE_SENTENCE);
  const evaluated = evaluateStructuredRequirements(parsed, null);
  assert.ok(evaluated.every((e) => e.status === 'unknown'));
});

test('empty resume education returns unknown status instead of red missing chips', () => {
  const parsed = parseAdvertisedQualificationSentence(SAMPLE_SENTENCE);
  const emptyResume = makeResume([]);
  const evaluated = evaluateStructuredRequirements(parsed, emptyResume);
  assert.ok(evaluated.every((e) => e.status === 'unknown'));
});

test('strips trailing NQF parenthetical fragments from field chip labels', () => {
  const raw =
    'National Diploma in Human Resource Development / Human Resource Management (NQF Level 6)';
  const parsed = parseAdvertisedQualificationSentence(raw);
  const field = parsed.requirements.find((r) => r.type === 'field');
  assert.ok(field);
  assert.equal(
    field.label,
    'Field: Human Resource Development or Human Resource Management'
  );
  assert.equal(field.label.includes('('), false);
});
