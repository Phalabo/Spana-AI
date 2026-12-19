import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateVacancyProfileComparison } from './vacancyProfileComparison';
import { inferQualificationDeterministic } from './qualificationInference';
import { filterRedundantGenericQualificationBullets } from './vacancyProfileBuckets';
import { isVacancyClosingSoon } from './closingDateUrgency';
import type { ResumeData } from '../types/resume';
import type { VacancyStructuredSections } from '../types/vacancy';

function makeEmptySections(overrides?: Partial<VacancyStructuredSections>): VacancyStructuredSections {
  return {
    prerequisites: {
      qualificationLevels: [],
      mandatoryRequirements: [],
      registrationsAndLicences: [],
      formalComplianceItems: [],
      summary: '',
      stated: false,
      ...(overrides?.prerequisites || {}),
    },
    roleSpecificCompetencies: {
      items: [],
      stated: false,
      ...(overrides?.roleSpecificCompetencies || {}),
    },
    relevantExperience: {
      summary: '',
      minYears: null,
      roles: [],
      trackRecord: [],
      stated: false,
      ...(overrides?.relevantExperience || {}),
    },
    cultureAddAndValues: {
      items: [],
      stated: false,
      ...(overrides?.cultureAddAndValues || {}),
    },
    advantageousItems: overrides?.advantageousItems || [],
  };
}

function makeResume(overrides: Partial<ResumeData>): ResumeData {
  return {
    personalInfo: {
      fullName: 'Test Candidate',
      title: '',
      email: 'test@example.com',
      phone: '0820000000',
      location: 'Johannesburg',
      ...overrides.personalInfo,
    },
    summary: overrides.summary || '',
    experience: overrides.experience || [],
    education: overrides.education || [],
    skills: {
      technical: [],
      soft: [],
      tools: [],
      ...overrides.skills,
    },
    languages: overrides.languages || [],
    certifications: overrides.certifications || [],
    projects: overrides.projects || [],
  } as ResumeData;
}

test('unstated experience, licenses, registrations, and other advantages auto-award full weight', () => {
  const resume = makeResume({
    education: [
      {
        id: 'e1',
        level: 'High School',
        degree: 'Grade 12',
        field: '',
        highestLevelObtained: 'Grade 12',
        institution: 'Test High',
        graduationDate: '2018',
        enrollmentStatus: 'completed',
      },
    ],
  });
  const sections = makeEmptySections({
    prerequisites: {
      qualificationLevels: [
        {
          key: 'high_school',
          label: 'High School / Equivalent',
          order: 1,
          stated: true,
          requirementText: 'Grade 12',
        },
      ],
      mandatoryRequirements: [],
      registrationsAndLicences: [],
      formalComplianceItems: [],
      summary: 'Grade 12',
      stated: true,
    },
  });

  const result = evaluateVacancyProfileComparison({
    sections,
    candidateResume: resume,
  });

  const expBucket = result.buckets.find((b) => b.key === 'experience')!;
  const licBucket = result.buckets.find((b) => b.key === 'licenses')!;
  const regBucket = result.buckets.find((b) => b.key === 'registrations')!;
  const advBucket = result.buckets.find((b) => b.key === 'otherAdvantages')!;

  assert.equal(expBucket.earnedPct, expBucket.weight);
  assert.equal(licBucket.earnedPct, licBucket.weight);
  assert.equal(regBucket.earnedPct, regBucket.weight);
  assert.equal(advBucket.earnedPct, advBucket.weight);
  assert.equal(result.totalScore, 100);
});

test('12 years as Driver does NOT satisfy 5 years relevant experience as a doctor, and label shows job title', () => {
  const driverResume = makeResume({
    experience: [
      {
        id: 'x1',
        role: 'Driver',
        company: 'Fast Freight',
        startDate: 'Jan 2014',
        endDate: 'Dec 2026',
        isCurrent: false,
        highlights: ['Drove delivery trucks safely across Gauteng'],
      },
    ],
  });
  const sections = makeEmptySections({
    relevantExperience: {
      summary: '5 years relevant experience as a doctor',
      minYears: 5,
      roles: ['Doctor'],
      trackRecord: ['5 years relevant experience as a doctor'],
      stated: true,
    },
  });

  const result = evaluateVacancyProfileComparison({
    sections,
    candidateResume: driverResume,
  });
  const expBucket = result.buckets.find((b) => b.key === 'experience')!;

  assert.equal(expBucket.matchedCount, 0);
  assert.equal(expBucket.earnedPct, 0);
  assert.match(expBucket.candidateItems[0], /as Driver/i);
  assert.doesNotMatch(expBucket.candidateItems[0], /total experience/i);
  assert.deepEqual(expBucket.matchedRequiredIndices, []);
});

