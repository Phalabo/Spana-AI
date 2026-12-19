import {
  normalizeSearchText,
  SA_CERTIFICATIONS_TRAINING_DIRECTORY,
  searchLocalSaCollegeCoursesFiltered,
  type CollegeCourseFilterContext,
} from './saInstitutionsCourses.ts';
import { SA_JOB_TITLES_DB } from './saJobTitlesDb.ts';

export type SaSearchKind =
  | 'professional_title'
  | 'job_title'
  | 'company'
  | 'certification'
  | 'registration'
  | 'university_qualification'
  | 'college_course';

export interface SaSearchEntry {
  name: string;
  subCategory: string;
  aliases?: string[];
  /** Optional level tags used to narrow university qualifications (e.g. 'bachelor', 'honours', 'master', 'phd', 'diploma', 'higher certificate') */
  levelTags?: string[];
  /** Value placed in the field when selected (defaults to name; e.g. strips certification provider). */
  selectValue?: string;
}

const CORE_EXTRA_JOB_TITLES: SaSearchEntry[] = [
  { name: 'Domestic Worker', subCategory: 'Facilities & Care', aliases: ['housekeeper', 'helper'] },
  { name: 'Packer / Picker', subCategory: 'Warehousing & Logistics', aliases: ['warehouse picker', 'packing'] },
  { name: 'Loader / Offloader', subCategory: 'Warehousing & Logistics' },
  { name: 'Porter / Messenger', subCategory: 'General & Entry Level' },
  { name: 'Petrol Attendant', subCategory: 'Fuel & Retail' },
  { name: 'Kitchen Hand / Sculler', subCategory: 'Hospitality & Food' },
  { name: 'Waiter / Waitress', subCategory: 'Hospitality & Food' },
  { name: 'Barista', subCategory: 'Hospitality & Food' },
  { name: 'Gardener / Groundskeeper', subCategory: 'Facilities & Agriculture' },
  { name: 'Farm Worker', subCategory: 'Agriculture' },
  { name: 'Intern / Graduate Trainee', subCategory: 'Entry Level & Graduate' },
  { name: 'Learnership Trainee', subCategory: 'Entry Level & SETA' },
  { name: 'Apprentice', subCategory: 'Trade & Artisan Trainee' },
  { name: 'Driver (Code 8 / Code 10 / Code 14)', subCategory: 'Transport & Fleet', aliases: ['delivery driver', 'truck driver', 'code 14', 'code 10'] },
  { name: 'Machine Operator', subCategory: 'Manufacturing & Mining' },
  { name: 'Bank Teller', subCategory: 'Banking & Financial Services' },
  { name: 'Teaching Assistant / Educator Assistant', subCategory: 'Education' },
  { name: 'Team Leader', subCategory: 'Supervision & Management' },
  { name: 'Store Manager', subCategory: 'Management · Retail' },
  { name: 'Branch Manager', subCategory: 'Management · Banking & Retail' },
  { name: 'Warehouse Manager', subCategory: 'Management · Logistics' },
  { name: 'Sales Manager', subCategory: 'Management · Sales' },
  { name: 'Marketing Manager', subCategory: 'Management · Marketing' },
  { name: 'Finance Manager', subCategory: 'Middle Management · Finance' },
  { name: 'Human Resources Manager', subCategory: 'Middle Management · HR' },
  { name: 'Maintenance Manager / Engineering Manager', subCategory: 'Middle Management · Engineering' },
  { name: 'Supply Chain Manager', subCategory: 'Middle Management · Logistics' },
  { name: 'IT Manager / Head of IT', subCategory: 'Senior Management · IT' },
  { name: 'Regional Manager', subCategory: 'Senior Management' },
  { name: 'General Manager (GM)', subCategory: 'Senior Management' },
  { name: 'Head of Department (HOD)', subCategory: 'Senior Management' },
  { name: 'Operations Director', subCategory: 'Executive & C-Suite' },
  { name: 'Managing Director (MD)', subCategory: 'Executive & C-Suite' },
  { name: 'Chief Financial Officer (CFO)', subCategory: 'Executive & C-Suite' },
  { name: 'Chief Operating Officer (COO)', subCategory: 'Executive & C-Suite' },
  { name: 'Chief Executive Officer (CEO)', subCategory: 'Executive & C-Suite' },
  { name: 'Chief Information Officer (CIO)', subCategory: 'Executive & C-Suite' },
  { name: 'Chief Technology Officer (CTO)', subCategory: 'Executive & C-Suite' },
];

export const SA_JOB_TITLES_CATALOG: SaSearchEntry[] = (() => {
  const seen = new Set<string>();
  const out: SaSearchEntry[] = [];
  for (const r of SA_JOB_TITLES_DB) {
    const key = normalizeSearchText(r.title);
    if (seen.has(key)) continue;
    seen.add(key);
    const nqfSpan =
      r.maxNqf && r.maxNqf !== r.minNqf ? `NQF ${r.minNqf}–${r.maxNqf}` : `NQF ${r.minNqf}`;
    const subParts = [r.sector, nqfSpan];
    if (r.registrationBody) subParts.push(r.registrationBody);
    out.push({
      name: r.title,
      subCategory: subParts.join(' · '),
      aliases: [...(r.aliases || []), r.typicalQualification],
    });
  }
  for (const extra of CORE_EXTRA_JOB_TITLES) {
    const key = normalizeSearchText(extra.name);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(extra);
  }
  return out;
})();

