/**
 * Comprehensive South African Job Titles & Typical Qualifications Database
 * Compiled and audited from SAQA/DHET/QCTO/SETA/statutory council standards (620+ unique titles across 9 sectors).
 * Duplicates from source tables (Industrial Electrician, Audiometrist, Skills Development Facilitator) are merged cleanly.
 * NQF levels audited against HEQSF/OQSF/GFETQSF (e.g., LLB/BEng/BPharm/BSW/BDS/BChD/MBChB/BVSc = NQF 8, PGCE = NQF 7, NC(V) 4 = NQF 4, Red Seal trades = NQF 4).
 */

export type SaJobSector =
  | 'Health'
  | 'Engineering & Construction'
  | 'Trades'
  | 'IT'
  | 'Business & Law'
  | 'Education & Social Services'
  | 'Science & Agriculture'
  | 'Creative & Hospitality'
  | 'Safety, Transport & Mining'
  | 'Sales, Admin & Services';

export interface SaJobTitleRecord {
  title: string;
  sector: SaJobSector;
  typicalQualification: string;
  minNqf: number;
  maxNqf?: number;
  registrationBody?: string;
  aliases?: string[];
}

export const SA_JOB_TITLES_DB: readonly SaJobTitleRecord[] = [
  // =========================================================================
  // 1. HEALTH (90 entries)
  // =========================================================================
  { title: 'Professional Nurse / Registered Nurse', sector: 'Health', typicalQualification: 'Bachelor of Nursing (NQF 8) or Diploma in Nursing R171 (NQF 6) / legacy R425', minNqf: 6, maxNqf: 8, registrationBody: 'SANC', aliases: ['professional nurse', 'registered nurse', 'sister', 'rn', 'sanc nurse'] },
  { title: 'General Nurse', sector: 'Health', typicalQualification: 'Diploma in Nursing R171 (NQF 6)', minNqf: 6, registrationBody: 'SANC', aliases: ['staff nurse'] },
  { title: 'Auxiliary Nurse', sector: 'Health', typicalQualification: 'Higher Certificate in Nursing R169 (NQF 5)', minNqf: 5, registrationBody: 'SANC', aliases: ['enrolled nursing auxiliary', 'ena', 'nursing auxiliary'] },
  { title: 'Enrolled Nurse (legacy pathways)', sector: 'Health', typicalQualification: 'Legacy Enrolled Nurse certificate or bridging to R171 (NQF 5–6)', minNqf: 5, maxNqf: 6, registrationBody: 'SANC', aliases: ['enrolled nurse', 'en'] },
  { title: 'Midwife / Professional Nurse (Midwifery)', sector: 'Health', typicalQualification: 'Bachelor of Nursing and Midwifery (NQF 8) or post-basic Midwifery diploma', minNqf: 7, maxNqf: 8, registrationBody: 'SANC', aliases: ['midwife', 'midwifery'] },
  { title: 'Clinical Nurse Practitioner (PHC)', sector: 'Health', typicalQualification: 'Post-basic Diploma in Clinical Nursing Science (Primary Health Care) + SANC speciality', minNqf: 7, maxNqf: 8, registrationBody: 'SANC', aliases: ['cnp', 'phc nurse'] },
  { title: 'Nursing Assistant / Care Worker', sector: 'Health', typicalQualification: 'GETC: Ancillary Health Care (NQF 1) or National Certificate: Community Health Work (NQF 2–3)', minNqf: 1, maxNqf: 3, aliases: ['caregiver', 'care worker', 'nursing assistant', 'home-based carer'] },
  { title: 'Community Health Worker', sector: 'Health', typicalQualification: 'Occupational Certificate: Health Promotion Officer (NQF 3) or National Certificate: Community Health Work (NQF 2–3)', minNqf: 2, maxNqf: 3, aliases: ['chw'] },
  { title: 'Social Auxiliary Worker', sector: 'Health', typicalQualification: 'Occupational Certificate: Social Auxiliary Worker (NQF 5)', minNqf: 5, registrationBody: 'SACSSP' },
  { title: 'Theatre Nurse / Operating Theatre Nurse', sector: 'Health', typicalQualification: 'Post-basic Diploma in Operating Theatre Nursing Science', minNqf: 7, maxNqf: 8, registrationBody: 'SANC', aliases: ['scrub nurse', 'theatre nurse'] },
  { title: 'ICU / Critical Care Nurse', sector: 'Health', typicalQualification: 'Post-basic Diploma in Medical and Surgical Nursing Science (Critical Care)', minNqf: 7, maxNqf: 8, registrationBody: 'SANC', aliases: ['icu nurse', 'critical care nurse'] },
  { title: 'Neonatal Nurse', sector: 'Health', typicalQualification: 'Post-basic Diploma in Neonatal Nursing Science', minNqf: 7, maxNqf: 8, registrationBody: 'SANC' },
  { title: 'Paediatric Nurse', sector: 'Health', typicalQualification: 'Post-basic Diploma in Child Nursing Science', minNqf: 7, maxNqf: 8, registrationBody: 'SANC', aliases: ['pediatric nurse'] },
  { title: 'Oncology Nurse', sector: 'Health', typicalQualification: 'Post-basic Diploma in Oncology Nursing Science', minNqf: 7, maxNqf: 8, registrationBody: 'SANC' },
  { title: 'Renal / Dialysis Nurse', sector: 'Health', typicalQualification: 'Post-basic Diploma in Nephrology Nursing', minNqf: 7, maxNqf: 8, registrationBody: 'SANC', aliases: ['renal nurse', 'dialysis nurse'] },
  { title: 'Trauma / Emergency Nurse', sector: 'Health', typicalQualification: 'Post-basic Diploma in Trauma and Emergency Nursing', minNqf: 7, maxNqf: 8, registrationBody: 'SANC', aliases: ['trauma nurse', 'er nurse'] },
  { title: 'Psychiatric Nurse', sector: 'Health', typicalQualification: 'Diploma or Bachelor in Nursing with Psychiatric speciality / post-basic', minNqf: 6, maxNqf: 8, registrationBody: 'SANC', aliases: ['mental health nurse'] },
  { title: 'Primary Health Care Nurse', sector: 'Health', typicalQualification: 'Post-basic Diploma in Clinical Nursing Science (PHC)', minNqf: 7, maxNqf: 8, registrationBody: 'SANC', aliases: ['phc nurse'] },
  { title: 'Infection Prevention & Control Practitioner', sector: 'Health', typicalQualification: 'Post-basic Certificate or Diploma in Infection Prevention and Control', minNqf: 6, maxNqf: 8, registrationBody: 'SANC', aliases: ['ipc practitioner', 'infection control'] },
  { title: 'Nursing Manager / Operational Manager Nursing', sector: 'Health', typicalQualification: 'Professional Nurse (SANC) + management experience or Postgraduate Diploma in Nursing Management (NQF 8)', minNqf: 7, maxNqf: 8, registrationBody: 'SANC', aliases: ['matron', 'nursing service manager', 'unit manager nursing', 'operational manager'] },
  { title: 'Clinical Facilitator / Nurse Educator', sector: 'Health', typicalQualification: 'Professional Nurse + Postgraduate Diploma in Nursing Education or equivalent (NQF 8)', minNqf: 7, maxNqf: 8, registrationBody: 'SANC', aliases: ['nurse educator'] },
  { title: 'Hospice Nurse', sector: 'Health', typicalQualification: 'Professional Nurse + palliative care short course or experience', minNqf: 6, maxNqf: 8, registrationBody: 'SANC' },
  { title: 'Occupational Health Nurse', sector: 'Health', typicalQualification: 'Professional Nurse + Occupational Health Nursing certificate or diploma', minNqf: 6, maxNqf: 8, registrationBody: 'SANC', aliases: ['ohn', 'occupational health practitioner'] },
  { title: 'School Health Nurse', sector: 'Health', typicalQualification: 'Professional Nurse + relevant PHC or school health training', minNqf: 6, maxNqf: 8, registrationBody: 'SANC' },
  { title: 'Forensic Nurse', sector: 'Health', typicalQualification: 'Professional Nurse + forensic nursing short course', minNqf: 6, maxNqf: 8, registrationBody: 'SANC' },
  { title: 'Palliative Care Nurse', sector: 'Health', typicalQualification: 'Professional Nurse + Certificate in Palliative Care', minNqf: 6, maxNqf: 8, registrationBody: 'SANC' },
  { title: 'Advanced Life Support Practitioner', sector: 'Health', typicalQualification: 'Diploma or Bachelor in Emergency Medical Care (NQF 6–8)', minNqf: 6, maxNqf: 8, registrationBody: 'HPCSA', aliases: ['als paramedic', 'ecp'] },
  { title: 'Intermediate Life Support Practitioner', sector: 'Health', typicalQualification: 'Higher Certificate or Diploma in Emergency Medical Care (NQF 5–6)', minNqf: 5, maxNqf: 6, registrationBody: 'HPCSA', aliases: ['ils', 'aea'] },
  { title: 'Basic Ambulance Assistant', sector: 'Health', typicalQualification: 'Basic Ambulance Assistant certificate (NQF 4)', minNqf: 4, registrationBody: 'HPCSA', aliases: ['baa'] },
  { title: 'Emergency Control Centre Operator', sector: 'Health', typicalQualification: 'Matric + control centre training', minNqf: 4, aliases: ['ems dispatcher', 'control room operator'] },
  { title: 'Medical Doctor / General Practitioner', sector: 'Health', typicalQualification: 'MBChB (NQF 8) + internship + community service', minNqf: 8, registrationBody: 'HPCSA', aliases: ['medical officer', 'medical practitioner', 'gp', 'doctor', 'physician'] },
  { title: 'Medical Specialist (various)', sector: 'Health', typicalQualification: 'MBChB + MMed (NQF 9) or Fellowship (College of Medicine of SA)', minNqf: 9, registrationBody: 'HPCSA', aliases: ['medical specialist', 'surgeon', 'paediatrician', 'psychiatrist', 'anaesthetist', 'consultant specialist', 'registrar'] },
  { title: 'Clinical Technologist (Critical Care)', sector: 'Health', typicalQualification: 'National Diploma or Bachelor in Clinical Technology + HPCSA registration in category', minNqf: 6, maxNqf: 8, registrationBody: 'HPCSA', aliases: ['clinical technologist'] },
  { title: 'Radiographer / Sonographer', sector: 'Health', typicalQualification: 'National Diploma or Bachelor in Diagnostic Radiography / Ultrasound (NQF 6–8)', minNqf: 6, maxNqf: 8, registrationBody: 'HPCSA', aliases: ['radiographer', 'diagnostic radiographer', 'sonographer'] },
  { title: 'Physiotherapist', sector: 'Health', typicalQualification: 'Bachelor of Physiotherapy (NQF 8)', minNqf: 8, registrationBody: 'HPCSA', aliases: ['physio'] },
  { title: 'Occupational Therapist', sector: 'Health', typicalQualification: 'Bachelor of Occupational Therapy (NQF 8)', minNqf: 8, registrationBody: 'HPCSA', aliases: ['ot'] },
  { title: 'Speech Therapist / Audiologist', sector: 'Health', typicalQualification: 'Bachelor of Speech-Language Pathology and Audiology (NQF 8)', minNqf: 8, registrationBody: 'HPCSA', aliases: ['speech therapist', 'audiologist'] },
  { title: 'Dietitian / Nutritionist', sector: 'Health', typicalQualification: 'Bachelor of Dietetics (NQF 8) or Bachelor of Science in Nutrition', minNqf: 7, maxNqf: 8, registrationBody: 'HPCSA', aliases: ['dietician', 'dietitian', 'nutritionist'] },
  { title: 'Clinical Psychologist', sector: 'Health', typicalQualification: "Master's in Clinical Psychology (NQF 9) + internship + community service", minNqf: 9, registrationBody: 'HPCSA', aliases: ['psychologist'] },
  { title: 'Emergency Care Practitioner / Paramedic', sector: 'Health', typicalQualification: 'Diploma or Bachelor in Emergency Medical Care (NQF 6–8)', minNqf: 6, maxNqf: 8, registrationBody: 'HPCSA', aliases: ['paramedic', 'ecp'] },
  { title: 'Podiatrist', sector: 'Health', typicalQualification: 'Bachelor of Health Sciences in Podiatry (NQF 8)', minNqf: 8, registrationBody: 'HPCSA' },
  { title: 'Optometrist', sector: 'Health', typicalQualification: 'Bachelor of Optometry (NQF 8)', minNqf: 8, registrationBody: 'HPCSA' },
  { title: 'Dental Therapist', sector: 'Health', typicalQualification: 'Bachelor of Dental Therapy (NQF 7) or National Diploma', minNqf: 6, maxNqf: 7, registrationBody: 'HPCSA' },
  { title: 'Oral Hygienist', sector: 'Health', typicalQualification: 'National Diploma or Bachelor in Oral Hygiene (NQF 6–7)', minNqf: 6, maxNqf: 7, registrationBody: 'HPCSA', aliases: ['dental hygienist'] },
  { title: 'Dentist', sector: 'Health', typicalQualification: 'Bachelor of Dental Surgery (BDS / BChD · NQF 8)', minNqf: 8, registrationBody: 'HPCSA', aliases: ['dental officer', 'dental surgeon', 'dental practitioner'] },
  { title: 'Dental Specialist', sector: 'Health', typicalQualification: 'BDS / BChD + specialist fellowship / MChD (NQF 9)', minNqf: 9, registrationBody: 'HPCSA', aliases: ['orthodontist', 'maxillofacial surgeon', 'prosthodontist'] },
  { title: 'Medical Physicist', sector: 'Health', typicalQualification: 'Bachelor of Science (Honours) in Medical Physics (NQF 8) or equivalent + training', minNqf: 8, registrationBody: 'HPCSA' },
  { title: 'Genetic Counsellor', sector: 'Health', typicalQualification: "Master's in Genetic Counselling (NQF 9)", minNqf: 9, registrationBody: 'HPCSA' },
  { title: 'Epidemiologist', sector: 'Health', typicalQualification: 'Master of Public Health (Epidemiology) or MSc Epidemiology (NQF 9)', minNqf: 9 },
  { title: 'Biostatistician', sector: 'Health', typicalQualification: "Honours or Master's in Statistics / Biostatistics (NQF 8–9)", minNqf: 8, maxNqf: 9 },
  { title: 'Public Health Practitioner', sector: 'Health', typicalQualification: 'Master of Public Health (MPH · NQF 9)', minNqf: 8, maxNqf: 9 },
  { title: 'Health Economist', sector: 'Health', typicalQualification: "Honours or Master's in Health Economics or Economics with health focus (NQF 8–9)", minNqf: 8, maxNqf: 9 },
  { title: 'Orthotist / Prosthetist', sector: 'Health', typicalQualification: 'Bachelor of Health Sciences in Orthotics and Prosthetics (NQF 8)', minNqf: 8, registrationBody: 'HPCSA' },
  { title: 'Audiometrist', sector: 'Health', typicalQualification: 'Certificate in Audiometry', minNqf: 4, maxNqf: 5, aliases: ['occupational audiometrist'] },
  { title: 'ECG Technician', sector: 'Health', typicalQualification: 'Certificate in Electrocardiography', minNqf: 4, maxNqf: 5 },
  { title: 'EEG Technician', sector: 'Health', typicalQualification: 'Certificate in Electroencephalography', minNqf: 4, maxNqf: 5 },
  { title: 'Dialysis Technician', sector: 'Health', typicalQualification: 'Certificate in Dialysis Technology', minNqf: 5, maxNqf: 6 },
  { title: 'Theatre Technician / Scrub Technician', sector: 'Health', typicalQualification: 'Certificate in Operating Theatre Technology', minNqf: 5, maxNqf: 6 },
  { title: 'Sterilisation Technician', sector: 'Health', typicalQualification: 'Certificate in Sterilisation and Decontamination', minNqf: 4, maxNqf: 5, aliases: ['cssd technician'] },
  { title: 'Phlebotomist', sector: 'Health', typicalQualification: 'Further Education and Training Certificate: Phlebotomy Technique (NQF 4)', minNqf: 4, registrationBody: 'HPCSA' },
  { title: 'Pharmacist', sector: 'Health', typicalQualification: 'Bachelor of Pharmacy (BPharm · NQF 8)', minNqf: 8, registrationBody: 'SAPC', aliases: ['responsible pharmacist'] },
  { title: 'Clinical Pharmacist', sector: 'Health', typicalQualification: "BPharm + post-graduate clinical pharmacy training or Master's (NQF 8–9)", minNqf: 8, maxNqf: 9, registrationBody: 'SAPC' },
  { title: 'Hospital Pharmacist', sector: 'Health', typicalQualification: 'BPharm (NQF 8)', minNqf: 8, registrationBody: 'SAPC' },
  { title: 'Retail Pharmacist', sector: 'Health', typicalQualification: 'BPharm (NQF 8)', minNqf: 8, registrationBody: 'SAPC' },
  { title: 'Pharmacy Manager', sector: 'Health', typicalQualification: 'BPharm (NQF 8) + management experience', minNqf: 8, registrationBody: 'SAPC' },
  { title: 'Pharmacist Assistant (Basic)', sector: 'Health', typicalQualification: 'National Certificate: Pharmacy Assistant (NQF 3)', minNqf: 3, registrationBody: 'SAPC', aliases: ['basic pharmacist assistant'] },
  { title: 'Pharmacist Assistant (Post-Basic)', sector: 'Health', typicalQualification: 'FETC: Pharmacist Assistant (NQF 4) or Higher Certificate (NQF 5)', minNqf: 4, maxNqf: 5, registrationBody: 'SAPC', aliases: ['post-basic pharmacist assistant', 'pharmacist assistant'] },
  { title: 'Dispensary Assistant', sector: 'Health', typicalQualification: 'National Certificate: Pharmacy Assistant or equivalent (NQF 3–4)', minNqf: 3, maxNqf: 4, registrationBody: 'SAPC' },
  { title: 'Antibiotic Stewardship Pharmacist', sector: 'Health', typicalQualification: 'BPharm + antimicrobial stewardship short course or experience', minNqf: 8, registrationBody: 'SAPC' },
  { title: 'Environmental Health Officer', sector: 'Health', typicalQualification: 'Bachelor of Environmental Health (NQF 8) or National Diploma in Environmental Health (NQF 6)', minNqf: 6, maxNqf: 8, registrationBody: 'HPCSA', aliases: ['ehp', 'environmental health practitioner'] },
  { title: 'Health Promotion Officer', sector: 'Health', typicalQualification: 'Occupational Certificate: Health Promotion Officer (NQF 3)', minNqf: 3 },
  { title: 'Health Information Manager', sector: 'Health', typicalQualification: 'Diploma or Bachelor in Health Information Management / Health Informatics (NQF 6–7)', minNqf: 6, maxNqf: 7 },
  { title: 'Clinical Coder', sector: 'Health', typicalQualification: 'Certificate in Clinical Coding (ICD-10 / procedural coding)', minNqf: 4, maxNqf: 5, aliases: ['icd-10 coder'] },
  { title: 'Medical Records Clerk / Administrator', sector: 'Health', typicalQualification: 'Certificate in Open Medical Administration or equivalent', minNqf: 4, maxNqf: 5, aliases: ['medical records clerk'] },
  { title: 'Ward Clerk / Unit Clerk', sector: 'Health', typicalQualification: 'Matric + short course in medical administration', minNqf: 4, aliases: ['ward clerk'] },
  { title: 'Biomedical Equipment Technician', sector: 'Health', typicalQualification: 'National Diploma in Clinical Engineering or Biomedical Equipment Technology (NQF 6)', minNqf: 6, aliases: ['biomedical technician', 'clinical engineering technician'] },
  { title: 'Hospital Administrator / Healthcare Manager', sector: 'Health', typicalQualification: 'Bachelor in Health Management, Public Health or Business Administration (NQF 7)', minNqf: 7, maxNqf: 9, aliases: ['hospital ceo', 'hospital manager', 'healthcare manager'] },
  { title: 'Admissions Clerk (Hospital)', sector: 'Health', typicalQualification: 'Matric + hospital systems training', minNqf: 4, aliases: ['admissions clerk'] },
  { title: 'Medical Secretary', sector: 'Health', typicalQualification: 'Certificate or Diploma in Medical Secretarial Practice (NQF 4–6)', minNqf: 4, maxNqf: 6 },
  { title: 'Clinical Trial Coordinator', sector: 'Health', typicalQualification: "Bachelor's degree (NQF 7) + Good Clinical Practice (GCP) certificate", minNqf: 7 },
  { title: 'Research Nurse', sector: 'Health', typicalQualification: 'Professional Nurse + GCP or research methodology short course', minNqf: 6, maxNqf: 8, registrationBody: 'SANC' },
  { title: 'Clinical Research Associate', sector: 'Health', typicalQualification: "Bachelor or Master's in Health-related degree + GCP", minNqf: 7, maxNqf: 9, aliases: ['cra'] },
  { title: 'Clinical Data Manager', sector: 'Health', typicalQualification: "Bachelor's degree (NQF 7) + clinical data management training", minNqf: 7 },
  { title: 'Pharmacovigilance Officer', sector: 'Health', typicalQualification: 'Bachelor of Pharmacy or Life Sciences + pharmacovigilance training', minNqf: 7, maxNqf: 8 },
  { title: 'Regulatory Affairs Officer (Health)', sector: 'Health', typicalQualification: "Bachelor's degree in Pharmacy, Science or related + regulatory affairs short course", minNqf: 7, maxNqf: 8 },
  { title: 'Medical Writer', sector: 'Health', typicalQualification: "Bachelor or Master's in Life Sciences / Pharmacy + medical writing experience", minNqf: 7, maxNqf: 9 },
  { title: 'Medical Representative (Ethical)', sector: 'Health', typicalQualification: 'Bachelor of Science, Pharmacy or related degree preferred (NQF 7)', minNqf: 6, maxNqf: 7, aliases: ['medical rep', 'pharma rep'] },
  { title: 'Medical Science Liaison', sector: 'Health', typicalQualification: "Master's or PhD in Life Sciences / Pharmacy + industry experience (NQF 9–10)", minNqf: 9, maxNqf: 10, aliases: ['msl'] },
  { title: 'Hospital Porter / Patient Care Assistant', sector: 'Health', typicalQualification: 'Matric or ABET Level 4 + on-the-job training', minNqf: 1, maxNqf: 4, aliases: ['hospital porter', 'patient care assistant'] },
  { title: 'Mortuary Assistant / Technician', sector: 'Health', typicalQualification: 'Certificate in Mortuary Practice or Forensic Pathology support', minNqf: 3, maxNqf: 5, aliases: ['forensic pathology officer'] },

  // =========================================================================
  // 2. ENGINEERING & CONSTRUCTION (91 entries)
  // =========================================================================
  { title: 'Civil Engineer', sector: 'Engineering & Construction', typicalQualification: 'Bachelor of Engineering / BSc Engineering (Civil) (NQF 8)', minNqf: 8, registrationBody: 'ECSA', aliases: ['pr eng civil'] },
  { title: 'Structural Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng / BSc Eng (Civil/Structural) (NQF 8) + structural design experience', minNqf: 8, registrationBody: 'ECSA' },
  { title: 'Electrical Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng / BSc Engineering (Electrical) (NQF 8)', minNqf: 8, registrationBody: 'ECSA' },
  { title: 'Mechanical Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng / BSc Engineering (Mechanical) (NQF 8)', minNqf: 8, registrationBody: 'ECSA' },
  { title: 'Mining Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng / BSc Engineering (Mining) (NQF 8)', minNqf: 8, registrationBody: 'ECSA' },
  { title: 'Chemical / Process Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng / BSc Engineering (Chemical) (NQF 8)', minNqf: 8, registrationBody: 'ECSA', aliases: ['chemical engineer', 'process engineer'] },
  { title: 'Industrial Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng / BTech Industrial Engineering (NQF 7–8)', minNqf: 7, maxNqf: 8, registrationBody: 'ECSA' },
  { title: 'Environmental Engineer', sector: 'Engineering & Construction', typicalQualification: 'Bachelor of Engineering or BSc in Environmental Engineering (NQF 7–8)', minNqf: 7, maxNqf: 8, registrationBody: 'ECSA' },
  { title: 'Engineering Technologist (Civil)', sector: 'Engineering & Construction', typicalQualification: 'Bachelor of Technology or Advanced Diploma in Civil Engineering (NQF 7)', minNqf: 7, registrationBody: 'ECSA' },
  { title: 'Engineering Technologist (Electrical)', sector: 'Engineering & Construction', typicalQualification: 'BTech / Advanced Diploma in Electrical Engineering (NQF 7)', minNqf: 7, registrationBody: 'ECSA' },
  { title: 'Engineering Technologist (Mechanical)', sector: 'Engineering & Construction', typicalQualification: 'BTech / Advanced Diploma in Mechanical Engineering (NQF 7)', minNqf: 7, registrationBody: 'ECSA' },
  { title: 'Engineering Technician (Civil)', sector: 'Engineering & Construction', typicalQualification: 'National Diploma in Civil Engineering (NQF 6)', minNqf: 6, registrationBody: 'ECSA', aliases: ['civil engineering technician'] },
  { title: 'Engineering Technician (Electrical)', sector: 'Engineering & Construction', typicalQualification: 'National Diploma in Electrical Engineering (NQF 6)', minNqf: 6, registrationBody: 'ECSA', aliases: ['electrical engineering technician'] },
  { title: 'Engineering Technician (Mechanical)', sector: 'Engineering & Construction', typicalQualification: 'National Diploma in Mechanical Engineering (NQF 6)', minNqf: 6, registrationBody: 'ECSA', aliases: ['mechanical engineering technician'] },
  { title: 'Structural Technologist', sector: 'Engineering & Construction', typicalQualification: 'BTech / Advanced Diploma in Structural / Civil Engineering (NQF 7)', minNqf: 7, registrationBody: 'ECSA' },
  { title: 'Project Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng / BTech (NQF 7–8) + project experience', minNqf: 7, maxNqf: 8, registrationBody: 'ECSA' },
  { title: 'Commissioning Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng / BTech (NQF 7–8) + commissioning experience', minNqf: 7, maxNqf: 8 },
  { title: 'Maintenance Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng / BTech (NQF 7–8) + maintenance systems experience', minNqf: 7, maxNqf: 8, aliases: ['engineering manager'] },
  { title: 'Reliability Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng / BTech + reliability engineering training or CMRP', minNqf: 7, maxNqf: 8 },
  { title: 'Asset Integrity Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng + integrity / NDT / inspection experience', minNqf: 7, maxNqf: 8 },
  { title: 'Corrosion Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng + corrosion engineering short courses or NACE certification', minNqf: 7, maxNqf: 8 },
  { title: 'Welding Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng + International Welding Engineer (IWE) or equivalent', minNqf: 7, maxNqf: 8 },
  { title: 'NDT Technician', sector: 'Engineering & Construction', typicalQualification: 'Certificate in Non-Destructive Testing (UT, RT, MT, PT) – Level 2 or 3', minNqf: 4, maxNqf: 6, aliases: ['non-destructive testing technician'] },
  { title: 'Power Systems Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng Electrical (NQF 8) + power systems focus', minNqf: 8, registrationBody: 'ECSA' },
  { title: 'Protection Engineer (Electrical)', sector: 'Engineering & Construction', typicalQualification: 'BEng Electrical + protection systems training', minNqf: 7, maxNqf: 8, registrationBody: 'ECSA' },
  { title: 'Building Services Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng Mechanical or Electrical with building services focus', minNqf: 7, maxNqf: 8 },
  { title: 'HVAC Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng Mechanical + HVAC design experience or short courses', minNqf: 7, maxNqf: 8 },
  { title: 'Fire Protection Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng + fire engineering postgraduate or short courses', minNqf: 7, maxNqf: 8 },
  { title: 'Geotechnical Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng Civil + geotechnical postgraduate or experience', minNqf: 8, registrationBody: 'ECSA' },
  { title: 'Water Resources Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng Civil / Environmental with water focus', minNqf: 7, maxNqf: 8, registrationBody: 'ECSA' },
  { title: 'Sanitation Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng Civil / Environmental with sanitation focus', minNqf: 7, maxNqf: 8 },
  { title: 'Traffic Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng Civil + traffic engineering short courses or postgraduate', minNqf: 7, maxNqf: 8 },
  { title: 'Bridge Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng Civil / Structural + bridge design experience', minNqf: 8, registrationBody: 'ECSA' },
  { title: 'Tunnel Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng Mining or Civil + tunnelling experience', minNqf: 8, registrationBody: 'ECSA' },
  { title: 'Metallurgical Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng / BSc Engineering (Metallurgy) (NQF 8)', minNqf: 8, registrationBody: 'ECSA', aliases: ['metallurgist'] },
  { title: 'Process Control Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng + process control / instrumentation experience', minNqf: 7, maxNqf: 8 },
  { title: 'Instrumentation Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng Electrical or Electronic + instrumentation focus', minNqf: 8, registrationBody: 'ECSA' },
  { title: 'Control Systems Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng + control systems / PLC / SCADA experience', minNqf: 7, maxNqf: 8 },
  { title: 'Energy Efficiency Technician', sector: 'Engineering & Construction', typicalQualification: 'National Diploma or Certificate in Energy Efficiency (NQF 5–6)', minNqf: 5, maxNqf: 6 },
  { title: 'Substation Technician', sector: 'Engineering & Construction', typicalQualification: 'National Diploma in Electrical Engineering + substation training (NQF 6)', minNqf: 6 },
  { title: 'Transmission Line Technician', sector: 'Engineering & Construction', typicalQualification: 'Trade or National Diploma + transmission line training', minNqf: 4, maxNqf: 6 },
  { title: 'Quantity Surveyor', sector: 'Engineering & Construction', typicalQualification: 'Bachelor of Science or BTech in Quantity Surveying (NQF 7–8)', minNqf: 7, maxNqf: 8, registrationBody: 'SACQSP', aliases: ['qs', 'prqs'] },
  { title: 'Architect', sector: 'Engineering & Construction', typicalQualification: 'Bachelor of Architecture or Master of Architecture (NQF 7–9)', minNqf: 7, maxNqf: 9, registrationBody: 'SACAP' },
  { title: 'Construction Project Manager', sector: 'Engineering & Construction', typicalQualification: 'Bachelor in Built Environment (Construction Management, QS, Engineering) + experience', minNqf: 7, maxNqf: 8, registrationBody: 'SACPCMP', aliases: ['pr cpm'] },
  { title: 'Town & Regional Planner', sector: 'Engineering & Construction', typicalQualification: 'Bachelor of Town and Regional Planning or equivalent (NQF 7–8)', minNqf: 7, maxNqf: 8, aliases: ['town planner', 'urban planner'] },
  { title: 'Land Surveyor', sector: 'Engineering & Construction', typicalQualification: 'Bachelor of Science in Geomatics / Surveying (NQF 7–8)', minNqf: 7, maxNqf: 8, registrationBody: 'SAGC', aliases: ['geomatics practitioner', 'surveyor'] },
  { title: 'Building Inspector', sector: 'Engineering & Construction', typicalQualification: 'National Diploma in Building or Civil Engineering + experience (NQF 6)', minNqf: 6 },
  { title: 'Architectural Technologist', sector: 'Engineering & Construction', typicalQualification: 'BTech or National Diploma in Architectural Technology (NQF 6–7)', minNqf: 6, maxNqf: 7, registrationBody: 'SACAP' },
  { title: 'Landscape Architect', sector: 'Engineering & Construction', typicalQualification: 'Bachelor of Landscape Architecture (NQF 7–8)', minNqf: 7, maxNqf: 8 },
  { title: 'Urban Designer', sector: 'Engineering & Construction', typicalQualification: 'Bachelor or Master in Urban Design / Planning (NQF 8–9)', minNqf: 8, maxNqf: 9 },
  { title: 'Engineering Surveyor', sector: 'Engineering & Construction', typicalQualification: 'National Diploma or Bachelor in Surveying / Geomatics (NQF 6–7)', minNqf: 6, maxNqf: 7, registrationBody: 'SAGC' },
  { title: 'Geomatics Technician', sector: 'Engineering & Construction', typicalQualification: 'National Diploma in Geomatics or Surveying (NQF 6)', minNqf: 6, registrationBody: 'SAGC' },
  { title: 'Draughtsperson / CAD Technician', sector: 'Engineering & Construction', typicalQualification: 'National Certificate or Diploma in Draughting / CAD (NQF 5–6)', minNqf: 5, maxNqf: 6, aliases: ['draughtsman', 'cad operator', 'autocad technician'] },
  { title: 'BIM Coordinator / Manager', sector: 'Engineering & Construction', typicalQualification: 'Degree or Diploma in Built Environment + BIM software competence (Revit etc.)', minNqf: 6, maxNqf: 7, aliases: ['bim manager'] },
  { title: 'Site Agent / Sub-Agent', sector: 'Engineering & Construction', typicalQualification: 'National Diploma or Bachelor in Civil Engineering / Construction + site experience', minNqf: 6, maxNqf: 7, aliases: ['site agent'] },
  { title: 'Construction Supervisor / Foreman', sector: 'Engineering & Construction', typicalQualification: 'Trade background + supervisory certificate or National Certificate in Supervision of Construction Processes', minNqf: 4, maxNqf: 5, aliases: ['site supervisor', 'foreman'] },
  { title: 'Site Manager', sector: 'Engineering & Construction', typicalQualification: 'National Diploma / Bachelor in Construction Management or Civil Engineering + experience', minNqf: 6, maxNqf: 7 },
  { title: 'Construction Manager', sector: 'Engineering & Construction', typicalQualification: 'Bachelor in Construction Management or equivalent + experience', minNqf: 7, maxNqf: 8, registrationBody: 'SACPCMP', aliases: ['pr cm'] },
  { title: 'Health & Safety Officer (Construction)', sector: 'Engineering & Construction', typicalQualification: 'SAMTRAC, NEBOSH International General Certificate, or National Diploma in Safety Management', minNqf: 5, maxNqf: 6, registrationBody: 'SACPCMP', aliases: ['chso', 'construction safety officer'] },
  { title: 'Safety Coordinator (Construction)', sector: 'Engineering & Construction', typicalQualification: 'SAMTRAC or equivalent + construction experience', minNqf: 4, maxNqf: 5 },
  { title: 'Estimator / Cost Controller', sector: 'Engineering & Construction', typicalQualification: 'National Diploma or Bachelor in Quantity Surveying or Construction Management', minNqf: 6, maxNqf: 7, aliases: ['estimator', 'cost controller'] },
  { title: 'Cost Engineer', sector: 'Engineering & Construction', typicalQualification: 'Bachelor in Engineering or QS + cost engineering experience', minNqf: 7, maxNqf: 8 },
  { title: 'Contracts Administrator', sector: 'Engineering & Construction', typicalQualification: 'National Diploma or Bachelor in Construction / Law / Commerce + contractual experience', minNqf: 6, maxNqf: 7 },
  { title: 'Document Controller', sector: 'Engineering & Construction', typicalQualification: 'Matric + Certificate in Document Control or on-the-job competence', minNqf: 4, maxNqf: 5 },
  { title: 'Construction Planner / Scheduler', sector: 'Engineering & Construction', typicalQualification: 'National Diploma / Bachelor + Primavera P6 or MS Project competence', minNqf: 6, maxNqf: 7, aliases: ['project planner', 'scheduler'] },
  { title: 'Project Controls Specialist', sector: 'Engineering & Construction', typicalQualification: 'Bachelor in Built Environment or Engineering + project controls experience', minNqf: 7 },
  { title: 'Quality Assurance Manager (Construction)', sector: 'Engineering & Construction', typicalQualification: 'National Diploma / Bachelor + quality management systems experience (ISO)', minNqf: 6, maxNqf: 7, aliases: ['qa manager'] },
  { title: 'Quality Controller (Construction)', sector: 'Engineering & Construction', typicalQualification: 'Certificate in Quality Control or National Diploma + site experience', minNqf: 4, maxNqf: 6, aliases: ['qc inspector', 'quality control inspector'] },
  { title: 'Materials Technician / Laboratory Technician (Civil)', sector: 'Engineering & Construction', typicalQualification: 'National Diploma in Civil Engineering or Certificate in Concrete / Materials Testing', minNqf: 5, maxNqf: 6 },
  { title: 'Concrete Technologist', sector: 'Engineering & Construction', typicalQualification: 'National Diploma or Certificate in Concrete Technology', minNqf: 5, maxNqf: 6 },
  { title: 'Environmental Control Officer (Construction)', sector: 'Engineering & Construction', typicalQualification: 'Bachelor or National Diploma in Environmental Management / Science', minNqf: 6, maxNqf: 7, aliases: ['eco'] },
  { title: 'Community Liaison Officer (Projects)', sector: 'Engineering & Construction', typicalQualification: 'Matric + community engagement experience or Certificate in Community Development', minNqf: 4, maxNqf: 5, aliases: ['clo'] },
  { title: 'Site Administrator', sector: 'Engineering & Construction', typicalQualification: 'Matric + Certificate in Business Administration or construction admin experience', minNqf: 4, maxNqf: 5 },
  { title: 'Setting-Out Engineer', sector: 'Engineering & Construction', typicalQualification: 'National Diploma in Surveying or Civil Engineering + instrument competence', minNqf: 6 },
  { title: 'Lifting Supervisor (Rigging)', sector: 'Engineering & Construction', typicalQualification: 'Certificate of Competence in Crane Supervision + experience', minNqf: 4, maxNqf: 5 },
  { title: 'Scaffolding Inspector', sector: 'Engineering & Construction', typicalQualification: 'Certificate of Competence in Scaffolding Supervision', minNqf: 4, maxNqf: 5 },
  { title: 'Formwork Supervisor', sector: 'Engineering & Construction', typicalQualification: 'Trade or Skills Programme background + supervisory experience', minNqf: 3, maxNqf: 4 },
  { title: 'Steel Fixer', sector: 'Engineering & Construction', typicalQualification: 'Skills Programme: Steel Fixing', minNqf: 2, maxNqf: 4 },
  { title: 'Pipe Fitter', sector: 'Engineering & Construction', typicalQualification: 'Trade Test or Skills Programme in Pipe Fitting', minNqf: 3, maxNqf: 4 },
  { title: 'Piling Supervisor', sector: 'Engineering & Construction', typicalQualification: 'Experience in piling operations + relevant tickets', minNqf: 3, maxNqf: 4 },
  { title: 'Earthworks Supervisor', sector: 'Engineering & Construction', typicalQualification: 'Experience in earthworks + operator or supervisory competence', minNqf: 3, maxNqf: 4 },
  { title: 'Demolition Supervisor', sector: 'Engineering & Construction', typicalQualification: 'Experience + demolition-related competence certificates', minNqf: 3, maxNqf: 4 },
  { title: 'Temporary Works Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng Structural / Civil + temporary works design experience', minNqf: 8, registrationBody: 'ECSA' },
  { title: 'Facade Engineer', sector: 'Engineering & Construction', typicalQualification: 'BEng Structural or Architectural Engineering + facade experience', minNqf: 8 },
  { title: 'Acoustic Engineer', sector: 'Engineering & Construction', typicalQualification: 'Bachelor in Engineering or Acoustics + acoustic design experience', minNqf: 7, maxNqf: 8 },
  { title: 'Claims Consultant', sector: 'Engineering & Construction', typicalQualification: 'Bachelor in QS, Construction Management or Law + claims experience', minNqf: 7, maxNqf: 8 },
  { title: 'Stakeholder Manager (Infrastructure)', sector: 'Engineering & Construction', typicalQualification: "Bachelor's degree + stakeholder engagement experience", minNqf: 7 },
  { title: 'Land Acquisition Officer', sector: 'Engineering & Construction', typicalQualification: "Bachelor's degree (Law, Planning or related) + property experience", minNqf: 7 },
  { title: 'Wayleave Officer', sector: 'Engineering & Construction', typicalQualification: 'Experience in wayleave applications + municipal process knowledge', minNqf: 4, maxNqf: 6 },
  { title: 'Utility Coordinator', sector: 'Engineering & Construction', typicalQualification: 'Experience in utility coordination on construction projects', minNqf: 4, maxNqf: 6 },
  { title: 'Traffic Accommodation Specialist', sector: 'Engineering & Construction', typicalQualification: 'Experience + traffic management training', minNqf: 4, maxNqf: 5 },

  // =========================================================================
  // 3. TRADES (85 unique entries; Industrial Electrician deduplicated)
  // =========================================================================
  { title: 'Electrician', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Electrician (NQF 4) + Red Seal Trade Test', minNqf: 4, aliases: ['artisan electrician', 'red seal electrician', 'wireman'] },
  { title: 'Industrial Electrician', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Electrician (NQF 4) + industrial endorsement / experience + Red Seal Trade Test', minNqf: 4, aliases: ['plant electrician'] },
  { title: 'Domestic Electrician', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Electrician (NQF 4) + Trade Test', minNqf: 4 },
  { title: 'Maintenance Electrician', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Electrician (NQF 4) + Trade Test', minNqf: 4 },
  { title: 'Millwright', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Millwright (NQF 4) + Red Seal Trade Test', minNqf: 4, aliases: ['artisan millwright'] },
  { title: 'Fitter and Turner', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Fitter and Turner (NQF 4) + Red Seal Trade Test', minNqf: 4, aliases: ['artisan fitter', 'fitter & turner'] },
  { title: 'Mechanical Fitter', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Mechanical Fitter (NQF 4) + Trade Test', minNqf: 4 },
  { title: 'Boilermaker', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Boilermaker (NQF 4) + Red Seal Trade Test', minNqf: 4, aliases: ['artisan boilermaker'] },
  { title: 'Welder', sector: 'Trades', typicalQualification: 'National Certificate: Welding Application and Practice (NQF 2–4) + Trade Test', minNqf: 2, maxNqf: 4, aliases: ['coded welder', 'artisan welder'] },
  { title: 'Toolmaker', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Toolmaker (NQF 4) + Red Seal Trade Test', minNqf: 4 },
  { title: 'Instrument Mechanician', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Instrument Mechanician (NQF 4) + Red Seal Trade Test', minNqf: 4, aliases: ['c&i technician'] },
  { title: 'Auto Electrician', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Automotive Electrician (NQF 4) + Trade Test', minNqf: 4, aliases: ['automotive electrician'] },
  { title: 'Diesel Mechanic', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Diesel Mechanic (NQF 4) + Red Seal Trade Test', minNqf: 4, aliases: ['heavy vehicle mechanic', 'artisan diesel mechanic'] },
  { title: 'Motor Mechanic', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Automotive Motor Mechanic (NQF 4) + Trade Test', minNqf: 4, aliases: ['auto technician', 'automotive mechanic'] },
  { title: 'Electrical Fitter', sector: 'Trades', typicalQualification: 'Trade Test in Electrical Fitting or equivalent occupational certificate (NQF 4)', minNqf: 4 },
  { title: 'Armature Winder', sector: 'Trades', typicalQualification: 'Trade Test: Armature Winding (NQF 4)', minNqf: 4 },
  { title: 'Cable Jointer', sector: 'Trades', typicalQualification: 'Skills Programme or Trade-related certificate in Cable Jointing', minNqf: 3, maxNqf: 4 },
  { title: 'High Voltage Electrician', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Electrician + HV switching authorisation', minNqf: 4, maxNqf: 5, aliases: ['hv electrician'] },
  { title: 'Solar PV Installer / Technician', sector: 'Trades', typicalQualification: 'Skills Programme: Solar Photovoltaic Systems + SAPVIA or equivalent certification', minNqf: 4, aliases: ['solar technician', 'pv installer'] },
  { title: 'Heat Pump Technician', sector: 'Trades', typicalQualification: 'Certificate in Heat Pump Installation and Maintenance', minNqf: 4 },
  { title: 'Gas Installer (LPG)', sector: 'Trades', typicalQualification: 'National Certificate in Gas Installation (LPG) + registration', minNqf: 4, aliases: ['lpg gas installer'] },
  { title: 'Air Conditioning Technician', sector: 'Trades', typicalQualification: 'National Certificate or Trade Test in Air Conditioning and Refrigeration', minNqf: 4, aliases: ['air-conditioning & refrigeration mechanic', 'hvac technician'] },
  { title: 'Refrigeration Mechanic', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Refrigeration Mechanic (NQF 4) + Red Seal Trade Test', minNqf: 4, aliases: ['air-conditioning mechanic'] },
  { title: 'Boiler Operator', sector: 'Trades', typicalQualification: 'Certificate of Competency: Boiler Operation', minNqf: 3, maxNqf: 4 },
  { title: 'Steam Fitter', sector: 'Trades', typicalQualification: 'Trade Test or Skills Programme in Steam Fitting', minNqf: 4 },
  { title: 'Pipe Fitter (Industrial)', sector: 'Trades', typicalQualification: 'Trade Test or National Certificate in Pipe Fitting', minNqf: 4 },
  { title: 'Rigger & Slinger', sector: 'Trades', typicalQualification: 'National Certificate: Rigging or Red Seal Trade Test + rigger competence', minNqf: 4, aliases: ['rigger', 'crane rigger'] },
  { title: 'Scaffolder', sector: 'Trades', typicalQualification: 'Skills Programme: Scaffolding + Certificate of Competence', minNqf: 2, maxNqf: 4 },
  { title: 'Formwork Carpenter', sector: 'Trades', typicalQualification: 'Trade Test: Carpentry or Skills Programme in Formwork', minNqf: 3, maxNqf: 4, aliases: ['carpenter', 'joiner'] },
  { title: 'Steel Fixer / Reinforcing Worker', sector: 'Trades', typicalQualification: 'Skills Programme: Steel Fixing / Reinforcing', minNqf: 2, maxNqf: 4 },
  { title: 'Concrete Worker', sector: 'Trades', typicalQualification: 'Skills Programme: Concrete Operations', minNqf: 2, maxNqf: 3 },
  { title: 'Road Worker / Civil Construction Worker', sector: 'Trades', typicalQualification: 'Skills Programme under CETA civil construction', minNqf: 2, maxNqf: 3 },
  { title: 'Asphalt Worker', sector: 'Trades', typicalQualification: 'Skills Programme: Asphalt Surfacing', minNqf: 2, maxNqf: 3 },
  { title: 'Tiler', sector: 'Trades', typicalQualification: 'Skills Programme: Wall and Floor Tiling', minNqf: 2, maxNqf: 4 },
  { title: 'Carpet / Flooring Installer', sector: 'Trades', typicalQualification: 'Skills Programme: Floor Covering Installation', minNqf: 2, maxNqf: 4 },
  { title: 'Ceiling Installer', sector: 'Trades', typicalQualification: 'Skills Programme: Ceiling Installation', minNqf: 2, maxNqf: 4 },
  { title: 'Drywall Partitioner', sector: 'Trades', typicalQualification: 'Skills Programme: Drywall and Partitioning', minNqf: 2, maxNqf: 4 },
  { title: 'Aluminium Fabricator', sector: 'Trades', typicalQualification: 'Skills Programme or Trade-related certificate in Aluminium Fabrication', minNqf: 3, maxNqf: 4 },
  { title: 'Signage Installer', sector: 'Trades', typicalQualification: 'Skills Programme: Signage Installation', minNqf: 2, maxNqf: 3 },
  { title: 'Pest Control Operator', sector: 'Trades', typicalQualification: 'Certificate in Pest Control + Department of Agriculture registration', minNqf: 4 },
  { title: 'Pool Technician', sector: 'Trades', typicalQualification: 'Certificate in Pool Maintenance or equivalent experience-based competence', minNqf: 3, maxNqf: 4 },
  { title: 'Appliance Repair Technician', sector: 'Trades', typicalQualification: 'Certificate in Domestic Appliance Repair', minNqf: 3, maxNqf: 4 },
  { title: 'Cellphone / Electronics Repair Technician', sector: 'Trades', typicalQualification: 'Certificate in Electronics or Cellular Repair', minNqf: 3, maxNqf: 4 },
  { title: 'Patternmaker', sector: 'Trades', typicalQualification: 'Trade Test: Patternmaking (NQF 4)', minNqf: 4 },
  { title: 'Moulder (Foundry)', sector: 'Trades', typicalQualification: 'Trade Test or Skills Programme in Foundry Moulding', minNqf: 3, maxNqf: 4 },
  { title: 'Foundry Worker / Melter', sector: 'Trades', typicalQualification: 'Skills Programme: Foundry Operations', minNqf: 2, maxNqf: 3 },
  { title: 'Automotive Body Repairer / Panel Beater', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Automotive Body Repairer (NQF 4) + Trade Test', minNqf: 4, aliases: ['panel beater'] },
  { title: 'Spray Painter (Automotive)', sector: 'Trades', typicalQualification: 'National Certificate or Trade Test in Automotive Spray Painting', minNqf: 4, aliases: ['spray painter'] },
  { title: 'Glazier', sector: 'Trades', typicalQualification: 'Skills Programme: Glazing', minNqf: 2, maxNqf: 4 },
  { title: 'Locksmith', sector: 'Trades', typicalQualification: 'Certificate in Locksmithing', minNqf: 3, maxNqf: 4 },
  { title: 'Upholsterer', sector: 'Trades', typicalQualification: 'Skills Programme: Upholstery', minNqf: 2, maxNqf: 4 },
  { title: 'Cabinet Maker', sector: 'Trades', typicalQualification: 'Trade Test: Cabinet Making / Wood Machining (NQF 4)', minNqf: 4, aliases: ['carpenter', 'joiner'] },
  { title: 'Signwriter', sector: 'Trades', typicalQualification: 'Skills Programme: Sign Writing', minNqf: 2, maxNqf: 4 },
  { title: 'Wind Turbine Technician', sector: 'Trades', typicalQualification: 'Specialised manufacturer training + electrical or mechanical trade background', minNqf: 4, maxNqf: 6 },
  { title: 'Instrumentation Technician', sector: 'Trades', typicalQualification: 'National Diploma in Instrumentation (NQF 6) or Trade Test: Instrument Mechanician (NQF 4)', minNqf: 4, maxNqf: 6 },
  { title: 'Mechatronics Technician', sector: 'Trades', typicalQualification: 'National Diploma in Mechatronics (NQF 6) or Occupational Certificate', minNqf: 4, maxNqf: 6 },
  { title: 'CNC Machine Operator / Programmer', sector: 'Trades', typicalQualification: 'Certificate in CNC Programming and Operation', minNqf: 3, maxNqf: 5, aliases: ['cnc operator', 'cnc programmer'] },
  { title: 'Tool & Die Maker', sector: 'Trades', typicalQualification: 'Trade Test: Tool and Die Making (NQF 4)', minNqf: 4 },
  { title: 'Lift Mechanic', sector: 'Trades', typicalQualification: 'Trade Test: Lift Mechanic or specialised lift maintenance certificate (NQF 4)', minNqf: 4 },
  { title: 'Fire Detection / Suppression Technician', sector: 'Trades', typicalQualification: 'Certificate in Fire Detection and Suppression Systems', minNqf: 4 },
  { title: 'Security Systems Installer', sector: 'Trades', typicalQualification: 'Certificate in Electronic Security Systems Installation', minNqf: 4 },
  { title: 'Pneumatic Fitter', sector: 'Trades', typicalQualification: 'Skills Programme in Pneumatics', minNqf: 3, maxNqf: 4 },
  { title: 'Hydraulic Fitter', sector: 'Trades', typicalQualification: 'Skills Programme or Trade-related certificate in Hydraulics', minNqf: 3, maxNqf: 4 },
  { title: 'Gearbox Technician', sector: 'Trades', typicalQualification: 'Trade background + specialised gearbox training', minNqf: 4 },
  { title: 'Conveyor Belt Technician', sector: 'Trades', typicalQualification: 'Skills Programme or experience-based competence in conveyor systems', minNqf: 3, maxNqf: 4 },
  { title: 'Compressor Technician', sector: 'Trades', typicalQualification: 'Trade or Certificate in Compressor Maintenance', minNqf: 4 },
  { title: 'Pump Technician', sector: 'Trades', typicalQualification: 'Trade or Certificate in Pump Maintenance', minNqf: 4 },
  { title: 'Transformer Technician', sector: 'Trades', typicalQualification: 'Specialised training in transformer maintenance + electrical trade', minNqf: 4, maxNqf: 5 },
  { title: 'Generator Technician', sector: 'Trades', typicalQualification: 'Trade (Electrician or Diesel Mechanic) + generator specialist training', minNqf: 4 },
  { title: 'Fibre Optic Technician', sector: 'Trades', typicalQualification: 'Certificate in Fibre Optic Installation and Splicing', minNqf: 4, aliases: ['fibre splicer'] },
  { title: 'Switchgear Technician', sector: 'Trades', typicalQualification: 'Specialised training in medium/high voltage switchgear', minNqf: 4, maxNqf: 5 },
  { title: 'CCTV Technician', sector: 'Trades', typicalQualification: 'Certificate in CCTV Installation', minNqf: 3, maxNqf: 4 },
  { title: 'Data Cabling Technician', sector: 'Trades', typicalQualification: 'Certificate in Data Cabling (Copper & Fibre)', minNqf: 3, maxNqf: 4 },
  { title: 'Fire Alarm Technician', sector: 'Trades', typicalQualification: 'Certificate in Fire Alarm Systems', minNqf: 3, maxNqf: 4 },
  { title: 'Access Control Technician', sector: 'Trades', typicalQualification: 'Certificate in Access Control Systems', minNqf: 3, maxNqf: 4 },
  { title: 'Insulation Installer', sector: 'Trades', typicalQualification: 'Skills Programme: Thermal Insulation', minNqf: 2, maxNqf: 4 },
  { title: 'Sprinkler Fitter', sector: 'Trades', typicalQualification: 'Trade or Skills Programme in Fire Sprinkler Installation', minNqf: 3, maxNqf: 4 },
  { title: 'Suspended Ceiling Installer', sector: 'Trades', typicalQualification: 'Skills Programme: Suspended Ceilings', minNqf: 2, maxNqf: 4 },
  { title: 'Drywall Installer', sector: 'Trades', typicalQualification: 'Skills Programme: Drywall Installation', minNqf: 2, maxNqf: 4 },
  { title: 'Kitchen Installer', sector: 'Trades', typicalQualification: 'Skills Programme or experience-based competence in kitchen installation', minNqf: 2, maxNqf: 4 },
  { title: 'Shopfitter', sector: 'Trades', typicalQualification: 'Trade Test or Skills Programme in Shopfitting', minNqf: 3, maxNqf: 4 },
  { title: 'Solar Geyser Installer', sector: 'Trades', typicalQualification: 'Certificate in Solar Water Heating Installation', minNqf: 3, maxNqf: 4 },
  { title: 'Bathroom Installer', sector: 'Trades', typicalQualification: 'Skills Programme or experience-based competence', minNqf: 2, maxNqf: 4 },
  { title: 'Borehole Technician', sector: 'Trades', typicalQualification: 'Certificate in Borehole Pump Installation and Maintenance', minNqf: 3, maxNqf: 4 },
  { title: 'Rainwater Harvesting Installer', sector: 'Trades', typicalQualification: 'Skills Programme in Rainwater Harvesting Systems', minNqf: 2, maxNqf: 4 },
  // Key additional QCTO/NAMB Red Seal trades explicitly named in SA Qualifications Guide
  { title: 'Plumber', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Plumber (NQF 4) + Red Seal Trade Test', minNqf: 4, aliases: ['artisan plumber'] },
  { title: 'Bricklayer', sector: 'Trades', typicalQualification: 'National Occupational Certificate: Bricklayer (NQF 4) + Red Seal Trade Test', minNqf: 4, aliases: ['mason'] },
  { title: 'Hairdresser', sector: 'Trades', typicalQualification: 'Occupational Certificate: Hairdresser (NQF 4) + Trade Test', minNqf: 4 },
  { title: 'Goldsmith / Jeweller', sector: 'Trades', typicalQualification: 'Occupational Certificate / Trade Test: Goldsmith (NQF 4)', minNqf: 4, aliases: ['goldsmith', 'jeweller'] },

  // =========================================================================
  // 4. IT (67 entries)
  // =========================================================================
  { title: 'Software Developer / Engineer', sector: 'IT', typicalQualification: 'Bachelor of Science in Computer Science or Information Technology (NQF 7–8), or National Diploma in IT (NQF 6) + portfolio', minNqf: 6, maxNqf: 8, aliases: ['software engineer', 'programmer', 'coder'] },
  { title: 'Full-Stack Developer', sector: 'IT', typicalQualification: 'BSc / National Diploma in IT or Computer Science (NQF 6–7) + full-stack experience (e.g. React + Node / .NET)', minNqf: 6, maxNqf: 7 },
  { title: 'Front-End Developer', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in IT / Multimedia + modern front-end frameworks (React, Angular, Vue)', minNqf: 6, maxNqf: 7, aliases: ['frontend developer'] },
  { title: 'Back-End Developer', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in IT or Computer Science + server-side languages (Java, C#, Python, Go)', minNqf: 6, maxNqf: 7, aliases: ['backend developer'] },
  { title: 'Mobile Developer (Android / iOS)', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in IT + native or cross-platform mobile experience', minNqf: 6, maxNqf: 7 },
  { title: 'DevOps Engineer', sector: 'IT', typicalQualification: 'Bachelor or National Diploma in IT / Computer Science + CI/CD, container and cloud experience', minNqf: 6, maxNqf: 7 },
  { title: 'Site Reliability Engineer (SRE)', sector: 'IT', typicalQualification: 'Bachelor in Computer Science or IT + reliability / production engineering experience', minNqf: 7 },
  { title: 'Platform Engineer', sector: 'IT', typicalQualification: 'Bachelor in IT / Computer Science + platform and infrastructure-as-code experience', minNqf: 7 },
  { title: 'QA / Test Automation Engineer', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in IT + test automation tools (Selenium, Cypress, Playwright)', minNqf: 6, maxNqf: 7, aliases: ['qa engineer', 'automation tester'] },
  { title: 'Test Manager', sector: 'IT', typicalQualification: 'Bachelor in IT or related + test management experience and ISTQB Advanced or equivalent', minNqf: 7 },
  { title: 'Solutions Architect', sector: 'IT', typicalQualification: 'Bachelor in IT / Computer Science + extensive solution design experience', minNqf: 7, maxNqf: 8 },
  { title: 'Enterprise Architect', sector: 'IT', typicalQualification: 'Bachelor or Honours in IT / Computer Science + TOGAF or equivalent + senior experience', minNqf: 7, maxNqf: 8 },
  { title: 'Cloud Architect / Cloud Engineer', sector: 'IT', typicalQualification: 'Bachelor in IT / Computer Science + AWS, Azure or GCP Professional-level certifications', minNqf: 7 },
  { title: 'Kubernetes Administrator', sector: 'IT', typicalQualification: 'Experience with Kubernetes + Certified Kubernetes Administrator (CKA) preferred', minNqf: 6, maxNqf: 7 },
  { title: 'Terraform / IaC Specialist', sector: 'IT', typicalQualification: 'Experience with Terraform / CloudFormation + infrastructure-as-code practices', minNqf: 6, maxNqf: 7 },
  { title: 'SAP Consultant / Functional Consultant', sector: 'IT', typicalQualification: "Bachelor's degree (NQF 7) + SAP certification in relevant module", minNqf: 7, aliases: ['sap consultant'] },
  { title: 'Salesforce Administrator / Developer', sector: 'IT', typicalQualification: 'Salesforce Administrator or Developer certification + experience', minNqf: 5, maxNqf: 7 },
  { title: 'RPA Developer', sector: 'IT', typicalQualification: 'Certificate in RPA (UiPath, Automation Anywhere or Blue Prism) + process knowledge', minNqf: 5, maxNqf: 7 },
  { title: 'Low-Code / No-Code Developer', sector: 'IT', typicalQualification: 'Certificate or experience on platforms such as Power Apps, OutSystems or Mendix', minNqf: 5, maxNqf: 7 },
  { title: 'Integration Specialist', sector: 'IT', typicalQualification: 'Bachelor in IT + experience with integration platforms (MuleSoft, Boomi, Azure Integration)', minNqf: 7 },
  { title: 'API Developer', sector: 'IT', typicalQualification: 'Bachelor or National Diploma in IT + API design and development experience', minNqf: 6, maxNqf: 7 },
  { title: 'Game Developer', sector: 'IT', typicalQualification: 'Bachelor or National Diploma in Computer Science / Game Development + portfolio', minNqf: 6, maxNqf: 7 },
  { title: 'Blockchain Developer', sector: 'IT', typicalQualification: 'Bachelor in Computer Science or IT + blockchain development experience', minNqf: 7 },
  { title: 'Smart Contract Developer', sector: 'IT', typicalQualification: 'Experience with Solidity or equivalent + blockchain platform knowledge', minNqf: 6, maxNqf: 7 },
  { title: 'Data Scientist', sector: 'IT', typicalQualification: "Bachelor or Master's in Computer Science, Statistics, Mathematics or Data Science (NQF 7–9)", minNqf: 7, maxNqf: 9 },
  { title: 'Data Engineer', sector: 'IT', typicalQualification: 'Bachelor in Computer Science or IT + data pipeline and warehouse experience', minNqf: 7 },
  { title: 'Data Analyst / BI Analyst', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in IT, Statistics or related + SQL, Power BI or Tableau', minNqf: 6, maxNqf: 7, aliases: ['data analyst', 'bi analyst'] },
  { title: 'Business Intelligence Developer', sector: 'IT', typicalQualification: 'Bachelor or National Diploma in IT + SSIS / Power BI / Tableau experience', minNqf: 6, maxNqf: 7, aliases: ['bi developer'] },
  { title: 'Analytics Engineer', sector: 'IT', typicalQualification: 'Bachelor in IT / Data + dbt, SQL and analytics engineering practices', minNqf: 7 },
  { title: 'Machine Learning Engineer / AI Specialist', sector: 'IT', typicalQualification: "Bachelor or Master's in Computer Science, Data Science or related + ML experience (NQF 7–9)", minNqf: 7, maxNqf: 9, aliases: ['ml engineer', 'ai engineer'] },
  { title: 'MLOps Engineer', sector: 'IT', typicalQualification: 'Bachelor in Computer Science or IT + ML + DevOps / platform experience', minNqf: 7 },
  { title: 'Computer Vision Engineer', sector: 'IT', typicalQualification: "Bachelor or Master's in Computer Science or related + computer vision experience", minNqf: 7, maxNqf: 9 },
  { title: 'NLP / AI Language Engineer', sector: 'IT', typicalQualification: "Bachelor or Master's in Computer Science, Computational Linguistics or related", minNqf: 7, maxNqf: 9 },
  { title: 'ETL Developer', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in IT + ETL tool experience (SSIS, Informatica, Talend)', minNqf: 6, maxNqf: 7 },
  { title: 'Data Warehouse Specialist', sector: 'IT', typicalQualification: 'Bachelor in IT or related + dimensional modelling and warehouse experience', minNqf: 7 },
  { title: 'Cybersecurity Analyst / Specialist', sector: 'IT', typicalQualification: 'Bachelor or National Diploma in IT / Information Security + CompTIA Security+, CEH or equivalent', minNqf: 6, maxNqf: 7, aliases: ['cybersecurity analyst', 'infosec analyst'] },
  { title: 'Cloud Security Engineer', sector: 'IT', typicalQualification: 'Bachelor in IT + cloud security certifications (AWS / Azure Security)', minNqf: 7 },
  { title: 'SOC Analyst', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in IT + security operations experience', minNqf: 6, maxNqf: 7 },
  { title: 'Penetration Tester / Ethical Hacker', sector: 'IT', typicalQualification: 'Relevant degree or diploma + OSCP, CEH or equivalent practical certification', minNqf: 6, maxNqf: 7, aliases: ['pentester', 'ethical hacker'] },
  { title: 'Information Security Manager', sector: 'IT', typicalQualification: 'Bachelor in IT / Information Security + CISSP, CISM or equivalent', minNqf: 7, maxNqf: 8, aliases: ['ciso'] },
  { title: 'GRC Analyst (Governance Risk Compliance)', sector: 'IT', typicalQualification: 'Bachelor in IT, Risk or related + GRC framework knowledge', minNqf: 7, aliases: ['it grc analyst'] },
  { title: 'Network Engineer / Administrator', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in IT + Cisco CCNA / CCNP or equivalent', minNqf: 6, maxNqf: 7, aliases: ['network engineer', 'network admin'] },
  { title: 'Systems Administrator', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in IT, or strong Microsoft / Linux certifications', minNqf: 6, maxNqf: 7, aliases: ['sysadmin'] },
  { title: 'Systems Engineer', sector: 'IT', typicalQualification: 'Bachelor or National Diploma in IT + systems design and implementation experience', minNqf: 6, maxNqf: 7 },
  { title: 'Database Administrator (DBA)', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in IT + Oracle, SQL Server or PostgreSQL experience', minNqf: 6, maxNqf: 7, aliases: ['dba'] },
  { title: 'IT Support Technician / Helpdesk', sector: 'IT', typicalQualification: 'Matric + CompTIA A+ or Microsoft Modern Desktop Administrator, or National Certificate in IT Support', minNqf: 4, maxNqf: 6, aliases: ['helpdesk', 'desktop support', 'tier 1 support'] },
  { title: 'Technical Support Engineer', sector: 'IT', typicalQualification: 'National Diploma in IT + product or vendor-specific knowledge', minNqf: 6 },
  { title: 'Application Support Analyst', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in IT + application support experience', minNqf: 6, maxNqf: 7 },
  { title: 'IT Service Desk Manager', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in IT + ITIL Foundation + supervisory experience', minNqf: 6, maxNqf: 7 },
  { title: 'Change Manager (IT)', sector: 'IT', typicalQualification: 'ITIL Foundation or Change Management certification + experience', minNqf: 6, maxNqf: 7 },
  { title: 'Configuration Manager', sector: 'IT', typicalQualification: 'Experience with configuration management tools and ITIL practices', minNqf: 6, maxNqf: 7 },
  { title: 'IT Business Analyst', sector: 'IT', typicalQualification: 'Bachelor in IT, Business or related + business analysis training (BABOK awareness useful)', minNqf: 7 },
  { title: 'Business Systems Analyst', sector: 'IT', typicalQualification: 'Bachelor in IT or Commerce + systems analysis experience', minNqf: 7 },
  { title: 'IT Project Manager', sector: 'IT', typicalQualification: 'Bachelor in IT or related + PMP, PRINCE2 or Agile project management certification', minNqf: 7 },
  { title: 'Scrum Master / Agile Coach', sector: 'IT', typicalQualification: 'Certified Scrum Master (CSM) or equivalent + Agile team experience', minNqf: 6, maxNqf: 7, aliases: ['scrum master', 'agile coach'] },
  { title: 'Product Owner (IT)', sector: 'IT', typicalQualification: 'Experience in product ownership + domain knowledge; CSPO useful', minNqf: 6, maxNqf: 7, aliases: ['product owner'] },
  { title: 'UX / UI Designer', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in Design, Multimedia or HCI + portfolio', minNqf: 6, maxNqf: 7, aliases: ['ui/ux designer', 'product designer'] },
  { title: 'Technical Writer', sector: 'IT', typicalQualification: 'Bachelor in Communication, IT or related + technical writing experience', minNqf: 7 },
  { title: 'ICT Trainer / Facilitator', sector: 'IT', typicalQualification: 'Relevant IT qualification + ETDP SETA Assessor or Facilitator certification preferred', minNqf: 5, maxNqf: 7 },
  { title: 'GIS Specialist / Technician', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in Geomatics, GIS or Geography', minNqf: 6, maxNqf: 7, aliases: ['gis analyst'] },
  { title: 'Telecoms Technician / Engineer', sector: 'IT', typicalQualification: 'National Diploma in Telecommunications or Electrical Engineering + vendor training', minNqf: 6, maxNqf: 8 },
  { title: 'VoIP / Unified Communications Specialist', sector: 'IT', typicalQualification: 'Certificate or experience in VoIP / UC platforms (Microsoft Teams, Cisco, Avaya)', minNqf: 5, maxNqf: 7 },
  { title: 'IT Procurement Specialist', sector: 'IT', typicalQualification: 'National Diploma or Bachelor in IT or Supply Chain + IT procurement experience', minNqf: 6, maxNqf: 7 },
  { title: 'Vendor Manager (IT)', sector: 'IT', typicalQualification: 'Experience in IT vendor management + commercial awareness', minNqf: 6, maxNqf: 7 },
  { title: 'Software Asset Manager', sector: 'IT', typicalQualification: 'Experience with software asset management tools and licensing models', minNqf: 6, maxNqf: 7 },
  { title: 'FinOps Analyst', sector: 'IT', typicalQualification: 'Experience with cloud cost management tools + FinOps Foundation training useful', minNqf: 6, maxNqf: 7 },
  { title: 'Observability Engineer', sector: 'IT', typicalQualification: 'Experience with Prometheus, Grafana, ELK or equivalent observability stacks', minNqf: 6, maxNqf: 7 },

  // =========================================================================
  // 5. BUSINESS & LAW (64 unique entries; SDF merged)
  // =========================================================================
  { title: 'Attorney', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8) + Practical Vocational Training (articles) + admission as Legal Practitioner', minNqf: 8, registrationBody: 'LPC', aliases: ['lawyer', 'admitted attorney'] },
  { title: 'Advocate', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8) + pupillage + admission to the Bar', minNqf: 8, registrationBody: 'LPC', aliases: ['counsel'] },
  { title: 'Candidate Attorney / Legal Practitioner Candidate', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8)', minNqf: 8, registrationBody: 'LPC', aliases: ['candidate attorney'] },
  { title: 'In-house Legal Advisor / Corporate Counsel', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8) or BCom Law (NQF 7–8) + relevant experience', minNqf: 7, maxNqf: 8, aliases: ['legal advisor', 'corporate counsel'] },
  { title: 'Commercial Attorney', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8) + commercial law experience', minNqf: 8, registrationBody: 'LPC' },
  { title: 'Litigation Attorney', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8) + litigation experience', minNqf: 8, registrationBody: 'LPC' },
  { title: 'Family Law Attorney', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8) + family law experience', minNqf: 8, registrationBody: 'LPC' },
  { title: 'Property Attorney / Conveyancer', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8) + conveyancing examination and admission', minNqf: 8, registrationBody: 'LPC', aliases: ['conveyancer'] },
  { title: 'Labour Law Specialist', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8) or degree in Labour Relations / HR + labour law focus', minNqf: 7, maxNqf: 8 },
  { title: 'Intellectual Property Attorney', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8) + IP experience or patent examination (for patent attorneys)', minNqf: 8, registrationBody: 'LPC' },
  { title: 'Tax Attorney', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8) + tax law experience or postgraduate tax qualification', minNqf: 8, registrationBody: 'LPC' },
  { title: 'Paralegal / Legal Assistant', sector: 'Business & Law', typicalQualification: 'Higher Certificate or Diploma in Paralegal Studies or Law (NQF 5–6)', minNqf: 5, maxNqf: 6, aliases: ['paralegal', 'legal assistant'] },
  { title: 'Legal Secretary / Court Clerk', sector: 'Business & Law', typicalQualification: 'National Certificate or Diploma in Legal Secretarial Practice or Matric + experience', minNqf: 4, maxNqf: 6, aliases: ['legal secretary', 'court clerk'] },
  { title: 'Legal Researcher', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8) or Bachelor of Laws / Bachelor of Arts with law majors', minNqf: 7, maxNqf: 8 },
  { title: 'Compliance Officer', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce, Law or related (NQF 7) + compliance certification (e.g. CISA, CPrac)', minNqf: 7, maxNqf: 8 },
  { title: 'Compliance Analyst', sector: 'Business & Law', typicalQualification: "Bachelor's degree in Law, Commerce or Risk (NQF 7) + compliance experience", minNqf: 7 },
  { title: 'AML Analyst', sector: 'Business & Law', typicalQualification: "Bachelor's degree + Anti-Money Laundering training or CAMS", minNqf: 7 },
  { title: 'Data Protection Officer / Information Officer (POPIA)', sector: 'Business & Law', typicalQualification: "Bachelor's degree + POPIA / data protection training", minNqf: 7, aliases: ['popia officer', 'dpo', 'information officer'] },
  { title: 'Company Secretary', sector: 'Business & Law', typicalQualification: "Bachelor's degree + Chartered Governance Institute of Southern Africa (CGISA) qualification or equivalent", minNqf: 7, maxNqf: 8, registrationBody: 'CGISA' },
  { title: 'Company Secretarial Assistant', sector: 'Business & Law', typicalQualification: 'National Diploma or Higher Certificate in Business / Administration + company secretarial exposure', minNqf: 5, maxNqf: 6 },
  { title: 'Contracts Manager / Administrator', sector: 'Business & Law', typicalQualification: 'LLB, BCom or BAdmin + contract management experience', minNqf: 7, maxNqf: 8 },
  { title: 'Legal Cost Consultant', sector: 'Business & Law', typicalQualification: 'LLB or legal experience + knowledge of tariff structures', minNqf: 7, maxNqf: 8 },
  { title: 'Insolvency Practitioner', sector: 'Business & Law', typicalQualification: 'Relevant legal or accounting qualification + Master of the High Court appointment criteria', minNqf: 7, maxNqf: 8 },
  { title: 'Estate Administrator', sector: 'Business & Law', typicalQualification: 'LLB, BCom or National Diploma + deceased estates experience', minNqf: 6, maxNqf: 8 },
  { title: 'Deeds Office Examiner', sector: 'Business & Law', typicalQualification: 'National Diploma in Law / Deeds Registration Practice or LLB', minNqf: 6, maxNqf: 8 },
  { title: 'Trade Mark Attorney', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8) + SAIIPL examination / experience', minNqf: 8, registrationBody: 'LPC' },
  { title: 'Patent Attorney', sector: 'Business & Law', typicalQualification: 'LLB (NQF 8) + Science degree + patent attorney examinations', minNqf: 8, registrationBody: 'LPC' },
  { title: 'Chartered Accountant (CA(SA))', sector: 'Business & Law', typicalQualification: 'Bachelor of Accounting / BCompt + Postgraduate Diploma in Accounting (CTA · NQF 8) + SAICA board exams', minNqf: 8, registrationBody: 'SAICA', aliases: ['ca(sa)', 'chartered accountant', 'cfo'] },
  { title: 'Accountant / Financial Accountant', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce in Accounting (NQF 7) or National Diploma in Accounting (NQF 6)', minNqf: 6, maxNqf: 7, registrationBody: 'SAIPA', aliases: ['accountant', 'financial accountant', 'professional accountant'] },
  { title: 'Management Accountant', sector: 'Business & Law', typicalQualification: 'CIMA Professional Qualification or Bachelor of Commerce + CIMA studies', minNqf: 7, maxNqf: 8, registrationBody: 'CIMA' },
  { title: 'Financial Analyst / Investment Analyst', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce in Finance, Economics or Investment Management (NQF 7)', minNqf: 7, aliases: ['financial analyst', 'investment analyst'] },
  { title: 'Internal Auditor', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce in Internal Auditing or Accounting + CIA preferred', minNqf: 7, maxNqf: 8, registrationBody: 'IIA / IRBA', aliases: ['auditor', 'registered auditor'] },
  { title: 'Bookkeeper', sector: 'Business & Law', typicalQualification: 'National Certificate or Diploma in Bookkeeping (ICB or equivalent, NQF 4–5)', minNqf: 4, maxNqf: 5, registrationBody: 'ICB / AAT(SA)', aliases: ['accounting technician'] },
  { title: 'Payroll Administrator', sector: 'Business & Law', typicalQualification: 'National Certificate in Payroll Administration or Diploma in HR / Payroll', minNqf: 5, maxNqf: 6, aliases: ['payroll clerk', 'payroll officer'] },
  { title: 'Human Resources Officer / HR Business Partner', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce or National Diploma in Human Resource Management (NQF 6–7)', minNqf: 6, maxNqf: 7, registrationBody: 'SABPP', aliases: ['hr officer', 'hrbp', 'hr manager', 'human resources practitioner'] },
  { title: 'Recruitment Consultant', sector: 'Business & Law', typicalQualification: 'National Diploma or Bachelor in HR / Business + recruitment experience', minNqf: 6, maxNqf: 7, aliases: ['talent acquisition specialist', 'recruiter'] },
  { title: 'Labour Relations Officer', sector: 'Business & Law', typicalQualification: 'National Diploma or Bachelor in Labour Relations, HR or Industrial Psychology', minNqf: 6, maxNqf: 7, aliases: ['employee relations officer', 'er officer'] },
  { title: 'Industrial Relations Specialist', sector: 'Business & Law', typicalQualification: "Bachelor's degree in Labour Relations / HR + IR experience", minNqf: 7, aliases: ['ir specialist'] },
  { title: 'Business Analyst (non-IT)', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce or Business Administration + business analysis experience', minNqf: 7, aliases: ['business analyst'] },
  { title: 'Project Manager (Business)', sector: 'Business & Law', typicalQualification: "Bachelor's degree (NQF 7) + PMP, PRINCE2 or Agile certification", minNqf: 7, aliases: ['project manager'] },
  { title: 'Operations Manager', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce or Business Management (NQF 7) + operations experience', minNqf: 7, aliases: ['general manager', 'branch manager'] },
  { title: 'Supply Chain / Logistics Manager', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce in Logistics / Supply Chain Management or National Diploma (NQF 6–7)', minNqf: 6, maxNqf: 7, registrationBody: 'CIPS', aliases: ['supply chain manager', 'logistics manager'] },
  { title: 'Procurement Officer', sector: 'Business & Law', typicalQualification: 'National Diploma or Bachelor in Supply Chain / Procurement / Logistics (NQF 6–7)', minNqf: 6, maxNqf: 7, registrationBody: 'CIPS', aliases: ['buyer', 'supply chain officer'] },
  { title: 'Office Administrator / Personal Assistant', sector: 'Business & Law', typicalQualification: 'National Certificate or Diploma in Business Administration or Management Assistant (NQF 5–6)', minNqf: 5, maxNqf: 6, aliases: ['personal assistant', 'pa', 'executive assistant'] },
  { title: 'Receptionist / Front Desk', sector: 'Business & Law', typicalQualification: 'Matric + Certificate in Frontline or Reception Skills', minNqf: 4, aliases: ['front desk'] },
  { title: 'Financial Planner / Advisor', sector: 'Business & Law', typicalQualification: "Bachelor's degree + FAIS Regulatory Examinations (RE5/RE1) + relevant designation (CFP useful)", minNqf: 7, registrationBody: 'FSCA', aliases: ['financial advisor', 'fais representative'] },
  { title: 'Wealth Manager', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce + FAIS + wealth management experience', minNqf: 7, registrationBody: 'FSCA' },
  { title: 'Short-Term Insurance Specialist', sector: 'Business & Law', typicalQualification: 'FAIS Regulatory Examinations + short-term insurance experience or qualification', minNqf: 5, maxNqf: 6, registrationBody: 'FSCA' },
  { title: 'Long-Term Insurance Specialist', sector: 'Business & Law', typicalQualification: 'FAIS Regulatory Examinations + long-term insurance experience', minNqf: 5, maxNqf: 6, registrationBody: 'FSCA' },
  { title: 'Claims Assessor', sector: 'Business & Law', typicalQualification: 'National Certificate in Insurance or equivalent + claims experience', minNqf: 4, maxNqf: 6 },
  { title: 'Credit Analyst', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce in Finance, Credit or Accounting (NQF 7)', minNqf: 7 },
  { title: 'Credit Manager', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce + credit management experience', minNqf: 7 },
  { title: 'Risk Manager', sector: 'Business & Law', typicalQualification: "Bachelor's degree in Risk Management, Finance or related + FRM or IRMSA designation useful", minNqf: 7, maxNqf: 8 },
  { title: 'Actuary', sector: 'Business & Law', typicalQualification: 'Bachelor of Science in Actuarial Science + actuarial professional exams (ASSA)', minNqf: 7, maxNqf: 9, registrationBody: 'ASSA' },
  { title: 'Actuarial Analyst', sector: 'Business & Law', typicalQualification: 'Bachelor of Science in Actuarial Science or related quantitative degree (NQF 7–8)', minNqf: 7, maxNqf: 8, registrationBody: 'ASSA' },
  { title: 'Tax Consultant / Advisor', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce / Honours in Taxation or Accounting + tax articles or SAIT membership', minNqf: 7, maxNqf: 8, registrationBody: 'SAIT', aliases: ['tax practitioner'] },
  { title: 'Forensic Accountant', sector: 'Business & Law', typicalQualification: 'CA(SA) or Bachelor of Commerce + forensic accounting training or experience', minNqf: 7, maxNqf: 8, registrationBody: 'SAICA' },
  { title: 'Treasury Analyst', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce in Finance or Treasury Management (NQF 7)', minNqf: 7 },
  { title: 'Management Consultant', sector: 'Business & Law', typicalQualification: "Bachelor or Master's degree (NQF 7–9) + consulting experience", minNqf: 7, maxNqf: 9 },
  { title: 'Strategy Analyst', sector: 'Business & Law', typicalQualification: 'Bachelor of Commerce, Economics or related + analytical experience', minNqf: 7 },
  { title: 'BEE Consultant / Verification Analyst', sector: 'Business & Law', typicalQualification: 'Experience in B-BBEE verification + knowledge of the Codes of Good Practice', minNqf: 6, maxNqf: 7, aliases: ['b-bbee analyst'] },
  { title: 'Employment Equity Officer', sector: 'Business & Law', typicalQualification: "Bachelor's degree or National Diploma + Employment Equity Act knowledge", minNqf: 6, maxNqf: 7 },
  { title: 'Skills Development Facilitator', sector: 'Business & Law', typicalQualification: 'Skills Development Facilitator certificate (ETDP SETA) + workplace experience', minNqf: 5, maxNqf: 6, registrationBody: 'ETDP SETA', aliases: ['sdf'] },
  { title: 'Governance Officer', sector: 'Business & Law', typicalQualification: "Bachelor's degree in Law, Governance or Commerce + governance experience", minNqf: 7 },
  { title: 'Policy Analyst', sector: 'Business & Law', typicalQualification: 'Bachelor or Honours in Public Policy, Law, Economics or Political Science (NQF 7–8)', minNqf: 7, maxNqf: 8 },
  // Statutory Property Practitioner (PPRA / EAAB) from SA Qualifications Guide
  { title: 'Estate Agent / Property Practitioner', sector: 'Business & Law', typicalQualification: 'NQF 4/5 Real Estate Qualification + PDE4/PDE5 + PPRA registration', minNqf: 4, maxNqf: 5, registrationBody: 'PPRA', aliases: ['estate agent', 'property practitioner', 'eaab'] },
  // Executive / Senior Leadership titles for accurate NQF discrepancy checks
  { title: 'Chief Executive Officer (CEO)', sector: 'Business & Law', typicalQualification: "Bachelor's Degree / Postgraduate Diploma / MBA (NQF 7–9) + executive leadership experience", minNqf: 7, maxNqf: 9, aliases: ['ceo', 'managing director', 'hospital ceo', 'municipal manager', 'director-general'] },
  { title: 'Chief Financial Officer (CFO)', sector: 'Business & Law', typicalQualification: 'CA(SA) / BCom Honours / MBA (NQF 8–9) + senior financial leadership', minNqf: 8, maxNqf: 9, registrationBody: 'SAICA', aliases: ['cfo', 'finance director'] },
  { title: 'Chief Operating Officer (COO)', sector: 'Business & Law', typicalQualification: "Bachelor's Degree / PGDip / MBA (NQF 7–9) + executive operations leadership", minNqf: 7, maxNqf: 9, aliases: ['coo', 'operations director'] },

  // =========================================================================
  // 6. EDUCATION & SOCIAL SERVICES (51 unique entries; SDF merged above)
  // =========================================================================
  { title: 'Educator / Teacher (Foundation Phase)', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Education (Foundation Phase · NQF 7) or PGCE with Foundation Phase (NQF 7)', minNqf: 7, registrationBody: 'SACE', aliases: ['foundation phase teacher', 'teacher', 'educator'] },
  { title: 'Educator / Teacher (Intermediate Phase)', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Education (Intermediate Phase · NQF 7) or PGCE (NQF 7)', minNqf: 7, registrationBody: 'SACE', aliases: ['intermediate phase teacher'] },
  { title: 'Educator / Teacher (Senior / FET Phase)', sector: 'Education & Social Services', typicalQualification: "Bachelor of Education (NQF 7) or Bachelor's degree + Postgraduate Certificate in Education (PGCE · NQF 7)", minNqf: 7, registrationBody: 'SACE', aliases: ['high school teacher', 'fet educator', 'senior phase teacher'] },
  { title: 'Early Childhood Development (ECD) Practitioner', sector: 'Education & Social Services', typicalQualification: 'Higher Certificate or Diploma in Early Childhood Development (NQF 5–6)', minNqf: 5, maxNqf: 6, aliases: ['ecd practitioner', 'educare'] },
  { title: 'Grade R Teacher / Practitioner', sector: 'Education & Social Services', typicalQualification: 'Higher Certificate or Diploma in Grade R Teaching / ECD (NQF 5–6)', minNqf: 5, maxNqf: 6 },
  { title: 'Subject Advisor / Curriculum Advisor', sector: 'Education & Social Services', typicalQualification: 'Teaching qualification (BEd or PGCE · NQF 7) + subject expertise + district appointment criteria', minNqf: 7, registrationBody: 'SACE' },
  { title: 'School Principal / Deputy Principal', sector: 'Education & Social Services', typicalQualification: 'Teaching qualification + Advanced Certificate in Education (Leadership) or equivalent management qualification + experience', minNqf: 7, maxNqf: 8, registrationBody: 'SACE', aliases: ['principal', 'deputy principal'] },
  { title: 'Lecturer (TVET)', sector: 'Education & Social Services', typicalQualification: "Bachelor's degree or National Diploma in relevant field + TVET teaching qualification or Assessor", minNqf: 6, maxNqf: 7, aliases: ['tvet lecturer'] },
  { title: 'Lecturer (University)', sector: 'Education & Social Services', typicalQualification: "Master's or PhD in relevant discipline (NQF 9–10) + teaching experience", minNqf: 9, maxNqf: 10, aliases: ['university lecturer', 'professor'] },
  { title: 'Special Needs Educator', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Education or PGCE + specialised qualification in Inclusive / Special Needs Education', minNqf: 7, maxNqf: 8, registrationBody: 'SACE' },
  { title: 'Inclusive Education Specialist', sector: 'Education & Social Services', typicalQualification: 'Teaching qualification + postgraduate qualification in Inclusive Education', minNqf: 7, maxNqf: 8 },
  { title: 'School Counsellor', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Psychology or related + counselling training; educational psychology route preferred for some posts', minNqf: 7, maxNqf: 9 },
  { title: 'Career Guidance Practitioner', sector: 'Education & Social Services', typicalQualification: "Bachelor's degree + career counselling qualification or short course", minNqf: 7 },
  { title: 'Librarian / Information Specialist', sector: 'Education & Social Services', typicalQualification: 'Bachelor or Diploma in Library / Information Science or equivalent (NQF 6–7)', minNqf: 6, maxNqf: 7 },
  { title: 'Education Administrator', sector: 'Education & Social Services', typicalQualification: 'Matric + National Certificate or Diploma in Business Administration (NQF 4–6)', minNqf: 4, maxNqf: 6 },
  { title: 'ECD Centre Manager', sector: 'Education & Social Services', typicalQualification: 'Diploma in ECD or Education + management experience', minNqf: 6 },
  { title: 'ABET Educator / Adult Educator', sector: 'Education & Social Services', typicalQualification: 'Higher Certificate or Diploma in Adult Education and Training (NQF 5–6)', minNqf: 5, maxNqf: 6 },
  { title: 'Training Facilitator / Assessor', sector: 'Education & Social Services', typicalQualification: 'ETDP SETA Facilitator and Assessor qualifications (NQF 5–6 unit standards)', minNqf: 5, maxNqf: 6, registrationBody: 'ETDP SETA', aliases: ['assessor', 'facilitator'] },
  { title: 'Moderator (Education & Training)', sector: 'Education & Social Services', typicalQualification: 'ETDP SETA Moderator qualification (NQF 5–6)', minNqf: 5, maxNqf: 6, registrationBody: 'ETDP SETA' },
  { title: 'Subject Matter Expert (SME)', sector: 'Education & Social Services', typicalQualification: 'Teaching qualification (BEd/PGCE) + subject expertise + leadership experience', minNqf: 7 },
  { title: 'ICT Integrator (Schools)', sector: 'Education & Social Services', typicalQualification: 'Teaching qualification + ICT integration training or Diploma in Educational Technology', minNqf: 6, maxNqf: 7 },
  { title: 'e-Learning Specialist', sector: 'Education & Social Services', typicalQualification: 'Teaching or education qualification + digital learning design experience', minNqf: 7 },
  { title: 'Curriculum Developer', sector: 'Education & Social Services', typicalQualification: 'Teaching qualification + curriculum development experience or postgraduate in curriculum studies', minNqf: 7, maxNqf: 8 },
  { title: 'Exam Officer (Schools)', sector: 'Education & Social Services', typicalQualification: 'Matric + examination administration experience', minNqf: 4 },
  { title: 'Learner Support Agent', sector: 'Education & Social Services', typicalQualification: 'National Certificate or experience in learner support / youth work', minNqf: 4, maxNqf: 5 },
  { title: 'Social Worker', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Social Work (BSW · NQF 8)', minNqf: 8, registrationBody: 'SACSSP' },
  { title: 'Social Work Supervisor / Manager', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Social Work (NQF 8) + supervisory / management experience', minNqf: 8, registrationBody: 'SACSSP' },
  { title: 'Social Auxiliary Worker (Social Services)', sector: 'Education & Social Services', typicalQualification: 'Occupational Certificate: Social Auxiliary Worker (NQF 5)', minNqf: 5, registrationBody: 'SACSSP' },
  { title: 'Child & Youth Care Worker', sector: 'Education & Social Services', typicalQualification: 'Further Education and Training Certificate or National Certificate in Child and Youth Care Work (NQF 4)', minNqf: 4, registrationBody: 'SACSSP', aliases: ['cycw'] },
  { title: 'Child & Youth Care Supervisor', sector: 'Education & Social Services', typicalQualification: 'Child and Youth Care qualification + supervisory experience', minNqf: 5, maxNqf: 6, registrationBody: 'SACSSP' },
  { title: 'Community Development Practitioner', sector: 'Education & Social Services', typicalQualification: 'Bachelor or National Diploma in Community Development (NQF 6–7)', minNqf: 6, maxNqf: 7 },
  { title: 'Probation Officer', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Social Work (NQF 8) or relevant social sciences degree + probation experience', minNqf: 7, maxNqf: 8, registrationBody: 'SACSSP' },
  { title: 'Counsellor / Trauma Counsellor', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Psychology, Counselling qualification or BPsych equivalent pathway', minNqf: 7, maxNqf: 8 },
  { title: 'Lay Counsellor', sector: 'Education & Social Services', typicalQualification: 'Certificate in Counselling or HIV/AIDS counselling (NQF 4–5)', minNqf: 4, maxNqf: 5 },
  { title: 'Victim Empowerment Officer', sector: 'Education & Social Services', typicalQualification: 'National Certificate or Diploma in Victim Empowerment or related', minNqf: 5, maxNqf: 6 },
  { title: 'Gender-Based Violence Counsellor', sector: 'Education & Social Services', typicalQualification: 'Certificate or Diploma in Counselling + GBV-specific training', minNqf: 4, maxNqf: 6 },
  { title: 'Substance Abuse Counsellor', sector: 'Education & Social Services', typicalQualification: 'National Certificate in Substance Abuse Counselling or related', minNqf: 4, maxNqf: 5 },
  { title: 'Child Protection Officer / Coordinator', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Social Work (NQF 8) + child protection experience', minNqf: 8, registrationBody: 'SACSSP' },
  { title: 'Foster Care Social Worker / Coordinator', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Social Work (NQF 8) + foster care experience', minNqf: 8, registrationBody: 'SACSSP' },
  { title: 'Adoption Social Worker', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Social Work (NQF 8) + adoption specialised training', minNqf: 8, registrationBody: 'SACSSP' },
  { title: 'Medical Social Worker', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Social Work (NQF 8) + health sector experience', minNqf: 8, registrationBody: 'SACSSP' },
  { title: 'School Social Worker', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Social Work (NQF 8)', minNqf: 8, registrationBody: 'SACSSP' },
  { title: 'Clinical Social Worker', sector: 'Education & Social Services', typicalQualification: 'Bachelor of Social Work (NQF 8) + clinical supervision and experience', minNqf: 8, registrationBody: 'SACSSP' },
  { title: 'Disability Support Worker', sector: 'Education & Social Services', typicalQualification: 'National Certificate in Community Development or Disability Support', minNqf: 4, maxNqf: 5 },
  { title: 'Home-Based Carer', sector: 'Education & Social Services', typicalQualification: 'National Certificate in Home-Based Care or Ancillary Health Care (NQF 1–4)', minNqf: 1, maxNqf: 4 },
  { title: 'Community Care Giver', sector: 'Education & Social Services', typicalQualification: 'Certificate in Community Health Work or Home-Based Care', minNqf: 2, maxNqf: 4 },
  { title: 'Youth Development Worker', sector: 'Education & Social Services', typicalQualification: 'National Certificate or Diploma in Youth Development', minNqf: 4, maxNqf: 6 },
  { title: 'Community Liaison Officer', sector: 'Education & Social Services', typicalQualification: 'Certificate in Community Development or experience', minNqf: 4, maxNqf: 5 },
  { title: 'NGO Programme Manager', sector: 'Education & Social Services', typicalQualification: 'Bachelor in Social Sciences, Development Studies or related + programme experience', minNqf: 7 },
  { title: 'Monitoring & Evaluation Officer', sector: 'Education & Social Services', typicalQualification: "Bachelor's degree + Monitoring and Evaluation short course or postgraduate", minNqf: 7, maxNqf: 8, aliases: ['m&e officer'] },
  { title: 'Fundraising Officer / Manager', sector: 'Education & Social Services', typicalQualification: "Bachelor's degree or experience in fundraising + relationship management", minNqf: 6, maxNqf: 7 },

  // =========================================================================
  // 7. SCIENCE & AGRICULTURE (39 entries)
  // =========================================================================
  { title: 'Agricultural Scientist / Agronomist', sector: 'Science & Agriculture', typicalQualification: 'Bachelor of Science in Agriculture or Agronomy (NQF 7–8)', minNqf: 7, maxNqf: 8, registrationBody: 'SACNASP', aliases: ['agronomist'] },
  { title: 'Animal Scientist / Animal Nutritionist', sector: 'Science & Agriculture', typicalQualification: 'Bachelor of Science in Animal Science (NQF 7–8)', minNqf: 7, maxNqf: 8, registrationBody: 'SACNASP' },
  { title: 'Horticulturist / Plant Pathologist', sector: 'Science & Agriculture', typicalQualification: 'Bachelor of Science in Horticulture, Plant Pathology or Plant Science', minNqf: 7, maxNqf: 8, registrationBody: 'SACNASP' },
  { title: 'Soil Scientist', sector: 'Science & Agriculture', typicalQualification: 'Bachelor of Science in Soil Science (NQF 7–8)', minNqf: 7, maxNqf: 8, registrationBody: 'SACNASP' },
  { title: 'Agricultural Economist', sector: 'Science & Agriculture', typicalQualification: 'Bachelor of Science or BCom in Agricultural Economics (NQF 7–8)', minNqf: 7, maxNqf: 8 },
  { title: 'Farm Manager / Agricultural Farm Manager', sector: 'Science & Agriculture', typicalQualification: 'National Diploma or Bachelor in Agriculture + farm management experience', minNqf: 6, maxNqf: 7, aliases: ['farm manager'] },
  { title: 'Agricultural Technician / Extension Officer', sector: 'Science & Agriculture', typicalQualification: 'National Diploma in Agriculture or Bachelor of Agriculture (NQF 6–7)', minNqf: 6, maxNqf: 7, aliases: ['extension officer'] },
  { title: 'Livestock / Dairy / Poultry Technician', sector: 'Science & Agriculture', typicalQualification: 'National Diploma or Certificate in Animal Production', minNqf: 5, maxNqf: 6 },
  { title: 'Irrigation Technician', sector: 'Science & Agriculture', typicalQualification: 'National Certificate or Diploma in Irrigation Management or Agricultural Engineering', minNqf: 5, maxNqf: 6 },
  { title: 'Seed Analyst / Plant Breeder (support)', sector: 'Science & Agriculture', typicalQualification: 'National Diploma in Plant Production or Seed Technology', minNqf: 6 },
  { title: 'Agricultural Extension Officer', sector: 'Science & Agriculture', typicalQualification: 'National Diploma or Bachelor in Agriculture + extension methods training', minNqf: 6, maxNqf: 7 },
  { title: 'Crop Protection Specialist', sector: 'Science & Agriculture', typicalQualification: 'Bachelor of Science in Agriculture + crop protection experience', minNqf: 7, maxNqf: 8 },
  { title: 'Entomologist', sector: 'Science & Agriculture', typicalQualification: 'Bachelor or Master of Science in Entomology (NQF 7–9)', minNqf: 7, maxNqf: 9, registrationBody: 'SACNASP' },
  { title: 'Precision Agriculture Technician', sector: 'Science & Agriculture', typicalQualification: 'National Certificate or Diploma + precision farming / GIS training', minNqf: 5, maxNqf: 6 },
  { title: 'Drone Operator (Agricultural)', sector: 'Science & Agriculture', typicalQualification: 'Remote Pilot Licence (RPL) + agricultural application training', minNqf: 4, maxNqf: 5 },
  { title: 'Farm Supervisor / Foreman', sector: 'Science & Agriculture', typicalQualification: 'National Certificate in Farming or experience + supervisory competence', minNqf: 3, maxNqf: 5 },
  { title: 'Tractor / Farm Machinery Operator', sector: 'Science & Agriculture', typicalQualification: 'Operator certificate for relevant machinery', minNqf: 2, maxNqf: 4 },
  { title: 'Greenhouse Manager', sector: 'Science & Agriculture', typicalQualification: 'National Diploma in Horticulture or Agriculture + greenhouse experience', minNqf: 6 },
  { title: 'Aquaculture Technician / Manager', sector: 'Science & Agriculture', typicalQualification: 'National Diploma or Bachelor in Aquaculture or related', minNqf: 6, maxNqf: 7 },
  { title: 'Forestry Technician', sector: 'Science & Agriculture', typicalQualification: 'National Diploma in Forestry (NQF 6)', minNqf: 6 },
  { title: 'Game Farm Manager', sector: 'Science & Agriculture', typicalQualification: 'Experience in game management + relevant wildlife or agriculture qualification', minNqf: 5, maxNqf: 6 },
  { title: 'Veterinarian', sector: 'Science & Agriculture', typicalQualification: 'Bachelor of Veterinary Science (BVSc · NQF 8)', minNqf: 8, registrationBody: 'SAVC', aliases: ['vet', 'veterinary surgeon'] },
  { title: 'Veterinary Nurse / Technologist', sector: 'Science & Agriculture', typicalQualification: 'Diploma in Veterinary Nursing (NQF 6)', minNqf: 6, registrationBody: 'SAVC', aliases: ['vet nurse'] },
  { title: 'Animal Health Technician', sector: 'Science & Agriculture', typicalQualification: 'Diploma in Animal Health (NQF 6)', minNqf: 6, registrationBody: 'SAVC' },
  { title: 'Meat Inspector', sector: 'Science & Agriculture', typicalQualification: 'Certificate or Diploma in Meat Inspection', minNqf: 4, maxNqf: 6 },
  { title: 'Food Technologist / Scientist', sector: 'Science & Agriculture', typicalQualification: 'Bachelor of Science in Food Science or Food Technology (NQF 7–8)', minNqf: 7, maxNqf: 8 },
  { title: 'Quality Assurance Officer (Food / Agri)', sector: 'Science & Agriculture', typicalQualification: 'National Diploma or Bachelor in Food Technology / Quality + HACCP', minNqf: 6, maxNqf: 7 },
  { title: 'Food Safety Officer', sector: 'Science & Agriculture', typicalQualification: 'National Diploma or Bachelor + HACCP and food safety systems training', minNqf: 6, maxNqf: 7 },
  { title: 'Wine Maker / Viticulturist', sector: 'Science & Agriculture', typicalQualification: 'Bachelor or Diploma in Viticulture and Oenology', minNqf: 6, maxNqf: 7 },
  { title: 'Dairy Technologist', sector: 'Science & Agriculture', typicalQualification: 'National Diploma or Bachelor in Dairy Technology or Food Science', minNqf: 6, maxNqf: 7 },
  { title: 'Poultry Specialist', sector: 'Science & Agriculture', typicalQualification: 'Bachelor or National Diploma in Animal Production / Poultry Science', minNqf: 6, maxNqf: 7 },
  { title: 'Agricultural Economist (Market)', sector: 'Science & Agriculture', typicalQualification: 'Bachelor of Science or BCom in Agricultural Economics', minNqf: 7, maxNqf: 8 },
  { title: 'GIS Technician (Agriculture)', sector: 'Science & Agriculture', typicalQualification: 'National Diploma in Geomatics or GIS', minNqf: 6 },
  { title: 'Remote Sensing Specialist (Agri)', sector: 'Science & Agriculture', typicalQualification: "Bachelor's degree + remote sensing / GIS postgraduate or short courses", minNqf: 7, maxNqf: 8 },
  { title: 'Laboratory Analyst (Agricultural / Food)', sector: 'Science & Agriculture', typicalQualification: 'National Diploma in Analytical Chemistry or Food Technology', minNqf: 6 },
  { title: 'Scientific Technician', sector: 'Science & Agriculture', typicalQualification: 'National Diploma or Bachelor of Technology in relevant science field', minNqf: 6, maxNqf: 7 },
  { title: 'Research Scientist (Agricultural)', sector: 'Science & Agriculture', typicalQualification: 'Master of Science or PhD in relevant agricultural discipline (NQF 9–10)', minNqf: 9, maxNqf: 10 },
  { title: 'Soil Conservation Technician', sector: 'Science & Agriculture', typicalQualification: 'National Diploma or Certificate in Soil Conservation / Land Management', minNqf: 5, maxNqf: 6 },
  { title: 'Water Quality Technician', sector: 'Science & Agriculture', typicalQualification: 'National Diploma in Water Care or Environmental Science (NQF 6)', minNqf: 6 },

  // =========================================================================
  // 8. CREATIVE & HOSPITALITY (37 entries)
  // =========================================================================
  { title: 'Hotel / Lodge General Manager', sector: 'Creative & Hospitality', typicalQualification: 'Diploma or Bachelor in Hospitality Management (NQF 6–7) + senior experience', minNqf: 6, maxNqf: 7, aliases: ['hotel manager', 'lodge manager'] },
  { title: 'Hotel Operations Manager', sector: 'Creative & Hospitality', typicalQualification: 'Diploma in Hospitality Management + operations experience', minNqf: 6 },
  { title: 'Front Office Manager / Receptionist', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma or Certificate in Hospitality Reception / Front Office Operations', minNqf: 4, maxNqf: 6, aliases: ['hotel front office supervisor'] },
  { title: 'Food & Beverage Manager', sector: 'Creative & Hospitality', typicalQualification: 'Diploma or Bachelor in Hospitality Management or Food and Beverage Management', minNqf: 6, maxNqf: 7, aliases: ['f&b manager'] },
  { title: 'Executive Chef / Sous Chef', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma in Culinary Arts or Professional Cookery + extensive kitchen experience', minNqf: 5, maxNqf: 6, aliases: ['executive chef', 'sous chef'] },
  { title: 'Chef / Cook', sector: 'Creative & Hospitality', typicalQualification: 'National Certificate or Diploma in Professional Cookery (NQF 4–5)', minNqf: 4, maxNqf: 5, aliases: ['chef', 'cook'] },
  { title: 'Chef de Partie', sector: 'Creative & Hospitality', typicalQualification: 'National Certificate in Professional Cookery + section experience', minNqf: 4, maxNqf: 5 },
  { title: 'Commis Chef', sector: 'Creative & Hospitality', typicalQualification: 'National Certificate in Professional Cookery or equivalent training', minNqf: 4 },
  { title: 'Pastry Chef / Baker', sector: 'Creative & Hospitality', typicalQualification: 'National Certificate or Diploma in Patisserie / Baking', minNqf: 4, maxNqf: 6, aliases: ['baker', 'pastry chef'] },
  { title: 'Bartender / Bar Supervisor', sector: 'Creative & Hospitality', typicalQualification: 'National Certificate in Food and Beverage Services or Bartending certificate', minNqf: 4 },
  { title: 'Sommelier', sector: 'Creative & Hospitality', typicalQualification: 'Cape Wine Academy, WSET Level 2 or 3, or equivalent wine qualification + service experience', minNqf: 4, maxNqf: 6 },
  { title: 'Housekeeping Supervisor / Manager', sector: 'Creative & Hospitality', typicalQualification: 'National Certificate in Housekeeping or Hospitality + supervisory experience', minNqf: 4, maxNqf: 5 },
  { title: 'Events / Banqueting Manager', sector: 'Creative & Hospitality', typicalQualification: 'Diploma in Hospitality Management or Event Management + experience', minNqf: 6 },
  { title: 'Travel Consultant / Travel Designer', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma in Travel and Tourism or equivalent', minNqf: 5, maxNqf: 6 },
  { title: 'Tour Guide', sector: 'Creative & Hospitality', typicalQualification: 'Tour guide qualification registered with the National Registrar of Tourist Guides', minNqf: 4, maxNqf: 5 },
  { title: 'Guest Relations Officer', sector: 'Creative & Hospitality', typicalQualification: 'National Certificate in Hospitality or Guest Relations + experience', minNqf: 4, maxNqf: 5 },
  { title: 'Reservations Agent / Manager', sector: 'Creative & Hospitality', typicalQualification: 'National Certificate in Hospitality + reservations systems experience (Opera etc.)', minNqf: 4, maxNqf: 5 },
  { title: 'Revenue Manager', sector: 'Creative & Hospitality', typicalQualification: 'Diploma or Bachelor in Hospitality Management + revenue management training', minNqf: 6, maxNqf: 7 },
  { title: 'Spa Manager / Therapist', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma or Certificate in Beauty Therapy / Spa Therapy', minNqf: 5, maxNqf: 6 },
  { title: 'Beauty Therapist', sector: 'Creative & Hospitality', typicalQualification: 'National Certificate or Diploma in Beauty Therapy / Somatology', minNqf: 4, maxNqf: 6, aliases: ['somatologist'] },
  { title: 'Field Guide / Game Ranger', sector: 'Creative & Hospitality', typicalQualification: 'FGASA Field Guide qualification (Level 1 or higher)', minNqf: 4, maxNqf: 5, aliases: ['game ranger', 'safari guide'] },
  { title: 'Adventure Guide', sector: 'Creative & Hospitality', typicalQualification: 'Relevant adventure activity instructor certificates + first aid', minNqf: 4 },
  { title: 'Graphic Designer', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma or Bachelor in Graphic Design (NQF 6–7) + portfolio', minNqf: 6, maxNqf: 7 },
  { title: 'Digital / Social Media Specialist', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma or Certificate in Digital Marketing, Communication or related + platform experience', minNqf: 5, maxNqf: 6, aliases: ['social media manager', 'digital marketer'] },
  { title: 'Content Creator / Copywriter', sector: 'Creative & Hospitality', typicalQualification: 'Bachelor of Arts in Communication, Journalism or related + portfolio', minNqf: 6, maxNqf: 7, aliases: ['copywriter'] },
  { title: 'Photographer / Videographer', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma in Photography or Film + portfolio', minNqf: 5, maxNqf: 6 },
  { title: 'UI/UX Designer', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma or Bachelor in Design, Multimedia or HCI + portfolio', minNqf: 6, maxNqf: 7 },
  { title: 'Interior Designer', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma or Bachelor in Interior Design', minNqf: 6, maxNqf: 7 },
  { title: 'Fashion Designer / Stylist', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma or Bachelor in Fashion Design + portfolio', minNqf: 6, maxNqf: 7 },
  { title: 'Event Coordinator', sector: 'Creative & Hospitality', typicalQualification: 'National Certificate or Diploma in Event Management', minNqf: 5, maxNqf: 6 },
  { title: 'Motion Graphics Designer', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma in Motion Design / Multimedia + portfolio', minNqf: 6 },
  { title: 'Brand Designer', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma or Bachelor in Graphic / Communication Design + portfolio', minNqf: 6, maxNqf: 7 },
  { title: 'Art Director', sector: 'Creative & Hospitality', typicalQualification: 'Bachelor in Design or related + senior creative experience', minNqf: 7 },
  { title: 'Illustrator', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma in Illustration or Fine Art + portfolio', minNqf: 6 },
  { title: 'Animator', sector: 'Creative & Hospitality', typicalQualification: 'National Diploma or Bachelor in Animation + portfolio', minNqf: 6, maxNqf: 7 },
  { title: 'Copy Editor / Proofreader', sector: 'Creative & Hospitality', typicalQualification: 'Bachelor of Arts in Language Practice, Journalism or related', minNqf: 6, maxNqf: 7 },
  { title: 'Audio Visual Technician', sector: 'Creative & Hospitality', typicalQualification: 'National Certificate in Audio Visual Technology or equivalent experience', minNqf: 4, maxNqf: 5, aliases: ['av technician'] },

  // =========================================================================
  // 9. SAFETY, TRANSPORT & MINING (50 unique entries; Audiometrist merged above)
  // =========================================================================
  { title: 'Mine Manager', sector: 'Safety, Transport & Mining', typicalQualification: "Mine Manager's Certificate of Competency + relevant engineering or mining degree preferred", minNqf: 7, maxNqf: 8 },
  { title: 'Mining Shift Supervisor / Shift Boss', sector: 'Safety, Transport & Mining', typicalQualification: 'Shift Supervisor Certificate + Blasting Certificate + underground experience', minNqf: 4, maxNqf: 6, aliases: ['shift boss'] },
  { title: 'Miner / Blaster', sector: 'Safety, Transport & Mining', typicalQualification: 'Blasting Certificate (Opencast or Underground) + experience', minNqf: 3, maxNqf: 4, aliases: ['miner', 'blaster'] },
  { title: 'Rock Engineer', sector: 'Safety, Transport & Mining', typicalQualification: 'Bachelor of Science in Mining Engineering or Rock Engineering + experience', minNqf: 7, maxNqf: 8 },
  { title: 'Ventilation Officer', sector: 'Safety, Transport & Mining', typicalQualification: 'Certificate in Mine Environmental Control or National Diploma in relevant field', minNqf: 5, maxNqf: 6 },
  { title: 'Surveyor (Mine)', sector: 'Safety, Transport & Mining', typicalQualification: 'National Diploma or Bachelor in Mine Surveying / Geomatics', minNqf: 6, maxNqf: 7, aliases: ['mine surveyor'] },
  { title: 'Drill & Blast Engineer', sector: 'Safety, Transport & Mining', typicalQualification: 'Bachelor of Mining Engineering or related + drill-and-blast experience', minNqf: 7, maxNqf: 8 },
  { title: 'Section Manager (Mining)', sector: 'Safety, Transport & Mining', typicalQualification: 'Relevant mining certificates + supervisory experience', minNqf: 5, maxNqf: 7 },
  { title: 'Mine Overseer', sector: 'Safety, Transport & Mining', typicalQualification: "Mine Overseer's Certificate of Competency", minNqf: 5, maxNqf: 7 },
  { title: 'Explosives Manager', sector: 'Safety, Transport & Mining', typicalQualification: "Explosives Manager's Certificate of Competency", minNqf: 5, maxNqf: 6 },
  { title: 'Magazine Master', sector: 'Safety, Transport & Mining', typicalQualification: "Magazine Master's Certificate", minNqf: 4 },
  { title: 'Winding Engine Driver', sector: 'Safety, Transport & Mining', typicalQualification: "Winding Engine Driver's Certificate of Competency", minNqf: 4 },
  { title: 'TMM Operator (Trackless Mobile Machinery)', sector: 'Safety, Transport & Mining', typicalQualification: 'Operator certificate for specific TMM + competence assessment', minNqf: 2, maxNqf: 4, aliases: ['tmm operator'] },
  { title: 'Haul Truck Operator', sector: 'Safety, Transport & Mining', typicalQualification: 'Operator certificate for haul truck', minNqf: 2, maxNqf: 4 },
  { title: 'Excavator Operator', sector: 'Safety, Transport & Mining', typicalQualification: 'Operator certificate for excavator', minNqf: 2, maxNqf: 4 },
  { title: 'Continuous Miner Operator', sector: 'Safety, Transport & Mining', typicalQualification: 'Skills Programme: Continuous Miner Operation', minNqf: 2, maxNqf: 4 },
  { title: 'Roof Bolter Operator', sector: 'Safety, Transport & Mining', typicalQualification: 'Skills Programme: Roof Bolter Operation', minNqf: 2, maxNqf: 4 },
  { title: 'Shuttle Car Operator', sector: 'Safety, Transport & Mining', typicalQualification: 'Skills Programme: Mining Shuttle Car Operator (NQF 2)', minNqf: 2 },
  { title: 'Process Controller (Metallurgy / Plant)', sector: 'Safety, Transport & Mining', typicalQualification: 'National Certificate in Mineral Processing or National Diploma in Metallurgy', minNqf: 4, maxNqf: 6, aliases: ['process controller'] },
  { title: 'Plant Operator (Processing)', sector: 'Safety, Transport & Mining', typicalQualification: 'Skills Programme or National Certificate in Mineral Processing', minNqf: 3, maxNqf: 4, aliases: ['plant operator'] },
  { title: 'SHEQ / Safety Manager', sector: 'Safety, Transport & Mining', typicalQualification: 'National Diploma or Bachelor in Safety Management + SAMTRAC / NEBOSH / COMSOC + mining or industrial experience', minNqf: 6, maxNqf: 7, registrationBody: 'SAIOSH', aliases: ['sheq manager', 'safety manager'] },
  { title: 'Safety Officer', sector: 'Safety, Transport & Mining', typicalQualification: 'SAMTRAC, NEBOSH International General Certificate, or COMSOC + relevant industry experience', minNqf: 4, maxNqf: 6, registrationBody: 'SAIOSH', aliases: ['ohs officer', 'hse officer', 'sheq officer'] },
  { title: 'SHE Officer / Coordinator', sector: 'Safety, Transport & Mining', typicalQualification: 'SAMTRAC or equivalent safety certificate + experience', minNqf: 4, maxNqf: 5 },
  { title: 'Occupational Hygienist', sector: 'Safety, Transport & Mining', typicalQualification: 'Bachelor of Science in Occupational Hygiene or related + registration pathway', minNqf: 7, maxNqf: 8, registrationBody: 'SAIOH' },
  { title: 'Environmental Officer (Mining)', sector: 'Safety, Transport & Mining', typicalQualification: 'Bachelor of Science in Environmental Science or Environmental Management', minNqf: 7 },
  { title: 'Risk Assessor / HIRA Practitioner', sector: 'Safety, Transport & Mining', typicalQualification: 'Certificate in Hazard Identification and Risk Assessment + experience', minNqf: 4, maxNqf: 5 },
  { title: 'Incident Investigator', sector: 'Safety, Transport & Mining', typicalQualification: 'Certificate in Incident Investigation (e.g. ICAM, RCAT) + experience', minNqf: 4, maxNqf: 5 },
  { title: 'Fire Officer / Fire Fighter', sector: 'Safety, Transport & Mining', typicalQualification: 'Fire Fighter training certificate + relevant unit standards', minNqf: 3, maxNqf: 4, aliases: ['firefighter'] },
  { title: 'Emergency Response Coordinator', sector: 'Safety, Transport & Mining', typicalQualification: 'Emergency management training + experience', minNqf: 4, maxNqf: 5 },
  { title: 'Occupational Medical Practitioner', sector: 'Safety, Transport & Mining', typicalQualification: 'MBChB (NQF 8) + Occupational Medicine qualification', minNqf: 8, registrationBody: 'HPCSA', aliases: ['omp'] },
  { title: 'Occupational Health Practitioner / Nurse', sector: 'Safety, Transport & Mining', typicalQualification: 'Professional Nurse + Occupational Health Nursing certificate or diploma', minNqf: 6, maxNqf: 8, registrationBody: 'SANC' },
  { title: 'Spirometry Technician', sector: 'Safety, Transport & Mining', typicalQualification: 'Certificate in Spirometry', minNqf: 4, maxNqf: 5 },
  { title: 'Radiation Protection Officer', sector: 'Safety, Transport & Mining', typicalQualification: 'Certificate in Radiation Protection', minNqf: 5, maxNqf: 6 },
  { title: 'Dust Control Officer', sector: 'Safety, Transport & Mining', typicalQualification: 'Certificate or experience in mine dust control', minNqf: 4 },
  { title: 'Heavy Vehicle Driver (Code 10 / 14)', sector: 'Safety, Transport & Mining', typicalQualification: 'Valid Code 10 or Code 14 driving licence + Professional Driving Permit (PrDP)', minNqf: 1, maxNqf: 4, aliases: ['driver', 'code 10 driver', 'code 14 driver', 'truck driver'] },
  { title: 'Training Officer (Mining)', sector: 'Safety, Transport & Mining', typicalQualification: 'ETDP SETA Facilitator / Assessor + mining experience', minNqf: 5, maxNqf: 6 },
  { title: 'Bus Driver', sector: 'Safety, Transport & Mining', typicalQualification: 'Code 10 or 14 + PrDP + passenger endorsement', minNqf: 1, maxNqf: 4 },
  { title: 'Articulated / Truck Driver', sector: 'Safety, Transport & Mining', typicalQualification: 'Code 14 licence + PrDP + experience', minNqf: 1, maxNqf: 4 },
  { title: 'Logistics Coordinator / Controller', sector: 'Safety, Transport & Mining', typicalQualification: 'National Diploma or Certificate in Logistics / Transport Management', minNqf: 5, maxNqf: 6 },
  { title: 'Forklift Operator', sector: 'Safety, Transport & Mining', typicalQualification: 'Forklift Operator Certificate of Competence', minNqf: 2, maxNqf: 4 },
  { title: 'Warehouse Supervisor / Manager', sector: 'Safety, Transport & Mining', typicalQualification: 'National Certificate or Diploma in Logistics / Warehousing + supervisory experience', minNqf: 5, maxNqf: 6, aliases: ['warehouse manager', 'warehouse supervisor'] },
  { title: 'Fleet Controller / Supervisor', sector: 'Safety, Transport & Mining', typicalQualification: 'National Certificate in Fleet Management or experience + licence', minNqf: 4, maxNqf: 5, aliases: ['fleet coordinator'] },
  { title: 'Customs Clearing Agent', sector: 'Safety, Transport & Mining', typicalQualification: 'Certificate in Customs Compliance + experience', minNqf: 4, maxNqf: 6 },
  { title: 'Freight Forwarder', sector: 'Safety, Transport & Mining', typicalQualification: 'National Certificate or Diploma in Freight Forwarding and Customs Compliance', minNqf: 4, maxNqf: 6 },
  { title: 'Traffic Officer', sector: 'Safety, Transport & Mining', typicalQualification: 'Traffic Officer training qualification + appointment by relevant authority', minNqf: 4, maxNqf: 6 },
  { title: 'Transport Planner', sector: 'Safety, Transport & Mining', typicalQualification: 'National Diploma or Bachelor in Transport Economics or Logistics', minNqf: 6, maxNqf: 7 },
  { title: 'Driving Instructor', sector: 'Safety, Transport & Mining', typicalQualification: 'Driving Instructor qualification registered with the relevant authority', minNqf: 4 },
  { title: 'Road Safety Officer', sector: 'Safety, Transport & Mining', typicalQualification: 'Certificate in Road Safety or equivalent + experience', minNqf: 4, maxNqf: 5 },
  { title: 'Gate Controller / Access Control', sector: 'Safety, Transport & Mining', typicalQualification: 'Access control training + PSIRA registration where required', minNqf: 2, maxNqf: 4 },
  { title: 'Weighbridge Operator', sector: 'Safety, Transport & Mining', typicalQualification: 'Training in weighbridge operation + competence', minNqf: 2, maxNqf: 4 },

  // =========================================================================
  // 10. SALES, ADMIN & SERVICES (47 entries)
  // =========================================================================
  { title: 'Sales Representative / Account Manager', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + product knowledge; National Certificate or Diploma in Sales or Marketing advantageous', minNqf: 4, maxNqf: 6, aliases: ['sales rep', 'account manager'] },
  { title: 'Sales Administrator / Sales Support', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + National Certificate in Business Administration or Sales Support experience', minNqf: 4, maxNqf: 5 },
  { title: 'Key Account Manager', sector: 'Sales, Admin & Services', typicalQualification: 'National Diploma or Bachelor of Commerce + key account experience', minNqf: 6, maxNqf: 7 },
  { title: 'Business Development Manager', sector: 'Sales, Admin & Services', typicalQualification: 'Bachelor of Commerce or related + proven business development track record', minNqf: 7, aliases: ['bdm'] },
  { title: 'Retail Sales Assistant / Consultant', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + retail training or experience', minNqf: 4, aliases: ['shop assistant', 'retail assistant'] },
  { title: 'Call Centre Agent / Telesales', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + call centre training', minNqf: 4, aliases: ['call centre agent', 'contact centre agent', 'telesales'] },
  { title: 'Merchandiser', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + merchandising experience or short course', minNqf: 4 },
  { title: 'Export / Import Sales Coordinator', sector: 'Sales, Admin & Services', typicalQualification: 'National Diploma in Logistics, International Trade or Export Management', minNqf: 6 },
  { title: 'Area / Regional Sales Manager', sector: 'Sales, Admin & Services', typicalQualification: 'National Diploma or Bachelor + sales management experience', minNqf: 6, maxNqf: 7, aliases: ['regional manager', 'sales manager'] },
  { title: 'National Sales Manager', sector: 'Sales, Admin & Services', typicalQualification: 'Bachelor of Commerce or related + senior sales leadership experience', minNqf: 7 },
  { title: 'Sales Trainer', sector: 'Sales, Admin & Services', typicalQualification: 'Sales experience + ETDP Facilitator or train-the-trainer certificate', minNqf: 5, maxNqf: 6 },
  { title: 'CRM Administrator', sector: 'Sales, Admin & Services', typicalQualification: 'Experience with CRM systems (Salesforce, Dynamics) + Matric or National Certificate', minNqf: 4, maxNqf: 5 },
  { title: 'Lead Generation Specialist', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + lead generation / tele-sales experience', minNqf: 4 },
  { title: 'Retail Store Manager', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + retail management experience; National Diploma advantageous', minNqf: 4, maxNqf: 6, aliases: ['store manager'] },
  { title: 'Visual Merchandiser', sector: 'Sales, Admin & Services', typicalQualification: 'National Certificate in Visual Merchandising or equivalent experience', minNqf: 4, maxNqf: 5 },
  { title: 'Category Manager', sector: 'Sales, Admin & Services', typicalQualification: 'Bachelor of Commerce or related + category management experience', minNqf: 7 },
  { title: 'Trade Marketing Coordinator', sector: 'Sales, Admin & Services', typicalQualification: 'National Diploma or Bachelor in Marketing + trade marketing experience', minNqf: 6, maxNqf: 7 },
  { title: 'Office Administrator / Administrator', sector: 'Sales, Admin & Services', typicalQualification: 'National Certificate or Diploma in Business Administration (NQF 5–6)', minNqf: 5, maxNqf: 6, aliases: ['administrator', 'administrative clerk', 'admin clerk', 'admin officer'] },
  { title: 'Personal Assistant / Executive PA', sector: 'Sales, Admin & Services', typicalQualification: 'National Diploma in Management Assistant or Secretarial Studies + experience', minNqf: 5, maxNqf: 6, aliases: ['personal assistant', 'executive assistant', 'pa'] },
  { title: 'Receptionist', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + Certificate in Frontline Reception or equivalent', minNqf: 4 },
  { title: 'Data Capturer / Data Administrator', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + computer literacy (MS Office); data capture accuracy essential', minNqf: 4, aliases: ['data capturer', 'data entry clerk'] },
  { title: 'Records Clerk / Filing Clerk', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + records management short course advantageous', minNqf: 4, aliases: ['registry clerk'] },
  { title: 'Switchboard Operator', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + switchboard / telephony training', minNqf: 4 },
  { title: 'Secretary', sector: 'Sales, Admin & Services', typicalQualification: 'National Certificate or Diploma in Secretarial Studies or Management Assistant', minNqf: 4, maxNqf: 6 },
  { title: 'Office Manager', sector: 'Sales, Admin & Services', typicalQualification: 'National Diploma in Business Management or Administration + supervisory experience', minNqf: 6 },
  { title: 'Facilities Administrator / Coordinator', sector: 'Sales, Admin & Services', typicalQualification: 'National Certificate or experience in facilities administration', minNqf: 4, maxNqf: 6 },
  { title: 'Debtors / Creditors Clerk', sector: 'Sales, Admin & Services', typicalQualification: 'National Certificate in Bookkeeping or Accounting (ICB or equivalent)', minNqf: 4, maxNqf: 5, aliases: ['debtors clerk', 'creditors clerk', 'accounts payable', 'accounts receivable'] },
  { title: 'Credit Controller', sector: 'Sales, Admin & Services', typicalQualification: 'National Certificate in Credit Management or Bookkeeping + credit control experience', minNqf: 4, maxNqf: 5 },
  { title: 'Procurement Administrator', sector: 'Sales, Admin & Services', typicalQualification: 'National Certificate in Supply Chain or Procurement + experience', minNqf: 4, maxNqf: 5 },
  { title: 'HR Administrator / Onboarding Administrator', sector: 'Sales, Admin & Services', typicalQualification: 'National Certificate or Diploma in Human Resource Management or Administration', minNqf: 4, maxNqf: 6, aliases: ['hr administrator', 'hr clerk'] },
  { title: 'Payroll Clerk', sector: 'Sales, Admin & Services', typicalQualification: 'National Certificate in Payroll Administration', minNqf: 4, maxNqf: 5 },
  { title: 'Leave / Benefits Administrator', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + HR administration experience', minNqf: 4, maxNqf: 5 },
  { title: 'Travel Administrator', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + travel booking systems experience', minNqf: 4 },
  { title: 'Fleet Administrator', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + fleet administration experience', minNqf: 4 },
  { title: 'Tenders / Bid Administrator', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + tender administration experience', minNqf: 4 },
  { title: 'Document Controller (Admin)', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + document control systems experience or short course', minNqf: 4 },
  { title: 'Customer Service Agent / Representative', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + customer service training', minNqf: 4, aliases: ['customer service rep'] },
  { title: 'Call Centre Team Leader / Supervisor', sector: 'Sales, Admin & Services', typicalQualification: 'Call centre experience + supervisory skills; National Certificate advantageous', minNqf: 4, maxNqf: 5 },
  { title: 'Customer Experience Manager', sector: 'Sales, Admin & Services', typicalQualification: 'National Diploma or Bachelor + customer experience experience', minNqf: 6, maxNqf: 7 },
  { title: 'Complaints Handler', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + complaints handling experience', minNqf: 4 },
  { title: 'Security Officer', sector: 'Sales, Admin & Services', typicalQualification: 'PSIRA registration (Grade C or higher as required) + relevant training', minNqf: 2, maxNqf: 4, registrationBody: 'PSIRA', aliases: ['security guard'] },
  { title: 'Security Supervisor', sector: 'Sales, Admin & Services', typicalQualification: 'PSIRA registration + supervisory experience', minNqf: 4, registrationBody: 'PSIRA' },
  { title: 'Cashier', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + cashier training', minNqf: 4, aliases: ['till operator'] },
  { title: 'Stock Controller / Inventory Clerk', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + inventory systems experience', minNqf: 4, aliases: ['inventory controller', 'stock taker', 'storeman'] },
  { title: 'Dispatch / Receiving Clerk', sector: 'Sales, Admin & Services', typicalQualification: 'Matric + warehouse or dispatch experience', minNqf: 4, aliases: ['dispatch clerk', 'receiving clerk'] },
  { title: 'General Worker / Cleaner (support services)', sector: 'Sales, Admin & Services', typicalQualification: 'ABET Level 4 or Matric preferred + cleaning training', minNqf: 1, maxNqf: 4, aliases: ['general worker', 'cleaner', 'hygiene assistant', 'domestic worker', 'porter', 'messenger'] },
  { title: 'Cleaning Supervisor', sector: 'Sales, Admin & Services', typicalQualification: 'Cleaning experience + supervisory training', minNqf: 1, maxNqf: 4 },
  // Common SA Entry-Level / Service Titles retained for search coverage
  { title: 'Intern / Graduate Trainee', sector: 'Sales, Admin & Services', typicalQualification: 'Relevant National Diploma or Bachelor’s Degree (NQF 6–7)', minNqf: 6, maxNqf: 7, aliases: ['intern', 'graduate trainee'] },
  { title: 'Learnership Trainee', sector: 'Sales, Admin & Services', typicalQualification: 'Grade 10–12 / Matric (NQF 2–4) depending on SETA learnership', minNqf: 2, maxNqf: 4, aliases: ['learnership'] },
  { title: 'Apprentice', sector: 'Trades', typicalQualification: 'Matric with Maths & Science or NATED N2/N3 / NC(V) L4', minNqf: 3, maxNqf: 4, aliases: ['artisan trainee'] },
  { title: 'Petrol Attendant', sector: 'Sales, Admin & Services', typicalQualification: 'Grade 10–12 / ABET Level 4 + forecourt training', minNqf: 1, maxNqf: 4 },
  { title: 'Waiter / Waitress', sector: 'Creative & Hospitality', typicalQualification: 'Grade 10–12 / Matric + hospitality service experience', minNqf: 2, maxNqf: 4 },
  { title: 'Barista', sector: 'Creative & Hospitality', typicalQualification: 'Matric + barista / coffee preparation training', minNqf: 4 },
  { title: 'Gardener / Groundskeeper', sector: 'Science & Agriculture', typicalQualification: 'ABET Level 4 or Grade 10–12 + horticulture experience', minNqf: 1, maxNqf: 4 },
  { title: 'Farm Worker', sector: 'Science & Agriculture', typicalQualification: 'ABET Level 1–4 / on-the-job agricultural training', minNqf: 1, maxNqf: 2 },
  { title: 'Bank Teller', sector: 'Business & Law', typicalQualification: 'Matric (NQF 4) + banking induction / FAIS where required', minNqf: 4 },
  { title: 'Packer / Picker', sector: 'Safety, Transport & Mining', typicalQualification: 'Grade 10–12 / ABET Level 4 + warehouse training', minNqf: 1, maxNqf: 4 },
  { title: 'Loader / Offloader', sector: 'Safety, Transport & Mining', typicalQualification: 'ABET Level 4 / Grade 10–12 + safety induction', minNqf: 1, maxNqf: 4 },
  { title: 'Teaching Assistant / Educator Assistant', sector: 'Education & Social Services', typicalQualification: 'Matric (NQF 4) + education support training', minNqf: 4 },
  { title: 'Kitchen Hand / Sculler', sector: 'Creative & Hospitality', typicalQualification: 'ABET Level 4 / Grade 10–12 + food hygiene training', minNqf: 1, maxNqf: 4 },
] as const;

function normalizeTitleLookup(raw: string): string {
  return String(raw || '')
    .toLowerCase()
    .replace(/\b(?:grade|level|tier|post|class)\s*[-:]?\s*(?:\d+|[a-z]\d?)\b/gi, ' ')
    .replace(/\b(?:junior|senior|lead|principal|chief|assistant|deputy|trainee|intern|temp|temporary|contract|permanent|locum|relief|acting|night|day|weekend)\b/gi, ' ')
    .replace(/[^a-z0-9\s/+&-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Finds the closest canonical South African job title record from the upgraded 600+ DB.
 * Returns null if the job title is genuinely unrecognized (signaling AI to step in).
 */
export function findCanonicalSaJobTitle(rawTitle: string): {
  record: SaJobTitleRecord;
  confidence: number;
  matchKind: 'exact' | 'alias' | 'fuzzy';
} | null {
  const inputRaw = String(rawTitle || '').trim();
  if (!inputRaw || inputRaw.length < 2) return null;

  const exactLower = inputRaw.toLowerCase().replace(/\s+/g, ' ').trim();
  const norm = normalizeTitleLookup(inputRaw);
  const inputTokens = Array.from(
    new Set(
      norm
        .split(/[\s/+&-]+/)
        .map((t) => t.trim())
        .filter((t) => t.length >= 2)
    )
  );

  // 1. Exact full title or exact alias match
  for (const rec of SA_JOB_TITLES_DB) {
    const titleLow = rec.title.toLowerCase();
    if (titleLow === exactLower || titleLow.split('/').map((s) => s.trim()).includes(exactLower)) {
      return { record: rec, confidence: 1.0, matchKind: 'exact' };
    }
    if (rec.aliases?.some((a) => a.toLowerCase() === exactLower)) {
      return { record: rec, confidence: 0.98, matchKind: 'alias' };
    }
  }

  // 2. Normalized title / alias match (handles "Junior Electrician", "Nurse Grade 2", etc.)
  if (norm.length >= 3) {
    for (const rec of SA_JOB_TITLES_DB) {
      const titleParts = rec.title
        .split('/')
        .map((s) => normalizeTitleLookup(s.replace(/\([^)]*\)/g, '')))
        .filter(Boolean);
      if (titleParts.some((p) => p === norm)) {
        return { record: rec, confidence: 0.94, matchKind: 'exact' };
      }
      if (rec.aliases?.some((a) => normalizeTitleLookup(a) === norm)) {
        return { record: rec, confidence: 0.92, matchKind: 'alias' };
      }
    }
  }

  // 3. Token overlap scoring with strict threshold so unknown titles return null (triggering AI!)
  if (inputTokens.length === 0) return null;
  let best: { record: SaJobTitleRecord; score: number } | null = null;
  for (const rec of SA_JOB_TITLES_DB) {
    const phraseNorm = normalizeTitleLookup(
      `${rec.title.replace(/[()]/g, ' ')} ${(rec.aliases || []).join(' ')}`
    );
    const recTokens = new Set(
      phraseNorm
        .split(/[\s/+&-]+/)
        .map((t) => t.trim())
        .filter((t) => t.length >= 2)
    );
    if (recTokens.size === 0) continue;

    // Exact phrase containment check
    if (norm.length >= 5 && phraseNorm.includes(norm)) {
      const score = 0.85;
      if (!best || score > best.score) best = { record: rec, score };
      continue;
    }

    let hits = 0;
    for (const t of inputTokens) {
      if (recTokens.has(t)) hits++;
    }
    if (hits === 0) continue;

    const precision = hits / inputTokens.length;
    const titleOnlyNorm = normalizeTitleLookup(rec.title.replace(/\([^)]*\)/g, ''));
    const titleTokens = titleOnlyNorm.split(/[\s/+&-]+/).filter((t) => t.length >= 2);
    const titleRecall = titleTokens.length > 0 ? hits / titleTokens.length : 0;
    const combined = precision * 0.6 + titleRecall * 0.4;

    if (combined >= 0.72 && (!best || combined > best.score)) {
      best = { record: rec, score: combined };
    }
  }

  if (!best) return null;
  return {
    record: best.record,
    confidence: Number(best.score.toFixed(2)),
    matchKind: 'fuzzy',
  };
}