test('5 years worked as a Doctor matches "relevant experience as a doctor for five years"', () => {
  const doctorResume = makeResume({
    experience: [
      {
        id: 'x1',
        role: 'Doctor',
        company: 'Steve Biko Hospital',
        startDate: 'Jan 2021',
        endDate: 'Dec 2026',
        isCurrent: false,
        highlights: ['Worked as a doctor managing patient care'],
      },
    ],
  });
  const sections = makeEmptySections({
    relevantExperience: {
      summary: 'Relevant experience as a doctor for five years',
      minYears: 5,
      roles: ['Doctor'],
      trackRecord: ['Relevant experience as a doctor for five years'],
      stated: true,
    },
  });

  const result = evaluateVacancyProfileComparison({
    sections,
    candidateResume: doctorResume,
  });
  const expBucket = result.buckets.find((b) => b.key === 'experience')!;

  assert.equal(expBucket.matchedCount, 1);
  assert.equal(expBucket.earnedPct, expBucket.weight);
  assert.deepEqual(expBucket.matchedRequiredIndices, [0]);
  assert.deepEqual(expBucket.matchedCandidateIndices, [0]);
});

test('inferred qualifications for Mining return separate bullets with specific field', () => {
  const inferred = inferQualificationDeterministic({
    jobTitle: 'Mining Production Supervisor',
  });
  assert.ok(inferred.inferredBullets.length >= 2);
  assert.match(inferred.inferredBullets[0], /Grade 12/i);
  assert.match(inferred.inferredBullets[1], /NQF Level 6 Diploma in Mining/i);
});

test('NQF Level 6 in Mining matches candidate with Diploma in Mining automatically', () => {
  const minerResume = makeResume({
    education: [
      {
        id: 'e1',
        level: 'Tertiary',
        degree: 'Diploma',
        field: 'Mining',
        major: 'Mining',
        institution: 'UJ',
        graduationDate: '2020',
        enrollmentStatus: 'completed',
      },
    ],
  });
  const sections = makeEmptySections({
    prerequisites: {
      qualificationLevels: [
        {
          key: 'diploma',
          label: 'Diploma / Equivalent',
          order: 3,
          stated: true,
          requirementText: 'NQF Level 6 in Mining',
        },
      ],
      mandatoryRequirements: [],
      registrationsAndLicences: [],
      formalComplianceItems: [],
      summary: 'NQF Level 6 in Mining',
      stated: true,
    },
  });

  const result = evaluateVacancyProfileComparison({
    sections,
    candidateResume: minerResume,
  });
  const qualBucket = result.buckets.find((b) => b.key === 'qualifications')!;

  assert.equal(qualBucket.matchedCount, 1);
  assert.equal(qualBucket.earnedPct, qualBucket.weight);
  assert.deepEqual(qualBucket.matchedRequiredIndices, [0]);
  assert.deepEqual(qualBucket.matchedCandidateIndices, [0]);
});

test('filterRedundantGenericQualificationBullets removes generic unfielded Animal Health filler bullets', () => {
  const raw = [
    'Grade 12',
    'Animal Health (NQF Level 6)',
    'appropriate tertiary qualification (NQF Level 6)',
    'National Diploma (NDip, NQF Level 6)',
    'National N-Diploma (N4–N6)',
    "Bachelor's Degree / BTech (NQF Level 7)",
    '3-Year Tertiary Diploma (NQF Level 6)',
  ];
  const filtered = filterRedundantGenericQualificationBullets(raw);
  assert.deepEqual(filtered, ['Grade 12', 'Animal Health (NQF Level 6)']);
});