export const SA_COMPANIES_CATALOG: SaSearchEntry[] = [
  // Retail & FMCG
  { name: 'Shoprite Holdings (Shoprite / Checkers / Usave)', subCategory: 'Retail & FMCG', aliases: ['Shoprite', 'Checkers', 'Usave', 'Sixty60'] },
  { name: 'Pick n Pay', subCategory: 'Retail & FMCG', aliases: ['Boxer', 'PnP'] },
  { name: 'Woolworths South Africa', subCategory: 'Retail & FMCG', aliases: ['Woolworths'] },
  { name: 'SPAR Group', subCategory: 'Retail & FMCG', aliases: ['Superspar', 'Tops'] },
  { name: 'Clicks Group', subCategory: 'Retail & Pharmacy' },
  { name: 'Dis-Chem Pharmacies', subCategory: 'Retail & Pharmacy' },
  { name: 'Mr Price Group', subCategory: 'Retail & Apparel', aliases: ['MRP'] },
  { name: 'Pepkor Holdings (PEP / Ackermans)', subCategory: 'Retail & Apparel', aliases: ['PEP', 'Ackermans', 'Tekkie Town'] },
  { name: 'The Foschini Group (TFG)', subCategory: 'Retail & Apparel', aliases: ['Foschini', 'Markham', 'Sportscene'] },
  { name: 'Truworths International', subCategory: 'Retail & Apparel' },
  { name: 'Massmart (Makro / Game / Builders)', subCategory: 'Retail & Wholesale', aliases: ['Makro', 'Game', 'Builders Warehouse'] },
  { name: 'Tiger Brands', subCategory: 'FMCG & Manufacturing' },
  { name: 'Distell / Heineken Beverages SA', subCategory: 'FMCG & Beverages' },
  { name: 'Coca-Cola Beverages South Africa (CCBSA)', subCategory: 'FMCG & Beverages' },
  // Banking, Finance & Insurance
  { name: 'Standard Bank Group', subCategory: 'Banking & Finance', aliases: ['SBSA'] },
  { name: 'First National Bank (FNB / FirstRand)', subCategory: 'Banking & Finance', aliases: ['FNB', 'FirstRand', 'RMB', 'WesBank'] },
  { name: 'Absa Group', subCategory: 'Banking & Finance' },
  { name: 'Nedbank Group', subCategory: 'Banking & Finance' },
  { name: 'Capitec Bank', subCategory: 'Banking & Finance' },
  { name: 'Discovery Limited', subCategory: 'Insurance & Health' },
  { name: 'Sanlam Group', subCategory: 'Insurance & Investments' },
  { name: 'Old Mutual South Africa', subCategory: 'Insurance & Investments' },
  { name: 'Momentum Metropolitan', subCategory: 'Insurance & Investments' },
  { name: 'Outsurance', subCategory: 'Insurance' },
  { name: 'African Bank', subCategory: 'Banking & Finance' },
  { name: 'TymeBank', subCategory: 'Banking & Finance' },
  // Mining, Metals & Energy (incl. Limpopo Phalaborwa / Polokwane / Lephalale / Burgersfort hubs)
  { name: 'Palabora Mining Company (PMC)', subCategory: 'Mining · Phalaborwa, Limpopo', aliases: ['Phalaborwa', 'PMC', 'Copper'] },
  { name: 'Foskor (Phalaborwa)', subCategory: 'Mining & Chemicals · Limpopo', aliases: ['Phalaborwa', 'Foskor'] },
  { name: 'Anglo American Platinum (Amplats)', subCategory: 'Mining & Metals', aliases: ['Anglo', 'Mogalakwena', 'Polokwane'] },
  { name: 'Impala Platinum (Implats)', subCategory: 'Mining & Metals' },
  { name: 'Sibanye-Stillwater', subCategory: 'Mining & Metals' },
  { name: 'Exxaro Resources', subCategory: 'Mining & Energy', aliases: ['Grootegeluk', 'Lephalale'] },
  { name: 'De Beers Group (Venetia Mine)', subCategory: 'Mining · Musina, Limpopo', aliases: ['Venetia', 'De Beers'] },
  { name: 'Sasol Limited', subCategory: 'Energy & Chemicals' },
  { name: 'Eskom Holdings', subCategory: 'Energy & Utilities' },
  { name: 'Harmony Gold', subCategory: 'Mining & Metals' },
  { name: 'Gold Fields', subCategory: 'Mining & Metals' },
  { name: 'Glencore South Africa', subCategory: 'Mining & Metals' },
  { name: 'Kumba Iron Ore', subCategory: 'Mining & Metals' },
  { name: 'Samancor Chrome', subCategory: 'Mining & Metals' },
  { name: 'Northam Platinum', subCategory: 'Mining & Metals', aliases: ['Booysendal', 'Zondereinde'] },
  { name: 'African Rainbow Minerals (ARM)', subCategory: 'Mining & Metals' },
  { name: 'Engen Petroleum', subCategory: 'Energy & Fuel' },
  { name: 'Shell South Africa', subCategory: 'Energy & Fuel' },
  { name: 'BP Southern Africa', subCategory: 'Energy & Fuel' },
  // Telecoms & Tech
  { name: 'Vodacom South Africa', subCategory: 'Telecoms & Technology' },
  { name: 'MTN South Africa', subCategory: 'Telecoms & Technology' },
  { name: 'Telkom South Africa', subCategory: 'Telecoms & Technology', aliases: ['Openserve', 'BCX'] },
  { name: 'Cell C', subCategory: 'Telecoms & Technology' },
  { name: 'Rain Networks', subCategory: 'Telecoms & Technology' },
  { name: 'Dimension Data / NTT DATA', subCategory: 'Information Technology' },
  { name: 'Takealot Group', subCategory: 'E-Commerce & Logistics', aliases: ['Mr D'] },
  { name: 'Naspers / MultiChoice Group', subCategory: 'Media & Technology', aliases: ['DStv', 'Showmax'] },
  { name: 'EOH / iOCO', subCategory: 'Information Technology' },
  // Healthcare & Pharmaceuticals
  { name: 'Netcare Limited', subCategory: 'Healthcare' },
  { name: 'Mediclinic Southern Africa', subCategory: 'Healthcare' },
  { name: 'Life Healthcare', subCategory: 'Healthcare' },
  { name: 'Department of Health (South Africa)', subCategory: 'Public Healthcare' },
  { name: 'Aspen Pharmacare', subCategory: 'Pharmaceuticals' },
  { name: 'Adcock Ingram', subCategory: 'Pharmaceuticals' },
  // Logistics, Transport & Hospitality
  { name: 'Transnet SOC Ltd', subCategory: 'Logistics & Rail' },
  { name: 'Barloworld Logistics / Equipment', subCategory: 'Logistics & Industrial' },
  { name: 'Imperial Logistics (DP World)', subCategory: 'Logistics & Supply Chain' },
  { name: 'Super Group', subCategory: 'Logistics & Fleet' },
  { name: 'The Courier Guy', subCategory: 'Courier & Logistics' },
  { name: 'DHL South Africa', subCategory: 'Courier & Logistics' },
  { name: 'Sun International', subCategory: 'Hospitality & Gaming' },
  { name: 'Southern Sun / Tsogo Sun', subCategory: 'Hospitality & Hotels' },
  { name: 'SANParks (Kruger National Park)', subCategory: 'Tourism & Conservation', aliases: ['Kruger', 'Phalaborwa Gate'] },
  { name: 'KFC South Africa', subCategory: 'Hospitality & QSR' },
  { name: 'Nando’s South Africa', subCategory: 'Hospitality & QSR', aliases: ["Nando's"] },
  { name: 'Spur Corporation', subCategory: 'Hospitality & QSR' },
  { name: 'Famous Brands (Steers / Wimpy / Debonairs)', subCategory: 'Hospitality & QSR' },
  // Public Sector, SOEs & Municipalities
  { name: 'South African Revenue Service (SARS)', subCategory: 'Public Sector' },
  { name: 'Department of Education', subCategory: 'Public Sector' },
  { name: 'South African Police Service (SAPS)', subCategory: 'Public Sector' },
  { name: 'Limpopo Provincial Government', subCategory: 'Public Sector · Limpopo' },
  { name: 'Polokwane Local Municipality', subCategory: 'Local Government · Limpopo' },
  { name: 'Ba-Phalaborwa Local Municipality', subCategory: 'Local Government · Limpopo', aliases: ['Phalaborwa Municipality'] },
  { name: 'Greater Tzaneen Local Municipality', subCategory: 'Local Government · Limpopo' },
  { name: 'Mopani District Municipality', subCategory: 'Local Government · Limpopo' },
  { name: 'Capricorn District Municipality', subCategory: 'Local Government · Limpopo' },
  { name: 'Vhembe District Municipality', subCategory: 'Local Government · Limpopo' },
  { name: 'City of Johannesburg', subCategory: 'Local Government · Gauteng' },
  { name: 'City of Tshwane', subCategory: 'Local Government · Gauteng' },
  { name: 'City of Cape Town', subCategory: 'Local Government · Western Cape' },
  { name: 'eThekwini Municipality', subCategory: 'Local Government · KwaZulu-Natal' },
  { name: 'South African Post Office (SAPO)', subCategory: 'Public Sector / SOE' },
  { name: 'SANRAL (SA National Roads Agency)', subCategory: 'Public Sector / Infrastructure' },
  { name: 'Rand Water', subCategory: 'Utilities & Water' },
  // Construction, Engineering & Security
  { name: 'Murray & Roberts', subCategory: 'Engineering & Construction' },
  { name: 'WBHO Construction', subCategory: 'Construction' },
  { name: 'Aveng Group', subCategory: 'Engineering & Construction' },
  { name: 'Bidvest Group', subCategory: 'Services & Industrial', aliases: ['Bidvest Protea Coin', 'Bidvest Steiner'] },
  { name: 'Fidelity Services Group (ADT)', subCategory: 'Security Services', aliases: ['ADT', 'Fidelity'] },
  { name: 'G4S South Africa', subCategory: 'Security Services' },
  // Consulting & Accounting
  { name: 'PwC South Africa', subCategory: 'Audit & Consulting' },
  { name: 'Deloitte South Africa', subCategory: 'Audit & Consulting' },
  { name: 'KPMG South Africa', subCategory: 'Audit & Consulting' },
  { name: 'EY South Africa', subCategory: 'Audit & Consulting' },
  { name: 'BDO South Africa', subCategory: 'Audit & Advisory' },
];

