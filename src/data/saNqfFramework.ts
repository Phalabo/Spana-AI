export type NqfSubFramework = 'GFETQSF' | 'HEQSF' | 'OQSF';

export interface NqfLevelDefinition {
  level: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  typicalType: string;
  commonExamples: string[];
  typicalCredits: string;
  subFrameworks: NqfSubFramework[];
  qualityCouncil: string;
}

/**
 * Authoritative South African National Qualifications Framework (NQF) 10-Level table
 * aligned to SAQA / CHE (HEQSF 5–10) / QCTO (OQSF 1–8) / Umalusi (GFETQSF 1–4).
 * 1 credit = 10 notional learning hours.
 */
export const SA_NQF_LEVEL_DEFINITIONS: readonly NqfLevelDefinition[] = [
  {
    level: 1,
    typicalType: 'General / General Occupational Certificate',
    commonExamples: ['Grade 9', 'GETC', 'ABET Level 4'],
    typicalCredits: '120',
    subFrameworks: ['GFETQSF', 'OQSF'],
    qualityCouncil: 'Umalusi / QCTO',
  },
  {
    level: 2,
    typicalType: 'Elementary / Elementary Occupational Certificate',
    commonExamples: ['Grade 10', 'NC(V) Level 2', 'NATED N1', 'Skills programmes'],
    typicalCredits: '120',
    subFrameworks: ['GFETQSF', 'OQSF'],
    qualityCouncil: 'Umalusi / QCTO',
  },
  {
    level: 3,
    typicalType: 'Intermediate / Intermediate Occupational Certificate',
    commonExamples: ['Grade 11', 'NC(V) Level 3', 'NATED N2'],
    typicalCredits: '120',
    subFrameworks: ['GFETQSF', 'OQSF'],
    qualityCouncil: 'Umalusi / QCTO',
  },
  {
    level: 4,
    typicalType: 'National / National Occupational Certificate',
    commonExamples: [
      'National Senior Certificate (Matric)',
      'Amended Senior Certificate (Adults)',
      'NC(V) Level 4',
      'NATED N3',
      'Most Red Seal Artisan Trades',
    ],
    typicalCredits: '130 (NSC)',
    subFrameworks: ['GFETQSF', 'OQSF'],
    qualityCouncil: 'Umalusi / QCTO',
  },
  {
    level: 5,
    typicalType: 'Higher Certificate / Higher Occupational Certificate',
    commonExamples: ['Higher Certificate', '1-year post-matric certificates', 'NATED N4–N5', 'Occupational certificates'],
    typicalCredits: '120+',
    subFrameworks: ['HEQSF', 'OQSF'],
    qualityCouncil: 'CHE / QCTO',
  },
  {
    level: 6,
    typicalType: 'Diploma / Advanced Certificate / Occupational Diploma',
    commonExamples: ['National Diploma', 'Diploma (R171 / R425)', 'Advanced Certificate', 'National N Diploma (N6)', 'TVET diplomas'],
    typicalCredits: '120–360',
    subFrameworks: ['HEQSF', 'OQSF'],
    qualityCouncil: 'CHE / QCTO',
  },
  {
    level: 7,
    typicalType: "Bachelor's Degree / Advanced Diploma / Adv. Occ. Diploma",
    commonExamples: ['BA', 'BCom', 'BSc', 'BTech', 'BEd', 'PGCE', 'Advanced Diploma'],
    typicalCredits: '360 (gen) / 480 (prof)',
    subFrameworks: ['HEQSF', 'OQSF'],
    qualityCouncil: 'CHE / QCTO',
  },
  {
    level: 8,
    typicalType: 'Honours / Postgraduate Diploma / Specialised Occ. Diploma',
    commonExamples: [
      'BHons',
      'PGDip',
      '4-year Professional Bachelor (LLB, BEng, BPharm, BSW, MBChB, BDS/BChD, BVSc, BSc Physio, BSc OT)',
    ],
    typicalCredits: '120+ (480+ prof. bach.)',
    subFrameworks: ['HEQSF', 'OQSF'],
    qualityCouncil: 'CHE / QCTO',
  },
  {
    level: 9,
    typicalType: "Master's Degree / Professional Master's",
    commonExamples: ['MA', 'MSc', 'MCom', 'MBA', 'MTech', 'MMed', 'MPH', 'MPA', 'LLM'],
    typicalCredits: '180+',
    subFrameworks: ['HEQSF'],
    qualityCouncil: 'CHE',
  },
  {
    level: 10,
    typicalType: 'Doctoral Degree / Professional Doctorate',
    commonExamples: ['PhD', 'DPhil', 'Professional Doctorates'],
    typicalCredits: '360+',
    subFrameworks: ['HEQSF'],
    qualityCouncil: 'CHE',
  },
] as const;