test('inferQualificationDeterministic does not invent non-existent qualifications for unknown titles and handles HR Clerk & Animal Health Technician', () => {
  const unknown = inferQualificationDeterministic({ jobTitle: 'Widget Foo Specialist' });
  assert.deepEqual(unknown.inferredBullets, []);
  assert.equal(unknown.inferredText, '');

  const hrClerk = inferQualificationDeterministic({
    jobTitle: 'HUMAN RESOURCE CLERK: HR PROVISIONING AND UTILIZATION (AGRIC)',
  });
  assert.deepEqual(hrClerk.inferredBullets, ['Grade 12 (Matric)']);

  const animalTech = inferQualificationDeterministic({
    jobTitle: 'ANIMAL HEALTH TECHNICIAN (AGRIC)',
  });
  assert.deepEqual(animalTech.inferredBullets, [
    'Grade 12 (Matric)',
    'National Diploma in Animal Health (NQF 6)',
  ]);
});

test('isVacancyClosingSoon detects jobs closing within 3 days', () => {
  const tomorrow = new Date(Date.now() + 24 * 3600 * 1000).toISOString().slice(0, 10);
  const far = new Date(Date.now() + 14 * 24 * 3600 * 1000).toISOString().slice(0, 10);
  assert.equal(isVacancyClosingSoon(tomorrow), true);
  assert.equal(isVacancyClosingSoon(far), false);
});

test('qualification hierarchy: Grade 10 satisfies a Grade 9 requirement', () => {
  const candidate = makeResume({
    education: [
      {
        id: 'e1',
        level: 'High School',
        degree: 'Grade 10',
        highestLevelObtained: 'Grade 10',
        field: '',
        institution: 'Local High School',
        graduationDate: '2022',
        enrollmentStatus: 'completed',
      },
    ],
  });
  const sections = makeEmptySections({
    prerequisites: {
      qualificationLevels: [
        {
          key: 'high_school',
          label: 'High School / Equivalent',
          order: 1,
          stated: true,
          requirementText: 'Grade 9',
        },
      ],
      mandatoryRequirements: [],
      registrationsAndLicences: [],
      formalComplianceItems: [],
      summary: 'Grade 9',
      stated: true,
    },
  });

  const result = evaluateVacancyProfileComparison({ sections, candidateResume: candidate });
  const qualBucket = result.buckets.find((b) => b.key === 'qualifications')!;

  assert.equal(result.prerequisitesPassed, true);
  assert.equal(qualBucket.matchedCount, 1);
  assert.ok(result.totalScore >= 50);
});

test('qualification hierarchy: Degree in Agriculture satisfies Diploma in Agriculture requirement', () => {
  const candidate = makeResume({
    education: [
      {
        id: 'e1',
        level: 'Tertiary',
        degree: "Bachelor's Degree",
        field: 'Agriculture',
        major: 'Agriculture',
        institution: 'University of Pretoria',
        graduationDate: '2021',
        enrollmentStatus: 'completed',
      },
    ],
  });
  const sections = makeEmptySections({
    prerequisites: {
      qualificationLevels: [
        {
          key: 'diploma',
          label: 'Diploma / Equivalent',
          order: 3,
          stated: true,
          requirementText: 'Diploma in Agriculture',
        },
      ],
      mandatoryRequirements: [],
      registrationsAndLicences: [],
      formalComplianceItems: [],
      summary: 'Diploma in Agriculture',
      stated: true,
    },
  });

  const result = evaluateVacancyProfileComparison({ sections, candidateResume: candidate });
  const qualBucket = result.buckets.find((b) => b.key === 'qualifications')!;

  assert.equal(result.prerequisitesPassed, true);
  assert.equal(qualBucket.matchedCount, 1);
  assert.equal(qualBucket.earnedPct, qualBucket.weight);
  assert.ok(result.totalScore >= 50);
});