export const SA_PROFESSIONAL_REGISTRATIONS_CATALOG: SaSearchEntry[] = [
  { name: 'Registered Professional Nurse - SANC', subCategory: 'Healthcare Statutory', aliases: ['sanc', 'south african nursing council', 'nurse', 'rn'] },
  { name: 'Enrolled Nurse (EN) - SANC', subCategory: 'Healthcare Statutory', aliases: ['sanc', 'en', 'nurse'] },
  { name: 'Enrolled Nursing Auxiliary (ENA) - SANC', subCategory: 'Healthcare Statutory', aliases: ['sanc', 'ena', 'nurse'] },
  { name: 'Registered Practitioner - HPCSA', subCategory: 'Healthcare Statutory', aliases: ['hpcsa', 'medical', 'paramedic', 'health professions'] },
  { name: 'Registered Pharmacist / Pharmacist Assistant - SAPC', subCategory: 'Healthcare Statutory', aliases: ['sapc', 'pharmacy'] },
  { name: 'Allied Health Professions Registration - AHPCSA', subCategory: 'Healthcare Statutory', aliases: ['ahpcsa'] },
  { name: 'Professional Engineer (Pr Eng) - ECSA', subCategory: 'Engineering Statutory', aliases: ['ecsa', 'pr eng'] },
  { name: 'Professional Engineering Technologist (Pr Tech Eng) - ECSA', subCategory: 'Engineering Statutory', aliases: ['ecsa', 'pr tech'] },
  { name: 'Professional Engineering Technician (Pr Techni Eng) - ECSA', subCategory: 'Engineering Statutory', aliases: ['ecsa', 'technician'] },
  { name: 'Candidate Engineer / Technologist - ECSA', subCategory: 'Engineering Statutory', aliases: ['ecsa', 'candidate'] },
  { name: 'Construction Health & Safety Officer (CHSO) - SACPCMP', subCategory: 'Construction Statutory', aliases: ['sacpcmp', 'chso', 'safety'] },
  { name: 'Professional Construction Manager (Pr CM) - SACPCMP', subCategory: 'Construction Statutory', aliases: ['sacpcmp', 'pr cm'] },
  { name: 'Registered Geomatics / Land Surveyor - SAGC (PLATO)', subCategory: 'Built Environment Statutory', aliases: ['plato', 'sagc', 'surveyor'] },
  { name: 'Registered Architectural Professional - SACAP', subCategory: 'Built Environment Statutory', aliases: ['sacap', 'architect'] },
  { name: 'Registered Quantity Surveyor (PrQS) - SACQSP', subCategory: 'Built Environment Statutory', aliases: ['sacqsp', 'qs'] },
  { name: 'Educator Registration - SACE', subCategory: 'Education Statutory', aliases: ['sace', 'teacher', 'educator', 'south african council for educators'] },
  { name: 'Registered Social Worker - SACSSP', subCategory: 'Social Services Statutory', aliases: ['sacssp', 'social worker'] },
  { name: 'Grade A Security Officer Registration - PSIRA', subCategory: 'Security Statutory', aliases: ['psira', 'grade a'] },
  { name: 'Grade B Security Officer Registration - PSIRA', subCategory: 'Security Statutory', aliases: ['psira', 'grade b'] },
  { name: 'Grade C Security Officer Registration - PSIRA', subCategory: 'Security Statutory', aliases: ['psira', 'grade c'] },
  { name: 'Grade D / E Security Officer Registration - PSIRA', subCategory: 'Security Statutory', aliases: ['psira', 'grade d', 'grade e'] },
  { name: 'Chartered Accountant CA(SA) - SAICA', subCategory: 'Finance Statutory', aliases: ['saica', 'ca(sa)', 'casa'] },
  { name: 'Professional Accountant (SA) - SAIPA', subCategory: 'Finance Statutory', aliases: ['saipa'] },
  { name: 'Registered Tax Practitioner - SAIT', subCategory: 'Finance & Tax Statutory', aliases: ['sait', 'sars', 'tax'] },
  { name: 'Registered Auditor (RA) - IRBA', subCategory: 'Audit Statutory', aliases: ['irba', 'auditor'] },
  { name: 'Chartered Management Accountant - CIMA / CGMA', subCategory: 'Finance Professional Body', aliases: ['cima', 'cgma'] },
  { name: 'Chartered Certified Accountant - ACCA', subCategory: 'Finance Professional Body', aliases: ['acca'] },
  { name: 'Business Accountant in Practice - SAIBA / CIBA', subCategory: 'Finance Professional Body', aliases: ['saiba', 'ciba'] },
  { name: 'Certified Bookkeeper Member - ICB', subCategory: 'Bookkeeping Body', aliases: ['icb'] },
  { name: 'Chartered / Registered HR Practitioner - SABPP', subCategory: 'HR Statutory', aliases: ['sabpp', 'hr', 'sdf'] },
  { name: 'Admitted Attorney - LPC', subCategory: 'Legal Statutory', aliases: ['lpc', 'attorney', 'lawyer', 'legal practice council'] },
  { name: 'Admitted Advocate - LPC', subCategory: 'Legal Statutory', aliases: ['lpc', 'advocate', 'legal practice council'] },
  { name: 'Technical / Grad / Chartered OHS Member - SAIOSH', subCategory: 'SHEQ Professional Body', aliases: ['saiosh', 'ohs', 'safety'] },
  { name: 'Procurement & Supply Professional - CIPS', subCategory: 'Supply Chain Body', aliases: ['cips', 'mcips'] },
  { name: 'Professional Natural Scientist (Pr Sci Nat) - SACNASP', subCategory: 'Science Statutory', aliases: ['sacnasp', 'scientist'] },
  { name: 'Registered Assessor / Moderator - ETDP SETA', subCategory: 'Training Registration', aliases: ['etdp', 'assessor', 'moderator'] },
  { name: 'Key Individual / Representative (RE5 / RE1) - FSCA', subCategory: 'Financial Advisory Statutory', aliases: ['fsca', 'fais', 're5', 're1'] },
  { name: 'Construction Contractor Registration - CIDB', subCategory: 'Construction Statutory', aliases: ['cidb'] },
  { name: 'Registered Home Builder - NHBRC', subCategory: 'Construction Statutory', aliases: ['nhbrc'] },
  { name: 'Wireman’s Licence / Master Electrician - DoEL', subCategory: 'Electrical Statutory', aliases: ['wireman', 'doel', 'electrician', "wireman's"] },
  { name: 'Dentist / Dental Therapist / Oral Hygienist - HPCSA', subCategory: 'Healthcare Statutory', aliases: ['hpcsa', 'dentist', 'dental', 'oral hygienist', 'bds', 'bchd'] },
  { name: 'Physiotherapist / Occupational Therapist - HPCSA', subCategory: 'Healthcare Statutory', aliases: ['hpcsa', 'physiotherapist', 'occupational therapist'] },
  { name: 'Psychologist (Clinical / Counselling / Industrial) - HPCSA', subCategory: 'Healthcare Statutory', aliases: ['hpcsa', 'psychologist'] },
  { name: 'Dietitian / Nutritionist - HPCSA', subCategory: 'Healthcare Statutory', aliases: ['hpcsa', 'dietitian', 'dietician', 'nutritionist'] },
  { name: 'Radiographer / Optometrist - HPCSA', subCategory: 'Healthcare Statutory', aliases: ['hpcsa', 'radiographer', 'sonographer', 'optometrist'] },
  { name: 'Registered Veterinarian / Para-Veterinary - SAVC', subCategory: 'Veterinary Statutory', aliases: ['savc', 'south african veterinary council', 'veterinarian', 'vet', 'animal health technician'] },
  { name: 'Property Practitioner / Estate Agent - PPRA (formerly EAAB)', subCategory: 'Property Statutory', aliases: ['ppra', 'eaab', 'estate agent', 'fidelity fund certificate', 'ffc'] },
  { name: 'Fellow / Associate Actuary - ASSA', subCategory: 'Actuarial Professional Body', aliases: ['assa', 'actuary', 'actuarial society'] },
  { name: 'Accounting Technician - AAT(SA)', subCategory: 'Finance Professional Body', aliases: ['aat', 'aat(sa)'] },
  { name: 'Company Secretary / Chartered Governance Professional - CGISA', subCategory: 'Governance Professional Body', aliases: ['cgisa', 'cssa', 'company secretary'] },
  { name: 'Registered Occupational Hygienist - SAIOH', subCategory: 'SHEQ Professional Body', aliases: ['saioh', 'occupational hygiene'] },
  { name: 'Solar PV GreenCard Installer - SAPVIA', subCategory: 'Energy Registration', aliases: ['sapvia', 'pv greencard', 'solar'] },
  { name: 'Field Guide Registration - FGASA / National Registrar of Tourist Guides', subCategory: 'Tourism Registration', aliases: ['fgasa', 'tourist guide', 'game ranger'] },
  { name: 'Foreign Qualification Evaluation (SCOE) - SAQA DFQEAS', subCategory: 'Qualification Evaluation', aliases: ['saqa', 'dfqeas', 'scoe', 'foreign qualification'] },
  { name: 'Government Certificate of Competency (Factories / Mines) - GCC', subCategory: 'Engineering Statutory', aliases: ['gcc', 'mines', 'factories'] },
];