export interface SetaEntry {
  code: string;
  name: string;
  sectorFocus: string;
}

/** All 21 South African Sector Education and Training Authorities (SETAs). */
export const SA_SETAS_DIRECTORY: readonly SetaEntry[] = [
  { code: 'AgriSETA', name: 'Agricultural Sector Education and Training Authority', sectorFocus: 'Agriculture, farming, forestry, fisheries, agri-processing' },
  { code: 'BANKSETA', name: 'Banking Sector Education and Training Authority', sectorFocus: 'Banking, micro-finance, credit' },
  { code: 'CATHSSETA', name: 'Culture, Arts, Tourism, Hospitality and Sport SETA', sectorFocus: 'Culture, arts, tourism, hospitality, sport, conservation' },
  { code: 'CETA', name: 'Construction Education and Training Authority', sectorFocus: 'Construction & built environment' },
  { code: 'CHIETA', name: 'Chemical Industries Education and Training Authority', sectorFocus: 'Chemical industries (petroleum, pharma, plastics)' },
  { code: 'ETDP SETA', name: 'Education, Training and Development Practices SETA', sectorFocus: 'Education, training & development practices' },
  { code: 'EWSETA', name: 'Energy and Water Sector Education and Training Authority', sectorFocus: 'Energy, water, gas, nuclear, renewables' },
  { code: 'FASSET', name: 'Finance and Accounting Services SETA', sectorFocus: 'Finance, accounting, management consulting, auditing' },
  { code: 'FoodBev SETA', name: 'Food and Beverages Manufacturing Industry SETA', sectorFocus: 'Food & beverage manufacturing' },
  { code: 'FP&M SETA', name: 'Fibre Processing and Manufacturing SETA', sectorFocus: 'Fibre, processing & manufacturing (clothing, textiles, paper, print)' },
  { code: 'HWSETA', name: 'Health and Welfare Sector Education and Training Authority', sectorFocus: 'Health & welfare / social services' },
  { code: 'INSETA', name: 'Insurance Sector Education and Training Authority', sectorFocus: 'Insurance' },
  { code: 'LGSETA', name: 'Local Government SETA', sectorFocus: 'Local government / municipalities' },
  { code: 'merSETA', name: 'Manufacturing, Engineering and Related Services SETA', sectorFocus: 'Manufacturing, engineering & related services' },
  { code: 'MICT SETA', name: 'Media, Information and Communication Technologies SETA', sectorFocus: 'Media, information & communication technologies (IT, coding, media)' },
  { code: 'MQA', name: 'Mining Qualifications Authority', sectorFocus: 'Mining & minerals' },
  { code: 'PSETA', name: 'Public Service Sector Education and Training Authority', sectorFocus: 'Public service (national & provincial administration)' },
  { code: 'SASSETA', name: 'Safety and Security Sector Education and Training Authority', sectorFocus: 'Safety & security (policing, law, corrections)' },
  { code: 'Services SETA', name: 'Services Sector Education and Training Authority', sectorFocus: 'Marketing, HR, cleaning, business services, etc.' },
  { code: 'TETA', name: 'Transport Education and Training Authority', sectorFocus: 'Transport, logistics, aviation, maritime' },
  { code: 'W&RSETA', name: 'Wholesale and Retail SETA', sectorFocus: 'Wholesale & retail' },
] as const;