test('requirements outweigh experience title: candidate meeting all hard requirements is never excluded even with unrelated experience title', () => {
  const candidate = makeResume({
    education: [
      {
        id: 'e1',
        level: 'Tertiary',
        degree: 'National Diploma',
        field: 'Human Resource Management',
        major: 'Human Resource Management',
        institution: 'TUT',
        graduationDate: '2020',
        enrollmentStatus: 'completed',
      },
    ],
    experience: [
      {
        id: 'x1',
        role: 'Retail Cashier',
        company: 'SuperMart',
        startDate: 'Jan 2021',
        endDate: 'Dec 2025',
        isCurrent: false,
        highlights: ['Assisted customers at point of sale'],
      },
    ],
  });
  const sections = makeEmptySections({
    prerequisites: {
      qualificationLevels: [
        {
          key: 'diploma',
          label: 'Diploma / Equivalent',
          order: 3,
          stated: true,
          requirementText: 'Diploma in Human Resource Management',
        },
      ],
      mandatoryRequirements: [],
      registrationsAndLicences: [],
      formalComplianceItems: [],
      summary: 'Diploma in Human Resource Management',
      stated: true,
    },
    relevantExperience: {
      summary: '3 years experience as Human Resource Officer',
      minYears: 3,
      roles: ['Human Resource Officer'],
      trackRecord: ['3 years experience as Human Resource Officer'],
      stated: true,
    },
    cultureAddAndValues: {
      items: ['Strategic workforce analytics', 'SAP SuccessFactors', 'Change leadership'],
      stated: true,
    },
  });

  const result = evaluateVacancyProfileComparison({ sections, candidateResume: candidate });

  assert.equal(result.prerequisitesPassed, true);
  assert.ok(result.totalScore >= 50, `Expected score >= 50 when all hard requirements are met, got ${result.totalScore}`);
});

test('qualification hierarchy: Grade 9/10 matches Grade 9, Grade 10, Grade 11, and Grade 12', () => {
  const sections = makeEmptySections({
    prerequisites: {
      qualificationLevels: [
        {
          key: 'high_school',
          label: 'High School / Equivalent',
          order: 1,
          stated: true,
          requirementText: 'Grade 9/10',
        },
      ],
      mandatoryRequirements: [],
      registrationsAndLicences: [],
      formalComplianceItems: [],
      summary: 'Grade 9/10',
      stated: true,
    },
  });

  for (const candGrade of ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12']) {
    const candidate = makeResume({
      education: [
        {
          id: 'e1',
          level: 'High School',
          degree: candGrade,
          highestLevelObtained: candGrade,
          field: '',
          institution: 'Test School',
          graduationDate: '2022',
          enrollmentStatus: 'completed',
        },
      ],
    });
    const result = evaluateVacancyProfileComparison({ sections, candidateResume: candidate });
    const qualBucket = result.buckets.find((b) => b.key === 'qualifications')!;
    assert.equal(result.prerequisitesPassed, true, `${candGrade} should pass Grade 9/10`);
    assert.equal(qualBucket.matchedCount, 1, `${candGrade} should match Grade 9/10`);
  }
});

test('relevant/alternative qualification shows orange (partial) match and adds less percentage than a green match', () => {
  const exactResume = makeResume({
    education: [
      {
        id: 'e1',
        level: 'Tertiary',
        degree: 'National Diploma',
        field: 'Agriculture',
        major: 'Agriculture',
        institution: 'TUT',
        graduationDate: '2021',
        enrollmentStatus: 'completed',
      },
    ],
  });
  const relatedResume = makeResume({
    education: [
      {
        id: 'e1',
        level: 'Tertiary',
        degree: 'National Diploma',
        field: 'Environmental Science',
        major: 'Environmental Science',
        institution: 'UNISA',
        graduationDate: '2021',
        enrollmentStatus: 'completed',
      },
    ],
  });
  const sections = makeEmptySections({
    prerequisites: {
      qualificationLevels: [
        {
          key: 'diploma',
          label: 'Diploma / Equivalent',
          order: 3,
          stated: true,
          requirementText: 'Diploma in Agriculture',
        },
      ],
      mandatoryRequirements: [],
      registrationsAndLicences: [],
      formalComplianceItems: [],
      summary: 'Diploma in Agriculture',
      stated: true,
    },
  });

  const exactResult = evaluateVacancyProfileComparison({ sections, candidateResume: exactResume });
  const relatedResult = evaluateVacancyProfileComparison({ sections, candidateResume: relatedResume });
  const exactQual = exactResult.buckets.find((b) => b.key === 'qualifications')!;
  const relatedQual = relatedResult.buckets.find((b) => b.key === 'qualifications')!;

  assert.equal(relatedResult.prerequisitesPassed, true);
  assert.deepEqual(relatedQual.partialRequiredIndices, [0]);
  assert.ok(relatedQual.earnedPct > 0, `Orange match should add percentage, got ${relatedQual.earnedPct}`);
  assert.ok(
    relatedQual.earnedPct < exactQual.earnedPct,
    `Orange match (${relatedQual.earnedPct}%) should earn less than green match (${exactQual.earnedPct}%)`
  );
});