export const SA_UNIVERSITY_QUALIFICATIONS_CATALOG: SaSearchEntry[] = [
  // Higher Certificate / Diploma (NQF 5-6)
  { name: 'Business Management', subCategory: 'Higher Certificate / Degree', aliases: ['higher certificate business', 'bcom business management', 'bba'], levelTags: ['higher certificate', 'nqf 5', 'bachelor', 'nqf 7'] },
  { name: 'Information Technology', subCategory: 'Certificate / Diploma / Degree', aliases: ['it', 'bsc it', 'diploma it', 'higher certificate it'], levelTags: ['higher certificate', 'diploma', 'bachelor', 'nqf 5', 'nqf 6', 'nqf 7'] },
  { name: 'Accounting Sciences', subCategory: 'Higher Certificate / BCompt', aliases: ['bcompt', 'unisa accounting', 'accounting'], levelTags: ['higher certificate', 'bachelor', 'nqf 5', 'nqf 7'] },
  { name: 'Nursing', subCategory: 'Nursing / Health Sciences', aliases: ['bcur', 'bnurs', 'sanc r169', 'sanc r171', 'sanc r425', 'higher certificate nursing', 'diploma nursing'], levelTags: ['higher certificate', 'diploma', 'bachelor', 'professional', 'nqf 5', 'nqf 6', 'nqf 7', 'nqf 8'] },
  { name: 'Paralegal Studies', subCategory: 'Law / Paralegal', aliases: ['higher certificate law', 'law', 'paralegal'], levelTags: ['higher certificate', 'nqf 5'] },
  { name: 'Accounting / Internal Auditing', subCategory: 'Finance & Audit', aliases: ['diploma accounting', 'advanced diploma accounting', 'internal audit'], levelTags: ['diploma', 'advanced diploma', 'nqf 6', 'nqf 7'] },
  { name: 'Electrical Engineering', subCategory: 'Engineering', aliases: ['beng electrical', 'diploma electrical', 'btech electrical'], levelTags: ['diploma', 'btech', 'bachelor', 'professional', 'nqf 6', 'nqf 7', 'nqf 8'] },
  { name: 'Mechanical Engineering', subCategory: 'Engineering', aliases: ['beng mechanical', 'diploma mechanical', 'btech mechanical'], levelTags: ['diploma', 'btech', 'bachelor', 'professional', 'nqf 6', 'nqf 7', 'nqf 8'] },
  { name: 'Civil Engineering', subCategory: 'Engineering', aliases: ['beng civil', 'diploma civil', 'btech civil'], levelTags: ['diploma', 'btech', 'bachelor', 'professional', 'nqf 6', 'nqf 7', 'nqf 8'] },
  { name: 'Mining Engineering', subCategory: 'Engineering', aliases: ['beng mining', 'btech mining'], levelTags: ['btech', 'bachelor', 'professional', 'nqf 7', 'nqf 8'] },
  { name: 'Chemical Engineering', subCategory: 'Engineering', aliases: ['beng chemical', 'btech chemical'], levelTags: ['btech', 'bachelor', 'professional', 'nqf 7', 'nqf 8'] },
  { name: 'Human Resource Management', subCategory: 'Commerce & HR', aliases: ['bcom hr', 'diploma hr', 'hrm'], levelTags: ['diploma', 'bachelor', 'nqf 6', 'nqf 7'] },
  { name: 'Public Management / Administration', subCategory: 'Public Sector', aliases: ['badmin', 'diploma public management', 'advanced diploma public', 'mpa'], levelTags: ['diploma', 'advanced diploma', 'bachelor', 'master', 'nqf 6', 'nqf 7', 'nqf 9'] },
  { name: 'Supply Chain & Logistics Management', subCategory: 'Supply Chain', aliases: ['diploma logistics', 'bcom supply chain'], levelTags: ['diploma', 'bachelor', 'nqf 6', 'nqf 7'] },
  { name: 'Marketing Management', subCategory: 'Commerce & Marketing', aliases: ['bcom marketing', 'diploma marketing'], levelTags: ['diploma', 'bachelor', 'nqf 6', 'nqf 7'] },
  { name: 'Tourism / Hospitality Management', subCategory: 'Tourism & Hospitality', aliases: ['diploma tourism', 'hospitality'], levelTags: ['diploma', 'nqf 6'] },
  { name: 'Safety Management (OHS)', subCategory: 'Health & Safety', aliases: ['ohs', 'sheq', 'safety'], levelTags: ['diploma', 'nqf 6'] },
  // Commerce, Science, Humanities, Health, Law
  { name: 'Accounting', subCategory: 'Commerce & Finance', aliases: ['bcom accounting', 'bacc', 'cta', 'pgda', 'saica'], levelTags: ['bachelor', 'honours', 'cta', 'pgdip', 'nqf 7', 'nqf 8'] },
  { name: 'Financial Management', subCategory: 'Commerce & Finance', aliases: ['bcom finance', 'finance'], levelTags: ['bachelor', 'honours', 'nqf 7', 'nqf 8'] },
  { name: 'Economics', subCategory: 'Commerce & Economics', aliases: ['bcom economics', 'econ', 'bachelor of commerce in economics'], levelTags: ['bachelor', 'honours', 'master', 'nqf 7', 'nqf 8', 'nqf 9'] },
  { name: 'Information Systems', subCategory: 'Commerce & IT', aliases: ['bcom is', 'informatics', 'business informatics'], levelTags: ['bachelor', 'honours', 'nqf 7', 'nqf 8'] },
  { name: 'Computer Science', subCategory: 'Science & IT', aliases: ['bsc cs', 'software', 'computing'], levelTags: ['bachelor', 'honours', 'master', 'phd', 'nqf 7', 'nqf 8', 'nqf 9', 'nqf 10'] },
  { name: 'Mathematics / Statistics', subCategory: 'Science', aliases: ['bsc maths', 'bsc statistics', 'applied maths'], levelTags: ['bachelor', 'honours', 'master', 'nqf 7', 'nqf 8', 'nqf 9'] },
  { name: 'Life Sciences / Microbiology', subCategory: 'Science', aliases: ['bsc life sciences', 'biology', 'microbiology'], levelTags: ['bachelor', 'honours', 'master', 'nqf 7', 'nqf 8', 'nqf 9'] },
  { name: 'Geology / Mining Sciences', subCategory: 'Earth & Mining Sciences', aliases: ['bsc geology', 'geology'], levelTags: ['bachelor', 'honours', 'master', 'nqf 7', 'nqf 8', 'nqf 9'] },
  { name: 'Agriculture / Agronomy', subCategory: 'Agriculture', aliases: ['bsc agriculture', 'agronomy'], levelTags: ['bachelor', 'honours', 'nqf 7', 'nqf 8'] },
  { name: 'Law', subCategory: 'Law', aliases: ['llb', 'llm', 'bachelor of laws', 'master of laws'], levelTags: ['bachelor', 'professional', 'master', 'nqf 8', 'nqf 9'] },
  { name: 'Education', subCategory: 'Education', aliases: ['bed', 'pgce', 'teaching', 'foundation phase', 'senior & fet'], levelTags: ['bachelor', 'pgdip', 'postgraduate', 'nqf 7', 'nqf 8'] },
  { name: 'Psychology / Sociology / Communications', subCategory: 'Humanities & Social Sciences', aliases: ['ba psychology', 'sociology', 'communications'], levelTags: ['bachelor', 'honours', 'master', 'nqf 7', 'nqf 8', 'nqf 9'] },
  { name: 'Social Work', subCategory: 'Social Services', aliases: ['bsw', 'bachelor of social work'], levelTags: ['bachelor', 'professional', 'nqf 8'] },
  { name: 'Pharmacy', subCategory: 'Health Sciences', aliases: ['bpharm', 'bachelor of pharmacy'], levelTags: ['bachelor', 'professional', 'nqf 8'] },
  { name: 'Medicine & Surgery', subCategory: 'Health Sciences', aliases: ['mbchb', 'doctor', 'medical'], levelTags: ['bachelor', 'professional', 'nqf 8'] },
  { name: 'Business Administration', subCategory: 'Management & Postgraduate', aliases: ['mba', 'pdba', 'pgdip', 'bba'], levelTags: ['pgdip', 'postgraduate', 'mba', 'master', 'nqf 8', 'nqf 9'] },
  { name: 'Commerce', subCategory: 'Commerce & Postgraduate', aliases: ['bcom', 'bcom hons', 'mcom', 'honours'], levelTags: ['bachelor', 'honours', 'master', 'nqf 7', 'nqf 8', 'nqf 9'] },
  { name: 'Science', subCategory: 'Science & Postgraduate', aliases: ['bsc', 'bsc hons', 'msc'], levelTags: ['bachelor', 'honours', 'master', 'nqf 7', 'nqf 8', 'nqf 9'] },
  { name: 'Arts', subCategory: 'Humanities & Postgraduate', aliases: ['ba', 'ba hons', 'ma'], levelTags: ['bachelor', 'honours', 'master', 'nqf 7', 'nqf 8', 'nqf 9'] },
  { name: 'Veterinary Science', subCategory: 'Veterinary & Animal Health', aliases: ['bvsc', 'veterinarian', 'animal health', 'veterinary nursing'], levelTags: ['diploma', 'bachelor', 'professional', 'nqf 6', 'nqf 8'] },
  { name: 'Dentistry', subCategory: 'Health Sciences', aliases: ['bds', 'bchd', 'dental surgery', 'dental therapy', 'oral hygiene'], levelTags: ['diploma', 'bachelor', 'professional', 'nqf 6', 'nqf 7', 'nqf 8'] },
  { name: 'Physiotherapy', subCategory: 'Health Sciences', aliases: ['bphysio', 'bsc physiotherapy'], levelTags: ['bachelor', 'professional', 'nqf 8'] },
  { name: 'Occupational Therapy', subCategory: 'Health Sciences', aliases: ['bocc ther', 'bsc occupational therapy'], levelTags: ['bachelor', 'professional', 'nqf 8'] },
  { name: 'Dietetics / Human Nutrition', subCategory: 'Health Sciences', aliases: ['dietetics', 'nutrition', 'dietitian'], levelTags: ['bachelor', 'professional', 'nqf 7', 'nqf 8'] },
  { name: 'Speech-Language Pathology & Audiology', subCategory: 'Health Sciences', aliases: ['speech therapy', 'audiology'], levelTags: ['bachelor', 'professional', 'nqf 8'] },
  { name: 'Optometry', subCategory: 'Health Sciences', aliases: ['boptom', 'bachelor of optometry'], levelTags: ['bachelor', 'professional', 'nqf 8'] },
  { name: 'Podiatry', subCategory: 'Health Sciences', aliases: ['bhsc podiatry'], levelTags: ['bachelor', 'professional', 'nqf 8'] },
  { name: 'Orthotics & Prosthetics', subCategory: 'Health Sciences', aliases: ['orthotist', 'prosthetist'], levelTags: ['bachelor', 'professional', 'nqf 8'] },
  { name: 'Radiography / Sonography', subCategory: 'Health Sciences', aliases: ['diagnostic radiography', 'ultrasound'], levelTags: ['diploma', 'bachelor', 'nqf 6', 'nqf 7', 'nqf 8'] },
  { name: 'Occupational Hygiene', subCategory: 'Health & Safety', aliases: ['saioh', 'industrial hygiene'], levelTags: ['bachelor', 'nqf 7', 'nqf 8'] },
  { name: 'Public Health (MPH)', subCategory: 'Health Sciences & Postgraduate', aliases: ['mph', 'epidemiology', 'biostatistics'], levelTags: ['master', 'nqf 9'] },
  { name: 'Actuarial Science', subCategory: 'Commerce & Actuarial', aliases: ['assa', 'actuary'], levelTags: ['bachelor', 'honours', 'nqf 7', 'nqf 8'] },
  { name: 'Architecture', subCategory: 'Built Environment', aliases: ['bas', 'march', 'sacap', 'architectural technology'], levelTags: ['diploma', 'btech', 'bachelor', 'master', 'nqf 6', 'nqf 7', 'nqf 8', 'nqf 9'] },
  { name: 'Quantity Surveying', subCategory: 'Built Environment', aliases: ['sacqsp', 'qs'], levelTags: ['diploma', 'btech', 'bachelor', 'honours', 'nqf 6', 'nqf 7', 'nqf 8'] },
  { name: 'Construction Management', subCategory: 'Built Environment', aliases: ['sacpcmp', 'built environment'], levelTags: ['diploma', 'bachelor', 'honours', 'nqf 6', 'nqf 7', 'nqf 8'] },
  { name: 'Town & Regional Planning', subCategory: 'Built Environment', aliases: ['urban planning', 'urban design'], levelTags: ['bachelor', 'master', 'nqf 7', 'nqf 8', 'nqf 9'] },
  { name: 'Landscape Architecture', subCategory: 'Built Environment', aliases: ['landscape design'], levelTags: ['bachelor', 'master', 'nqf 7', 'nqf 8', 'nqf 9'] },
  { name: 'Geomatics / Land Surveying', subCategory: 'Built Environment & Science', aliases: ['gis', 'surveying', 'sagc'], levelTags: ['diploma', 'bachelor', 'nqf 6', 'nqf 7', 'nqf 8'] },
  { name: 'Food Science / Biotechnology', subCategory: 'Science & Agriculture', aliases: ['food technology', 'dairy technology', 'foodbev'], levelTags: ['diploma', 'bachelor', 'honours', 'nqf 6', 'nqf 7', 'nqf 8'] },
  { name: 'Forestry', subCategory: 'Agriculture & Environment', aliases: ['forest management'], levelTags: ['diploma', 'bachelor', 'nqf 6', 'nqf 7'] },
  { name: 'Viticulture & Oenology', subCategory: 'Agriculture & Beverages', aliases: ['winemaking', 'wine'], levelTags: ['bachelor', 'diploma', 'nqf 6', 'nqf 7'] },
  { name: 'Aquaculture', subCategory: 'Agriculture & Marine', aliases: ['fish farming'], levelTags: ['diploma', 'bachelor', 'nqf 6', 'nqf 7'] },
  { name: 'Media, Journalism & Communications', subCategory: 'Humanities & Media', aliases: ['journalism', 'public relations', 'digital media'], levelTags: ['diploma', 'bachelor', 'honours', 'nqf 6', 'nqf 7', 'nqf 8'] },
  { name: 'Fashion, Textile & Apparel Design', subCategory: 'Creative & Design', aliases: ['textile', 'apparel', 'fashion design'], levelTags: ['diploma', 'bachelor', 'nqf 6', 'nqf 7'] },
  { name: 'Insurance & Financial Planning', subCategory: 'Commerce & Finance', aliases: ['cfp', 'fais', 'inseta'], levelTags: ['higher certificate', 'diploma', 'bachelor', 'nqf 5', 'nqf 6', 'nqf 7'] },
  { name: 'Chemical & Plastics Operations', subCategory: 'Manufacturing & Science', aliases: ['chieta', 'polymer', 'process engineering'], levelTags: ['diploma', 'bachelor', 'nqf 6', 'nqf 7'] },
  { name: 'Energy, Water & Renewable Systems', subCategory: 'Engineering & Sustainability', aliases: ['ewseta', 'solar', 'water care'], levelTags: ['higher certificate', 'diploma', 'bachelor', 'nqf 5', 'nqf 6', 'nqf 7'] },
  { name: 'Local Government & Municipal Finance', subCategory: 'Public Sector', aliases: ['lgseta', 'mfma', 'municipal'], levelTags: ['higher certificate', 'diploma', 'bachelor', 'nqf 5', 'nqf 6', 'nqf 7'] },
  { name: 'Policing, Criminology & Corrections', subCategory: 'Safety & Justice', aliases: ['sasseta', 'policing', 'criminology', 'forensics'], levelTags: ['higher certificate', 'diploma', 'bachelor', 'nqf 5', 'nqf 6', 'nqf 7'] },
  { name: 'Philosophy', subCategory: 'Doctorate', aliases: ['phd', 'doctorate'], levelTags: ['phd', 'doctorate', 'nqf 10'] },
];