export interface ForeignQualificationBenchmark {
  region: string;
  qualification: string;
  indicativeSaNqf: number;
  note: string;
}

/**
 * Indicative foreign-to-SAQA NQF comparability (official evaluation is performed
 * case-by-case by SAQA DFQEAS issuing a SAQA Certificate of Evaluation / SCOE).
 */
export const SA_FOREIGN_QUALIFICATION_BENCHMARKS: readonly ForeignQualificationBenchmark[] = [
  { region: 'UK', qualification: "UK Bachelor's (RQF/FHEQ Level 6)", indicativeSaNqf: 7, note: 'Sometimes NQF 8 depending on structure; requires SAQA DFQEAS SCOE' },
  { region: 'UK', qualification: "UK Master's", indicativeSaNqf: 9, note: 'Indicative only; requires SAQA DFQEAS SCOE' },
  { region: 'UK', qualification: 'UK PhD', indicativeSaNqf: 10, note: 'Indicative only; requires SAQA DFQEAS SCOE' },
  { region: 'US', qualification: "US Bachelor's Degree", indicativeSaNqf: 7, note: 'Indicative only; requires SAQA DFQEAS SCOE' },
  { region: 'US', qualification: "US Master's Degree", indicativeSaNqf: 9, note: 'Indicative only; requires SAQA DFQEAS SCOE' },
  { region: 'EU', qualification: "European Bologna Bachelor's", indicativeSaNqf: 7, note: 'Indicative only; requires SAQA DFQEAS SCOE' },
  { region: 'EU', qualification: "European Bologna Master's", indicativeSaNqf: 9, note: 'Indicative only; requires SAQA DFQEAS SCOE' },
  { region: 'Australia', qualification: "Australian Bachelor's Degree", indicativeSaNqf: 7, note: "Honours/Master's higher accordingly; requires SAQA DFQEAS SCOE" },
] as const;