test('0-1 year experience requirement is satisfied even when candidate CV has no experience', () => {
  const noExpResume = makeResume({
    experience: [],
  });
  const sections = makeEmptySections({
    relevantExperience: {
      summary: '0-1 year relevant experience',
      minYears: 0,
      roles: [],
      trackRecord: ['0-1 year relevant experience'],
      stated: true,
    },
  });

  const result = evaluateVacancyProfileComparison({ sections, candidateResume: noExpResume });
  const expBucket = result.buckets.find((b) => b.key === 'experience')!;

  assert.equal(expBucket.matchedCount, 1);
  assert.equal(expBucket.earnedPct, expBucket.weight);
  assert.deepEqual(expBucket.matchedRequiredIndices, [0]);
});

test('Spana fix cleanup reflects in comparison score (truncated duplicate experience bullet does not halve score)', () => {
  const hrResume = makeResume({
    experience: [
      {
        id: 'x1',
        role: 'Human Resource Development Officer',
        company: 'Limpopo Dept',
        startDate: 'Jan 2021',
        endDate: 'Dec 2025',
        isCurrent: false,
        highlights: ['Coordinated human resource development and training'],
      },
    ],
  });
  const sections = makeEmptySections({
    relevantExperience: {
      summary: '2-3+ years relevant experience in Human Resource Development / Management',
      minYears: 2,
      roles: [],
      trackRecord: [
        '2-3+ years relevant experience in Hum',
        '2-3+ years relevant experience in Human Resource Development / Management',
      ],
      stated: true,
    },
  });

  const result = evaluateVacancyProfileComparison({ sections, candidateResume: hrResume });
  const expBucket = result.buckets.find((b) => b.key === 'experience')!;

  assert.equal(expBucket.totalCount, 1);
  assert.equal(expBucket.matchedCount, 1);
  assert.equal(expBucket.earnedPct, expBucket.weight);
});

test('"knowledge and experience in <field>" with no years stated is satisfied by any amount of experience in that field', () => {
  const shortAgriResume = makeResume({
    experience: [
      {
        id: 'x1',
        role: 'Agricultural Assistant',
        company: 'Green Valley Farm',
        startDate: 'Jan 2026',
        endDate: 'Apr 2026',
        isCurrent: false,
        highlights: ['Supported daily agriculture operations and crop checks'],
      },
    ],
  });
  const unrelatedResume = makeResume({
    experience: [
      {
        id: 'x1',
        role: 'Cashier',
        company: 'City Mart',
        startDate: 'Jan 2020',
        endDate: 'Dec 2025',
        isCurrent: false,
        highlights: ['Operated cash register and helped shoppers'],
      },
    ],
  });
  const sections = makeEmptySections({
    relevantExperience: {
      summary: 'Deep knowledge and practical experience in Agriculture',
      minYears: null,
      roles: [],
      trackRecord: ['Deep knowledge and practical experience in Agriculture'],
      stated: true,
    },
  });

  const agriResult = evaluateVacancyProfileComparison({ sections, candidateResume: shortAgriResume });
  const otherResult = evaluateVacancyProfileComparison({ sections, candidateResume: unrelatedResume });
  const agriExp = agriResult.buckets.find((b) => b.key === 'experience')!;
  const otherExp = otherResult.buckets.find((b) => b.key === 'experience')!;

  assert.equal(agriExp.matchedCount, 1);
  assert.equal(agriExp.earnedPct, agriExp.weight);
  assert.equal(otherExp.matchedCount, 0);
  assert.equal(otherExp.earnedPct, 0);
});