const CERTIFICATION_PROVIDER_RE =
  /\s*\((?=[^)]*\b(?:namb|merseta|seta|hwseta|teta|wrseta|w&rseta|agriseta|doel|saqa|nosa|saps|sanc|hpcsa|sapc|fsca|fais|national treasury|south african nursing council|business purposes|hazchem|three-phase)\b)([^)]*)\)\s*$/i;

/** Strips issuer/provider tags from certification names after selection (e.g. "Red Seal Artisan Trade Test Certificate (NAMB / merSETA)" -> "Red Seal Artisan Trade Test Certificate"). */
export function stripCertificationProvider(raw: string): string {
  const input = String(raw || '').trim();
  if (!input) return '';
  // Special case: keep operational scope while removing trailing provider after middot, e.g. "(Counterbalance / Reach · TETA)"
  const middotProvider = input.replace(
    /\s*\(([^()]+?)\s*[·•]\s*(?:teta|seta|doel|fsca|fais|namb|merseta|hwseta|agriseta|saqa|nosa|saps|sanc|sapc|hpcsa|national treasury)[^()]*\)\s*$/i,
    ' ($1)'
  );
  if (middotProvider !== input) return middotProvider.trim();
  return input.replace(CERTIFICATION_PROVIDER_RE, '').trim();
}