export const SA_PROFESSIONAL_BODIES_SUMMARY = {
  statutory: [
    { code: 'ECSA', name: 'Engineering Council of South Africa', scope: 'Pr Eng, Pr Tech Eng, Pr Techni Eng, Candidate' },
    { code: 'HPCSA', name: 'Health Professions Council of South Africa', scope: 'Doctors, dentists, psychologists, therapists, radiographers, optometrists, dietitians, paramedics' },
    { code: 'SANC', name: 'South African Nursing Council', scope: 'Professional Nurse, General Nurse, Enrolled Nurse, Auxiliary Nurse, Midwife' },
    { code: 'SAPC', name: 'South African Pharmacy Council', scope: 'Pharmacists & Pharmacist Assistants' },
    { code: 'AHPCSA', name: 'Allied Health Professions Council of South Africa', scope: 'Allied health practitioners' },
    { code: 'SACAP', name: 'South African Council for the Architectural Profession', scope: 'Architects & architectural technologists' },
    { code: 'SAVC', name: 'South African Veterinary Council', scope: 'Veterinarians & para-veterinary professionals' },
    { code: 'SACSSP', name: 'South African Council for Social Service Professions', scope: 'Social workers & child/youth care workers' },
    { code: 'LPC', name: 'Legal Practice Council', scope: 'Attorneys & advocates' },
    { code: 'IRBA', name: 'Independent Regulatory Board for Auditors', scope: 'Registered Auditors (RA)' },
    { code: 'SACE', name: 'South African Council for Educators', scope: 'Educators & teachers' },
    { code: 'SACQSP', name: 'South African Council for the Quantity Surveying Profession', scope: 'Quantity Surveyors (PrQS)' },
    { code: 'SACPCMP', name: 'South African Council for the Project and Construction Management Professions', scope: 'Pr CM, Pr CPM, CHSO' },
    { code: 'SACNASP', name: 'South African Council for Natural Scientific Professions', scope: 'Natural scientists (Pr Sci Nat)' },
    { code: 'PPRA', name: 'Property Practitioners Regulatory Authority (formerly EAAB)', scope: 'Estate agents & property practitioners' },
    { code: 'PSIRA', name: 'Private Security Industry Regulatory Authority', scope: 'Security officers Grades E–A' },
    { code: 'SAGC', name: 'South African Geomatics Council (formerly PLATO)', scope: 'Land surveyors & geomatics practitioners' },
  ],
  nonStatutory: [
    { code: 'SAICA', name: 'South African Institute of Chartered Accountants', scope: 'CA(SA)' },
    { code: 'SAIPA', name: 'South African Institute of Professional Accountants', scope: 'Professional Accountant (SA)' },
    { code: 'ACCA', name: 'Association of Chartered Certified Accountants', scope: 'ACCA' },
    { code: 'CIMA', name: 'Chartered Institute of Management Accountants', scope: 'CIMA / CGMA' },
    { code: 'ASSA', name: 'Actuarial Society of South Africa', scope: 'Actuaries (FASSA / AMASSA)' },
    { code: 'AAT(SA)', name: 'Association of Accounting Technicians (SA)', scope: 'Accounting technicians' },
    { code: 'SAIT', name: 'South African Institute of Taxation', scope: 'Tax practitioners' },
    { code: 'CIPS', name: 'Chartered Institute of Procurement & Supply', scope: 'Supply chain & procurement' },
    { code: 'SABPP', name: 'South African Board for People Practices', scope: 'HR practitioners' },
    { code: 'SAIOSH', name: 'South African Institute of Occupational Safety and Health', scope: 'OHS practitioners' },
    { code: 'CGISA', name: 'Chartered Governance Institute of Southern Africa', scope: 'Company secretaries & governance' },
    { code: 'ICB', name: 'Institute of Certified Bookkeepers', scope: 'Bookkeeping & financial accounting' },
  ],
} as const;

export const SA_TRAINING_PATHWAYS = [
  { name: 'Learnerships', description: '12-month (typical) structured programmes leading to NQF-registered occupational or vocational certificates (NQF 2–5 most common).' },
  { name: 'Apprenticeships / Artisan Training', description: 'Lead to a Red Seal trade test and QCTO trade certificate (listed trades, ~125).' },
  { name: 'Skills Programmes', description: 'Shorter credit-bearing clusters of unit standards / part-qualifications.' },
  { name: 'Short Courses / CPD', description: 'May or may not carry NQF credits; professional bodies often require CPD for designation maintenance.' },
  { name: 'RPL (Recognition of Prior Learning)', description: 'Allows experienced people to gain credits or access trade tests / qualifications without full formal study.' },
  { name: 'TVET College Programmes', description: 'NC(V) Levels 2–4, NATED (N1–N6 + National N Diploma), and QCTO occupational programmes.' },
  { name: 'University / University of Technology', description: 'Higher Certificates (NQF 5), Diplomas & Advanced Certificates (NQF 6), Degrees & Advanced Diplomas (NQF 7), Honours/PGDip/4-yr Prof. Degrees (NQF 8), Masters (NQF 9), Doctorates (NQF 10).' },
] as const;

export const SA_OFFICIAL_VERIFICATION_PORTALS = [
  { name: 'SAQA', url: 'https://www.saqa.org.za' },
  { name: 'SAQA RegQS', url: 'https://regqs.saqa.org.za' },
  { name: 'QCTO', url: 'https://www.qcto.org.za' },
  { name: 'Umalusi', url: 'https://www.umalusi.org.za' },
  { name: 'CHE', url: 'https://www.che.ac.za' },
  { name: 'DHET', url: 'https://www.dhet.gov.za' },
  { name: 'SAQA DFQEAS (Foreign Evaluations)', url: 'https://dfqeas.saqa.co.za' },
  { name: 'SAQA Professional Body Designations', url: 'https://pbdesig.saqa.org.za' },
] as const;