/** Strips redundant leading degree/level prefixes from a qualification name so it doesn't repeat the selected level field. */
export function stripQualificationLevelPrefix(raw: string): string {
  const input = String(raw || '').trim();
  if (!input) return '';
  const withoutIn = input.replace(
    /^(?:bachelor(?:\s+of\s+[a-z&\s]+)?|master(?:\s+of\s+[a-z&\s]+)?|doctor(?:\s+of\s+[a-z&\s]+)?|postgraduate\s+(?:diploma|certificate)|advanced\s+(?:diploma|certificate)|national\s+(?:diploma|certificate)|higher\s+certificate|diploma|btech|bcom|bsc|badmin|beng|ba|bed|mcom|msc|ma|mba|phd)(?:\s*\([^)]*\))?(?:\s+honours|\s+hons)?\s+in\s+/i,
    ''
  );
  return withoutIn.trim() || input;
}

/** Formats an education entry cleanly for CV preview headings without repeating levels/frameworks. */
export function formatEducationHeading(edu: any): string {
  const rawQualLevel = typeof edu?.qualificationLevel === 'string' ? edu.qualificationLevel.trim() : '';
  const rawDegree = typeof edu?.degree === 'string' ? edu.degree.trim() : '';
  const rawCourse = typeof edu?.course === 'string' ? edu.course.trim() : '';
  const rawMajor = typeof edu?.major === 'string' ? edu.major.trim() : '';
  const rawTertiaryType = typeof edu?.tertiaryType === 'string' ? edu.tertiaryType.trim() : '';
  const rawStream = typeof edu?.stream === 'string' ? edu.stream.trim() : '';
  const rawHighest = typeof edu?.highestLevelObtained === 'string' ? edu.highestLevelObtained.trim() : '';
  const rawEndorsement = typeof edu?.endorsement === 'string' ? edu.endorsement.trim() : '';
  const rawLevel = typeof edu?.level === 'string' ? edu.level.trim() : '';

  const nqfMatch = rawQualLevel.match(/\bNQF\s*\d+\b/i);
  const nqfLabel = nqfMatch ? nqfMatch[0].toUpperCase().replace(/\s+/, ' ') : '';

  // Clean concise label from a qualificationLevel dropdown option (e.g. "Bachelor of Technology / BTech (NQF 7)" -> "Bachelor of Technology")
  const cleanQualLevelBase = rawQualLevel
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .split(/\s*\/\s*/)[0]
    .trim();

  let title = '';

  if (rawQualLevel && (rawDegree || rawMajor)) {
    const rawName = rawDegree || rawMajor;
    // Detect if user saved a full degree string like "Bachelor of Commerce (BCom) in Economics"
    const fullDegreeMatch = rawName.match(
      /^((?:bachelor|master|doctor|postgraduate\s+diploma|postgraduate\s+certificate|advanced\s+diploma|advanced\s+certificate|national\s+diploma|higher\s+certificate|diploma)\s+(?:of\s+)?[a-z&\s]+?)(?:\s*\([^)]*\))?(?:\s+in\s+(.+))?$/i
    );
    if (fullDegreeMatch) {
      const degreePrefix = fullDegreeMatch[1].trim();
      const fieldPart = (fullDegreeMatch[2] || '').trim();
      // Prefer the specific degree name in rawDegree (avoids repeating "Bachelor of Technology — Bachelor of Commerce")
      if (fieldPart) {
        title = `${degreePrefix}${nqfLabel ? ` (${nqfLabel})` : ''} in ${fieldPart}`;
      } else {
        title = `${degreePrefix}${nqfLabel ? ` (${nqfLabel})` : ''}`;
      }
    } else {
      const fieldClean = stripQualificationLevelPrefix(rawName);
      const baseLower = cleanQualLevelBase.toLowerCase();
      const fieldLower = fieldClean.toLowerCase();
      const isRedundantField =
        !fieldClean ||
        baseLower.includes(fieldLower) ||
        (fieldLower === 'law' && /\bllb\b|laws/i.test(rawQualLevel)) ||
        (fieldLower === 'philosophy' && /\bphd\b|doctorate/i.test(rawQualLevel)) ||
        (fieldLower === 'business administration' && /\bmba\b/i.test(rawQualLevel));
      if (isRedundantField) {
        title = `${cleanQualLevelBase}${nqfLabel ? ` (${nqfLabel})` : ''}`.trim();
      } else {
        title = `${cleanQualLevelBase}${nqfLabel ? ` (${nqfLabel})` : ''} in ${fieldClean}`;
      }
    }
  } else {
    const rawParts = [rawQualLevel, rawDegree, rawCourse, rawMajor]
      .filter(Boolean)
      .map((p) => p.replace(/\s*\((?:NATED(?:\s*Report\s*191)?|NCV|QCTO|NATED\s*\/\s*NCV|NCV\s*\/\s*QCTO|NATED\s*\/\s*ICB|NCV\s*\/\s*AgriSETA|SANC|Basic\s*\/\s*Post-Basic[^)]*)\)\s*$/i, '').trim());
    const dedupedBase: string[] = [];
    for (const part of rawParts) {
      if (
        !dedupedBase.some(
          (existing) =>
            existing.toLowerCase() === part.toLowerCase() ||
            existing.toLowerCase().includes(part.toLowerCase())
        )
      ) {
        dedupedBase.push(part);
      }
    }
    title = dedupedBase.length > 0 ? dedupedBase.join(' — ') : rawLevel;
  }

  const extras = [rawTertiaryType, rawStream, rawHighest, rawEndorsement].filter(
    (v) => v && !title.toLowerCase().includes(v.toLowerCase())
  );
  const dedupedExtras: string[] = [];
  for (const ext of extras) {
    if (
      !dedupedExtras.some(
        (e) =>
          e.toLowerCase().includes(ext.toLowerCase()) ||
          ext.toLowerCase().includes(e.toLowerCase())
      )
    ) {
      dedupedExtras.push(ext);
    } else if (dedupedExtras.some((e) => ext.toLowerCase().includes(e.toLowerCase()))) {
      const idx = dedupedExtras.findIndex((e) => ext.toLowerCase().includes(e.toLowerCase()));
      if (idx >= 0) dedupedExtras[idx] = ext;
    }
  }
  return [title, ...dedupedExtras].filter(Boolean).join(' · ');
}

const ALL_CERTIFICATIONS_SEARCH_ENTRIES: SaSearchEntry[] = SA_CERTIFICATIONS_TRAINING_DIRECTORY.map(
  (c) => ({
    name: c.name,
    selectValue: stripCertificationProvider(c.name),
    subCategory: c.subCategory,
    aliases: c.aliases,
  })
);

function rankEntries(
  entries: SaSearchEntry[],
  query: string,
  exclude: string[] = [],
  limit = 10,
  boostFn?: (entry: SaSearchEntry) => number
): SaSearchEntry[] {
  const excludeNorm = new Set(exclude.map((e) => normalizeSearchText(e)));
  const qNorm = normalizeSearchText(query || '');
  const tokens = qNorm.split(/\s+/).filter(Boolean);

  const scored: Array<{ entry: SaSearchEntry; rank: number }> = [];
  for (const entry of entries) {
    const nameNorm = normalizeSearchText(entry.name);
    if (excludeNorm.has(nameNorm)) continue;

    const subNorm = normalizeSearchText(entry.subCategory);
    const aliasNorm = normalizeSearchText((entry.aliases || []).join(' '));
    const combined = `${nameNorm} ${subNorm} ${aliasNorm}`;

    let rank = 0;
    if (!qNorm) {
      rank = 1;
    } else {
      if (nameNorm === qNorm) rank += 220;
      else if (nameNorm.startsWith(qNorm)) rank += 160;
      else if (nameNorm.includes(qNorm)) rank += 115;
      else if (aliasNorm.includes(qNorm)) rank += 95;
      else if (subNorm.includes(qNorm)) rank += 55;

      if (tokens.length > 0 && tokens.every((t) => combined.includes(t))) {
        rank += 70;
      } else if (tokens.some((t) => t.length >= 2 && combined.includes(t))) {
        rank += 35;
      }
    }

    if (rank > 0) {
      if (boostFn) rank += boostFn(entry);
      scored.push({ entry, rank });
    }
  }

  scored.sort((a, b) => b.rank - a.rank || a.entry.name.localeCompare(b.entry.name));
  return scored.slice(0, limit).map((s) => s.entry);
}

export function searchSaCareerCatalog(
  kind: SaSearchKind,
  query: string,
  options: {
    exclude?: string[];
    limit?: number;
    collegeContext?: CollegeCourseFilterContext;
    universityLevel?: string;
  } = {}
): SaSearchEntry[] {
  const limit = Math.max(1, Math.min(20, Number(options.limit) || 10));
  const exclude = options.exclude || [];

  switch (kind) {
    case 'professional_title':
    case 'job_title':
      return rankEntries(SA_JOB_TITLES_CATALOG, query, exclude, limit);
    case 'company':
      return rankEntries(SA_COMPANIES_CATALOG, query, exclude, limit);
    case 'registration':
      return rankEntries(SA_PROFESSIONAL_REGISTRATIONS_CATALOG, query, exclude, limit);
    case 'certification':
      return rankEntries(ALL_CERTIFICATIONS_SEARCH_ENTRIES, query, exclude, limit);
    case 'university_qualification': {
      const lvlNorm = normalizeSearchText(options.universityLevel || '');
      const ranked = rankEntries(SA_UNIVERSITY_QUALIFICATIONS_CATALOG, query, exclude, limit * 2, (entry) => {
        if (!lvlNorm || !entry.levelTags?.length) return 0;
        const hit = entry.levelTags.some((tag) => lvlNorm.includes(tag) || tag.includes(lvlNorm));
        return hit ? 85 : -20;
      });
      const seen = new Set<string>();
      return ranked
        .filter((item) => {
          const key = normalizeSearchText(item.name);
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .slice(0, limit);
    }
    case 'college_course': {
      const hits = searchLocalSaCollegeCoursesFiltered(query, options.collegeContext || {}, limit);
      const excludeNorm = new Set(exclude.map((e) => normalizeSearchText(e)));
      return hits
        .filter((h) => !excludeNorm.has(normalizeSearchText(h.name)))
        .map((h) => ({
          name: h.name,
          selectValue: h.name,
          subCategory: h.subCategory,
          aliases: h.aliases,
        }));
    }
    default:
      return [];
  }
}
