import type { SaInstitutionTypeKey } from './saSubjectsModules';

export type SaDirectoryCategory =
  | 'school'
  | 'college'
  | 'university'
  | 'college_course'
  | 'certification';

export interface SaDirectoryCatalogEntry {
  name: string;
  category: SaDirectoryCategory;
  subCategory: string;
  province?: string;
  streams?: string[];
  aliases?: string[];
}

export const SA_NSC_ENDORSEMENTS = [
  "Admission to a Bachelor's Degree",
  'Admission to a Diploma',
  'Admission to a Higher Certificate',
  'National Senior Certificate (NSC Pass)',
  'Amended Senior Certificate (Adults · NQF 4)',
  'Senior Certificate / NATED',
  'GETC / ABET Level 4 (Grade 9 · NQF 1)',
] as const;

export const SA_TERTIARY_NCV_LEVELS = [
  'NCV Level 1',
  'NCV Level 2',
  'NCV Level 3',
  'NCV Level 4',
] as const;

export const SA_TERTIARY_NATED_LEVELS = [
  'N1',
  'N2',
  'N3',
  'N4',
  'N5',
  'N6',
  'National Diploma (N6)',
] as const;

export const SA_TERTIARY_TYPES = [
  'NCV',
  'NATED',
  'Higher Certificate',
  'National Diploma',
  'QCTO / Occupational',
  'Trade / Short Course',
] as const;

export const SA_TERTIARY_GENERAL_LEVELS = [
  'Higher Certificate (NQF 5)',
  'National Certificate (NQF 5)',
  'National Diploma / Diploma (NQF 6)',
  'Advanced Certificate (NQF 6)',
  'Occupational Certificate (QCTO · NQF 1–8)',
  'Artisan / Red Seal Trade Certificate (NQF 4)',
  'Short Course / Skills Programme',
] as const;

export const SA_TERTIARY_HIGHEST_LEVELS = [
  ...SA_TERTIARY_NATED_LEVELS,
  ...SA_TERTIARY_NCV_LEVELS,
  ...SA_TERTIARY_GENERAL_LEVELS,
] as const;

export const SA_NCV_FUNDAMENTAL_SUBJECTS = [
  'English Home / First Additional Language',
  'Mathematics / Mathematical Literacy',
  'Life Orientation',
] as const;

export const SA_UNIVERSITY_QUALIFICATION_LEVELS = [
  'Higher Certificate (NQF 5)',
  'National Diploma / Diploma (NQF 6)',
  'Advanced Certificate (NQF 6)',
  'Advanced Diploma (NQF 7)',
  'Bachelor of Technology / BTech (NQF 7)',
  "Bachelor's Degree / BCom / BSc / BA (NQF 7)",
  "Professional Bachelor's Degree / BEng / LLB (NQF 8)",
] as const;

export const SA_UNIVERSITY_SEMESTERS = [
  '1st Year · Semester 1',
  '1st Year · Semester 2',
  '2nd Year · Semester 1 (Semester 3)',
  '2nd Year · Semester 2 (Semester 4)',
  '3rd Year · Semester 1 (Semester 5)',
  '3rd Year · Semester 2 (Semester 6)',
  '4th Year · Semester 1 (Semester 7)',
  '4th Year · Semester 2 (Semester 8)',
] as const;

export const SA_POSTGRADUATE_PROGRAMME_LEVELS = [
  'Honours Degree (NQF 8)',
  'Postgraduate Diploma / PGDip (NQF 8)',
  'CTA / SAICA Accountancy Honours (NQF 8)',
  "Master's Degree / MCom / MSc / MA (NQF 9)",
  'Master of Business Administration (MBA · NQF 9)',
  'Doctorate / PhD (NQF 10)',
] as const;

export const SA_UNIVERSITY_ALL_LEVELS = [
  ...SA_UNIVERSITY_QUALIFICATION_LEVELS,
  ...SA_POSTGRADUATE_PROGRAMME_LEVELS,
] as const;

export const SA_POSTGRADUATE_SEMESTERS = [
  'Honours / PGDip · Semester 1',
  'Honours / PGDip · Semester 2',
  'CTA / Board Prep · Block 1–2',
  "Master's Year 1 · Coursework Semester 1",
  "Master's Year 1 · Coursework Semester 2",
  "Master's Year 2 · Dissertation / Thesis",
  'Doctoral (PhD) · Proposal Stage',
  'Doctoral (PhD) · Research & Thesis Stage',
] as const;

export const SA_SCHOOLS_DIRECTORY: SaDirectoryCatalogEntry[] = [
  // Gauteng Public Schools (Soweto, Alexandra, Mamelodi, Soshanguve, Atteridgeville, Tembisa, Ekurhuleni, Vaal, Tshwane, Joburg, West Rand)
  { name: 'Pretoria Boys High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Pretoria', 'Tshwane', 'Public'] },
  { name: 'Pretoria High School for Girls', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Pretoria', 'Tshwane', 'Public'] },
  { name: 'Pretoria Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Gauteng', aliases: ['Pretoria', 'Tshwane', 'THS'] },
  { name: 'Clapham High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Pretoria', 'Queenswood'] },
  { name: 'Willowridge High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Pretoria'] },
  { name: 'Sutherland High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Centurion'] },
  { name: 'Hoërskool Centurion', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Centurion', 'Pretoria'] },
  { name: 'Hoërskool Eldoraigne', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Centurion'] },
  { name: 'Hoërskool Zwartkop', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Centurion'] },
  { name: 'Hoërskool Wonderboom', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Pretoria'] },
  { name: 'Hoërskool Overkruin', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Pretoria', 'Sinoville'] },
  { name: 'Hoërskool Montana', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Pretoria'] },
  { name: 'Pretoria North High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Pretoria North'] },
  { name: 'Afrikaanse Hoër Seunskool (Affies)', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Pretoria'] },
  { name: 'Afrikaanse Hoër Meisieskool', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Pretoria'] },
  { name: 'Hoërskool Waterkloof', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Pretoria'] },
  { name: 'Hoërskool Menlopark', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Pretoria'] },
  { name: 'Hoërskool Garsfontein', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Pretoria'] },
  { name: 'Mamelodi High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Mamelodi', 'Tshwane', 'Public'] },
  { name: 'Tsako-Thabo Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Mamelodi'] },
  { name: 'Gatang Comprehensive Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Mamelodi'] },
  { name: 'Ribane-Laka Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Mamelodi'] },
  { name: 'Rethabile Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Mamelodi'] },
  { name: 'J Kekana Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Mamelodi'] },
  { name: 'Soshanguve High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Soshanguve', 'Tshwane', 'Public'] },
  { name: 'Soshanguve Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Gauteng', aliases: ['Soshanguve', 'Tshwane'] },
  { name: 'Hlomphanang Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Soshanguve'] },
  { name: 'Kgomotso Comprehensive High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Soshanguve'] },
  { name: 'Mabopane High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Mabopane', 'Tshwane'] },
  { name: 'Ga-Rankuwa Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Gauteng', aliases: ['Ga-Rankuwa'] },
  { name: 'Hofmeyr High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Atteridgeville', 'Pretoria'] },
  { name: 'Edward Phatudi Comprehensive School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Atteridgeville'] },
  { name: 'Bokgoni Technical Secondary School', category: 'school', subCategory: 'Public Technical High School', province: 'Gauteng', aliases: ['Atteridgeville'] },
  { name: 'Saulridge Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Atteridgeville'] },
  { name: 'Hammanskraal Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Hammanskraal'] },
  { name: 'Hans Kekana High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Hammanskraal'] },
  { name: 'Morris Isaacson High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Soweto', 'Central Western Jabavu', 'Public'] },
  { name: 'Orlando High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Soweto', 'Orlando East', 'Public'] },
  { name: 'Orlando West High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Soweto', 'Orlando West'] },
  { name: 'Naledi High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Soweto', 'Naledi'] },
  { name: 'Meadowlands High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Soweto', 'Meadowlands'] },
  { name: 'Diepkloof Comprehensive School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Soweto', 'Diepkloof'] },
  { name: 'Fidelitas Comprehensive Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Soweto', 'Diepkloof'] },
  { name: 'Progress Comprehensive High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Soweto', 'Pimville'] },
  { name: 'Jabulani Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Gauteng', aliases: ['Soweto', 'Jabulani'] },
  { name: 'Sekano Ntoane High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Soweto', 'Senaoane'] },
  { name: 'Anchor Comprehensive High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Soweto', 'Meadowlands'] },
  { name: 'Bhukulani Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Soweto', 'Zondi'] },
  { name: 'Bona Comprehensive School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Soweto', 'Orlando'] },
  { name: 'Alexandra Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Alexandra', 'Johannesburg', 'Public'] },
  { name: 'Minerva Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Alexandra'] },
  { name: 'Realogile Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Alexandra'] },
  { name: 'Kwabhekilanga Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Alexandra'] },
  { name: 'Eastbank High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Alexandra'] },
  { name: 'Diepsloot Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Diepsloot', 'Johannesburg'] },
  { name: 'Diepsloot Combined School', category: 'school', subCategory: 'Public Combined School', province: 'Gauteng', aliases: ['Diepsloot'] },
  { name: 'Cosmo City Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Cosmo City', 'Randburg'] },
  { name: 'Ivory Park Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Ivory Park', 'Midrand'] },
  { name: 'Eqinisweni Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Ivory Park', 'Midrand'] },
  { name: 'Tembisa High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Tembisa', 'Ekurhuleni', 'Public'] },
  { name: 'Tembisa West Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Tembisa'] },
  { name: 'Boitumelong Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Tembisa'] },
  { name: 'Zitikeni Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Tembisa'] },
  { name: 'Masisebenze Comprehensive School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Tembisa'] },
  { name: 'Katlehong High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Katlehong', 'Ekurhuleni', 'Public'] },
  { name: 'Fumana Comprehensive School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Katlehong'] },
  { name: 'Alafang Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Katlehong'] },
  { name: 'Vosloorus Comprehensive Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Vosloorus', 'Ekurhuleni'] },
  { name: 'Thokoza Progressive Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Thokoza', 'Ekurhuleni'] },
  { name: 'Buhlebuzile Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Thokoza'] },
  { name: 'Daveyton Skills School', category: 'school', subCategory: 'Public Technical High School', province: 'Gauteng', aliases: ['Daveyton', 'Benoni'] },
  { name: 'Unity Secondary School (Daveyton)', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Daveyton', 'Ekurhuleni'] },
  { name: 'Tsakane Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Tsakane', 'Brakpan'] },
  { name: 'Kwa-Thema Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Kwa-Thema', 'Springs'] },
  { name: 'Sebokeng Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Gauteng', aliases: ['Sebokeng', 'Vaal'] },
  { name: 'Mohloli Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Sharpeville', 'Vereeniging'] },
  { name: 'Thuto-Lore Comprehensive School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Sharpeville', 'Vaal'] },
  { name: 'Residensia Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Sebokeng', 'Evaton'] },
  { name: 'General Smuts High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Vereeniging'] },
  { name: 'Hoërskool Overvaal', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Vereeniging'] },
  { name: 'King Edward VII School (KES)', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Johannesburg', 'Houghton'] },
  { name: 'Jeppe High School for Boys', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Johannesburg', 'Kensington'] },
  { name: 'Jeppe High School for Girls', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Johannesburg', 'Kensington'] },
  { name: 'Parktown Boys High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Johannesburg'] },
  { name: 'Parktown High School for Girls', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Johannesburg'] },
  { name: 'Greenside High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Johannesburg'] },
  { name: 'Northcliff High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Johannesburg'] },
  { name: 'Rand Park High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Randburg'] },
  { name: 'Fourways High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Fourways', 'Johannesburg'] },
  { name: 'Bryanston High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Sandton'] },
  { name: 'Sandown High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Sandton'] },
  { name: 'Queens High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Kensington', 'Johannesburg'] },
  { name: 'Highlands North Boys High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Johannesburg'] },
  { name: 'Waverley Girls High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Johannesburg'] },
  { name: 'Barnato Park High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Berea', 'Johannesburg'] },
  { name: 'Mondeor High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Johannesburg South'] },
  { name: 'Glenvista High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Johannesburg South'] },
  { name: 'Sir John Adamson High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Winchester Hills', 'Johannesburg'] },
  { name: 'Benoni High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Benoni'] },
  { name: 'Boksburg High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Boksburg'] },
  { name: 'Germiston High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Germiston'] },
  { name: 'Dawnview High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Germiston'] },
  { name: 'Kempton High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Kempton Park'] },
  { name: 'Sir Pierre van Ryneveld High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Kempton Park'] },
  { name: 'Rhodesfield Engineering School of Specialisation', category: 'school', subCategory: 'Public Technical High School', province: 'Gauteng', aliases: ['Kempton Park', 'Rhodesfield'] },
  { name: 'Norkem Park High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Kempton Park'] },
  { name: 'Edenvale High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Edenvale'] },
  { name: 'Edenglen High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Edenvale'] },
  { name: 'Alberton High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Alberton'] },
  { name: 'Springs Boys High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Springs'] },
  { name: 'Springs Girls High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Springs'] },
  { name: 'Brakpan High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Brakpan'] },
  { name: 'Krugersdorp High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Krugersdorp'] },
  { name: 'Florida Park High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Roodepoort'] },
  { name: 'Allen Glen High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Roodepoort'] },
  { name: 'Hoërskool Die Burger', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Roodepoort'] },
  { name: 'Randfontein High School', category: 'school', subCategory: 'Public High School', province: 'Gauteng', aliases: ['Randfontein'] },
  { name: 'Kagiso Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Kagiso', 'Krugersdorp'] },
  { name: 'Mohlakeng Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Gauteng', aliases: ['Randfontein'] },
  { name: 'Bonaero Park Primary School', category: 'school', subCategory: 'Public Primary School', province: 'Gauteng', aliases: ['Kempton Park'] },
  { name: 'Laerskool Menlopark', category: 'school', subCategory: 'Public Primary School', province: 'Gauteng', aliases: ['Pretoria'] },
  { name: 'Parkview Senior Primary School', category: 'school', subCategory: 'Public Primary School', province: 'Gauteng', aliases: ['Johannesburg'] },
  { name: 'St John’s College Johannesburg', category: 'school', subCategory: 'Independent High School', province: 'Gauteng' },
  { name: 'Roedean School (SA)', category: 'school', subCategory: 'Independent High School', province: 'Gauteng' },
  { name: 'St Stithians College', category: 'school', subCategory: 'Independent Combined School', province: 'Gauteng' },
  { name: 'Crawford International Sandton', category: 'school', subCategory: 'Independent High School', province: 'Gauteng' },
  { name: 'Curro Midrand High School', category: 'school', subCategory: 'Independent High School', province: 'Gauteng' },
  { name: 'Curro Aurora', category: 'school', subCategory: 'Independent Combined School', province: 'Gauteng' },

  // Western Cape Public Schools
  { name: 'Rondebosch Boys High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Cape Town', 'Public'] },
  { name: 'Westerford High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Cape Town', 'Rondebosch'] },
  { name: 'Wynberg Boys High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Cape Town', 'Wynberg'] },
  { name: 'Wynberg Girls High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Cape Town', 'Wynberg'] },
  { name: 'South African College High School (SACS)', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Cape Town', 'Newlands'] },
  { name: 'Rustenburg Girls High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Cape Town'] },
  { name: 'Sans Souci Girls High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Newlands', 'Cape Town'] },
  { name: 'Claremont High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Claremont', 'Cape Town'] },
  { name: 'Camps Bay High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Cape Town'] },
  { name: 'Muizenberg High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Cape Town'] },
  { name: 'Fish Hoek High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Cape Town'] },
  { name: 'Gardens Commercial High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Cape Town'] },
  { name: 'Maitland High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Cape Town'] },
  { name: 'Athlone High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Athlone', 'Cape Flats'] },
  { name: 'Alexander Sinton High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Athlone', 'Crawford'] },
  { name: 'Belgravia High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Athlone'] },
  { name: 'Rylands High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Rylands', 'Cape Town'] },
  { name: 'Livingstone High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Claremont', 'Cape Town'] },
  { name: 'Khayelitsha Centre of Science & Technology (COSAT)', category: 'school', subCategory: 'Public STEM Secondary School', province: 'Western Cape', aliases: ['Khayelitsha', 'Cape Town'] },
  { name: 'Luhlaza High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Khayelitsha'] },
  { name: 'Joe Slovo Engineering High School', category: 'school', subCategory: 'Public Technical High School', province: 'Western Cape', aliases: ['Khayelitsha'] },
  { name: 'Sizimisele Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Western Cape', aliases: ['Khayelitsha'] },
  { name: 'Manyano High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Khayelitsha'] },
  { name: 'Uxolo High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Khayelitsha'] },
  { name: 'Harry Gwala Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Western Cape', aliases: ['Khayelitsha'] },
  { name: 'Langa High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Langa', 'Cape Town'] },
  { name: 'Fezeka Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Western Cape', aliases: ['Gugulethu'] },
  { name: 'ID Mkize Senior Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Western Cape', aliases: ['Gugulethu'] },
  { name: 'Oscar Mpetha High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Nyanga'] },
  { name: 'Sinethemba High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Philippi'] },
  { name: 'Nelson Mandela High School (Crossroads)', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Crossroads', 'Nyanga'] },
  { name: 'Delft Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Western Cape', aliases: ['Delft', 'Cape Town'] },
  { name: 'Leiden Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Western Cape', aliases: ['Delft'] },
  { name: 'Belhar Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Western Cape', aliases: ['Belhar'] },
  { name: 'Kasselsvlei Comprehensive High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Bellville South'] },
  { name: 'Elsies River High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Elsies River'] },
  { name: 'Mondale High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Mitchells Plain'] },
  { name: 'Spine Road High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Mitchells Plain'] },
  { name: 'Glendale Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Western Cape', aliases: ['Mitchells Plain'] },
  { name: 'Rocklands Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Western Cape', aliases: ['Mitchells Plain'] },
  { name: 'Beacon Hill High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Mitchells Plain'] },
  { name: 'Oval North High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Mitchells Plain'] },
  { name: 'Parow High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Parow', 'Cape Town'] },
  { name: 'Tygerberg High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Parow'] },
  { name: 'Bellville High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Bellville'] },
  { name: 'The Settlers High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Bellville'] },
  { name: 'Hoërskool DF Malan', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Bellville'] },
  { name: 'Hoërskool Durbanville', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Durbanville'] },
  { name: 'Fairmont High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Durbanville'] },
  { name: 'Brackenfell High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Brackenfell'] },
  { name: 'Table View High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Table View', 'Blouberg'] },
  { name: 'Milnerton High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Milnerton'] },
  { name: 'Paul Roos Gymnasium', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Stellenbosch'] },
  { name: 'Bloemhof Girls High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Stellenbosch'] },
  { name: 'Kayamandi High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Stellenbosch'] },
  { name: 'Cloetesville High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Stellenbosch'] },
  { name: 'Paarl Boys High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Paarl'] },
  { name: 'Paarl Girls High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Paarl'] },
  { name: 'New Orleans Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Western Cape', aliases: ['Paarl'] },
  { name: 'Klein Nederburg Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Western Cape', aliases: ['Paarl'] },
  { name: 'Worcester Gimnasium', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Worcester'] },
  { name: 'Hermanus High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Hermanus'] },
  { name: 'Outeniqua High School (George)', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['George'] },
  { name: 'York High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['George'] },
  { name: 'Thembalethu High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['George'] },
  { name: 'Knysna Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Western Cape', aliases: ['Knysna'] },
  { name: 'Punt High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Mossel Bay'] },
  { name: 'Oudtshoorn High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Oudtshoorn'] },
  { name: 'Diazville High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Saldanha'] },
  { name: 'Vredendal High School', category: 'school', subCategory: 'Public High School', province: 'Western Cape', aliases: ['Vredendal'] },
  { name: 'Grove Primary School', category: 'school', subCategory: 'Public Primary School', province: 'Western Cape', aliases: ['Claremont'] },
  { name: 'Bishops Diocesan College', category: 'school', subCategory: 'Independent High School', province: 'Western Cape' },

  // KwaZulu-Natal Public Schools
  { name: 'Durban High School (DHS)', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Durban', 'Public'] },
  { name: 'Durban Girls High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Durban'] },
  { name: 'Glenwood High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Durban'] },
  { name: 'Brettonwood High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Umbilo', 'Durban'] },
  { name: 'Grosvenor Boys High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Bluff', 'Durban'] },
  { name: 'Grosvenor Girls High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Bluff', 'Durban'] },
  { name: 'Wentworth Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'KwaZulu-Natal', aliases: ['Wentworth', 'Durban'] },
  { name: 'Fairvale Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'KwaZulu-Natal', aliases: ['Wentworth', 'Durban'] },
  { name: 'Merebank Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'KwaZulu-Natal', aliases: ['Merebank', 'Durban'] },
  { name: 'Westville Boys High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Westville'] },
  { name: 'Westville Girls High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Westville'] },
  { name: 'Northwood School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Durban North'] },
  { name: 'Pinetown Boys High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Pinetown'] },
  { name: 'Pinetown Girls High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Pinetown'] },
  { name: 'Kloof High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Kloof'] },
  { name: 'Hillcrest High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Hillcrest'] },
  { name: 'Kingsway High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Amanzimtoti'] },
  { name: 'Amanzimtoti High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Amanzimtoti'] },
  { name: 'Umlazi Commercial High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Umlazi', 'Durban'] },
  { name: 'Menzi High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Umlazi', 'Durban'] },
  { name: 'Vukuzakhe High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Umlazi'] },
  { name: 'Zwelibanzi High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Umlazi'] },
  { name: 'Ogwini Comprehensive Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'KwaZulu-Natal', aliases: ['Umlazi'] },
  { name: 'Velabahleke High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Umlazi'] },
  { name: 'Ohlange High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Inanda', 'Durban'] },
  { name: 'Inanda Comprehensive High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Inanda'] },
  { name: 'JG Zuma High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['KwaMashu'] },
  { name: 'Sivananda Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'KwaZulu-Natal', aliases: ['KwaMashu'] },
  { name: 'Chesterville Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'KwaZulu-Natal', aliases: ['Chesterville', 'Durban'] },
  { name: 'Arena Park Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'KwaZulu-Natal', aliases: ['Chatsworth'] },
  { name: 'Crossmoor Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'KwaZulu-Natal', aliases: ['Chatsworth'] },
  { name: 'Greenbury Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'KwaZulu-Natal', aliases: ['Phoenix', 'Durban'] },
  { name: 'Phoenix Pioneer High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Phoenix'] },
  { name: 'Newlands East Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'KwaZulu-Natal', aliases: ['Newlands East', 'Durban'] },
  { name: 'Maritzburg College', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Pietermaritzburg'] },
  { name: 'Pietermaritzburg Girls High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Pietermaritzburg'] },
  { name: 'Alexandra High School (PMB)', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Pietermaritzburg'] },
  { name: 'Carter High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Pietermaritzburg'] },
  { name: 'Haythorne Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'KwaZulu-Natal', aliases: ['Pietermaritzburg'] },
  { name: 'Edendale Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'KwaZulu-Natal', aliases: ['Edendale', 'Pietermaritzburg'] },
  { name: 'Sukuma Comprehensive High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Imbali', 'Pietermaritzburg'] },
  { name: 'Raisethorpe Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'KwaZulu-Natal', aliases: ['Pietermaritzburg'] },
  { name: 'Woodlands Secondary School (PMB)', category: 'school', subCategory: 'Public Secondary School', province: 'KwaZulu-Natal', aliases: ['Pietermaritzburg'] },
  { name: 'Howick High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Howick'] },
  { name: 'Estcourt High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Estcourt'] },
  { name: 'Ladysmith High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Ladysmith'] },
  { name: 'Windsor Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'KwaZulu-Natal', aliases: ['Ladysmith'] },
  { name: 'Newcastle High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Newcastle'] },
  { name: 'Ferrum High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Newcastle'] },
  { name: 'Vryheid High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Vryheid'] },
  { name: 'Empangeni High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Empangeni'] },
  { name: 'Richards Bay High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Richards Bay'] },
  { name: 'Tisand Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'KwaZulu-Natal', aliases: ['Esikhawini', 'Richards Bay'] },
  { name: 'Port Shepstone High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Port Shepstone'] },
  { name: 'Gamalakhe Commercial High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Port Shepstone', 'Gamalakhe'] },
  { name: 'Scottburgh High School', category: 'school', subCategory: 'Public High School', province: 'KwaZulu-Natal', aliases: ['Scottburgh'] },
  { name: 'Chelsea Preparatory School', category: 'school', subCategory: 'Public Primary School', province: 'KwaZulu-Natal', aliases: ['Durban North'] },
  { name: 'Hilton College', category: 'school', subCategory: 'Independent High School', province: 'KwaZulu-Natal' },
  { name: 'Michaelhouse', category: 'school', subCategory: 'Independent High School', province: 'KwaZulu-Natal' },

  // Eastern Cape Public Schools
  { name: 'Grey High School (Gqeberha)', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Gqeberha', 'Port Elizabeth'] },
  { name: 'Collegiate Girls High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Gqeberha', 'Port Elizabeth'] },
  { name: 'Alexander Road High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Gqeberha', 'Port Elizabeth'] },
  { name: 'Victoria Park High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Gqeberha', 'Port Elizabeth'] },
  { name: 'Lawson Brown High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Gqeberha'] },
  { name: 'Westering High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Gqeberha'] },
  { name: 'Framesby High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Gqeberha'] },
  { name: 'Pearson High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Gqeberha'] },
  { name: 'Cowan High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['New Brighton', 'Gqeberha'] },
  { name: 'Newell High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['New Brighton', 'Gqeberha'] },
  { name: 'KwaZakhele High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['KwaZakhele', 'Gqeberha'] },
  { name: 'Ndzondelelo High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Zwide', 'Gqeberha'] },
  { name: 'Loyiso High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Zwide', 'Gqeberha'] },
  { name: 'Motherwell High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Motherwell', 'Gqeberha'] },
  { name: 'Gelvandale High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Gelvandale', 'Gqeberha'] },
  { name: 'Bethelsdorp Comprehensive High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Bethelsdorp', 'Gqeberha'] },
  { name: 'Paterson High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Schauderville', 'Gqeberha'] },
  { name: 'Muir College Boys High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Kariega', 'Uitenhage'] },
  { name: 'Despatch High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Despatch'] },
  { name: 'Selborne College (East London)', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['East London'] },
  { name: 'Clarendon High School for Girls', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['East London'] },
  { name: 'Hudson Park High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['East London'] },
  { name: 'Cambridge High School (East London)', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['East London'] },
  { name: 'Stirling High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['East London'] },
  { name: 'Port Rex Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Eastern Cape', aliases: ['East London'] },
  { name: 'Grens High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['East London'] },
  { name: 'George Randell High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['East London'] },
  { name: 'John Bisseker Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Eastern Cape', aliases: ['Buffalo Flats', 'East London'] },
  { name: 'Alphendale Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Eastern Cape', aliases: ['East London'] },
  { name: 'Buchule Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Eastern Cape', aliases: ['Mdantsane', 'East London'] },
  { name: 'Wongalethu High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Mdantsane'] },
  { name: 'Ulwazi High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Mdantsane'] },
  { name: 'Dale College Boys High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Qonce', 'King Williams Town'] },
  { name: 'Kaffrarian High School for Girls', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Qonce', 'King Williams Town'] },
  { name: 'Queen’s College Boys High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Komani', 'Queenstown'] },
  { name: 'Hangklip High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Komani', 'Queenstown'] },
  { name: 'Nkwanca High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Komani', 'Queenstown'] },
  { name: 'St John’s College Mthatha', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Mthatha'] },
  { name: 'Mthatha High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Mthatha'] },
  { name: 'Zingisa Comprehensive High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Mthatha'] },
  { name: 'Ngangelizwe High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Mthatha'] },
  { name: 'Butterworth High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Butterworth'] },
  { name: 'Graeme College', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Makhanda', 'Grahamstown'] },
  { name: 'Victoria Girls High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Makhanda', 'Grahamstown'] },
  { name: 'Ntsika Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Eastern Cape', aliases: ['Makhanda', 'Grahamstown'] },
  { name: 'Cradock High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Cradock'] },
  { name: 'Aliwal North High School', category: 'school', subCategory: 'Public High School', province: 'Eastern Cape', aliases: ['Aliwal North'] },

  // Free State Public Schools
  { name: 'Grey College (Bloemfontein)', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Bloemfontein', 'Mangaung'] },
  { name: 'Eunice High School', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Bloemfontein'] },
  { name: 'St Andrew’s School (Bloemfontein)', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Bloemfontein'] },
  { name: 'Brebner High School', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Bloemfontein'] },
  { name: 'Navalsig High School', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Bloemfontein'] },
  { name: 'Louis Botha Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Free State', aliases: ['Bloemfontein'] },
  { name: 'Hoërskool Jim Fouché', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Bloemfontein'] },
  { name: 'Hoërskool Sentraal (Bloemfontein)', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Bloemfontein'] },
  { name: 'Hoërskool Fichardtpark', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Bloemfontein'] },
  { name: 'Dr Viljoen Combined School', category: 'school', subCategory: 'Public Combined School', province: 'Free State', aliases: ['Bloemfontein'] },
  { name: 'Heatherdale Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Free State', aliases: ['Heidedal', 'Bloemfontein'] },
  { name: 'Lereko Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Free State', aliases: ['Mangaung', 'Bloemfontein'] },
  { name: 'Kagisho Comprehensive Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Free State', aliases: ['Mangaung', 'Bloemfontein'] },
  { name: 'Hodisa Technical Secondary School', category: 'school', subCategory: 'Public Technical High School', province: 'Free State', aliases: ['Mangaung', 'Bloemfontein'] },
  { name: 'Vulamasango Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Free State', aliases: ['Bloemfontein'] },
  { name: 'Lefikeng Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Free State', aliases: ['Botshabelo'] },
  { name: 'Albert Moroka High School', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Thaba Nchu'] },
  { name: 'Welkom Gimnasium', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Welkom'] },
  { name: 'Welkom High School', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Welkom'] },
  { name: 'Hoërskool Goudveld', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Welkom'] },
  { name: 'Teto Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Free State', aliases: ['Thabong', 'Welkom'] },
  { name: 'Thotagauta Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Free State', aliases: ['Thabong', 'Welkom'] },
  { name: 'Hoërskool Voortrekker (Bethlehem)', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Bethlehem'] },
  { name: 'Tiisetsang Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Free State', aliases: ['Bohlokong', 'Bethlehem'] },
  { name: 'Selelekela Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Free State', aliases: ['QwaQwa', 'Phuthaditjhaba'] },
  { name: 'Tsebo-Ulwazi High School', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['QwaQwa', 'Phuthaditjhaba'] },
  { name: 'Sasolburg High School', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Sasolburg'] },
  { name: 'Hoërskool Kroonstad', category: 'school', subCategory: 'Public High School', province: 'Free State', aliases: ['Kroonstad'] },
  { name: 'Bodibeng Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Free State', aliases: ['Maokeng', 'Kroonstad'] },

  // Limpopo Public Schools
  { name: 'Capricorn High School (Polokwane)', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Polokwane'] },
  { name: 'Pietersburg High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Polokwane'] },
  { name: 'Hoërskool Pietersburg', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Polokwane'] },
  { name: 'Hoërskool Noorderland', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Polokwane'] },
  { name: 'Tom Naudé Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Limpopo', aliases: ['Polokwane'] },
  { name: 'Taxila Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Polokwane'] },
  { name: 'Westenburg Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Polokwane'] },
  { name: 'Boikhutso High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Seshego', 'Polokwane'] },
  { name: 'Khaiso High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Seshego', 'Polokwane'] },
  { name: 'Hwiti High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Mankweng', 'Turfloop'] },
  { name: 'Makgoka High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Mankweng', 'Polokwane'] },
  { name: 'Mbilwi Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Sibasa', 'Thohoyandou'] },
  { name: 'Thengwe High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Thohoyandou', 'Vhembe'] },
  { name: 'Tshivhase Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Thohoyandou'] },
  { name: 'Patrick Ramaano Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Nzhelele', 'Vhembe'] },
  { name: 'Sinthumule High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Makhado', 'Louis Trichardt'] },
  { name: 'Hoërskool Louis Trichardt', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Makhado', 'Louis Trichardt'] },
  { name: 'Hoërskool Eric Louw', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Musina'] },
  { name: 'Dendron Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Mogwadi', 'Dendron'] },
  { name: 'Hoërskool Ben Vorster (Tzaneen)', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Tzaneen'] },
  { name: 'Merensky Agricultural Academy', category: 'school', subCategory: 'Public Agricultural High School', province: 'Limpopo', aliases: ['Tzaneen'] },
  { name: 'Giyani High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Giyani'] },
  { name: 'Risinga High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Giyani'] },
  { name: 'Frans du Toit High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Phalaborwa'] },
  { name: 'Jane Furse Comprehensive School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Jane Furse', 'Sekhukhune'] },
  { name: 'Bopedi Bapedi Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Sekhukhune'] },
  { name: 'Hoërskool Piet Potgieter', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Mokopane', 'Potgietersrus'] },
  { name: 'Hoërskool Hans Strijdom', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Mookgophong', 'Naboomspruit'] },
  { name: 'Hoërskool Ellisras', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Lephalale'] },
  { name: 'Bela-Bela High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Bela-Bela', 'Warmbaths'] },
  { name: 'St Brendan’s Catholic School', category: 'school', subCategory: 'Independent High School', province: 'Limpopo', aliases: ['Dwars River', 'Polokwane', 'Capricorn', "St Brendan's"] },
  // Additional Limpopo Schools (Capricorn, Mopani, Vhembe, Sekhukhune, Waterberg)
  // Capricorn (Polokwane, Seshego, Mankweng, Lebowakgomo)
  { name: 'Florapark Comprehensive High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Polokwane', 'Capricorn'] },
  { name: 'Northern Academy High School', category: 'school', subCategory: 'Independent High School', province: 'Limpopo', aliases: ['Polokwane', 'Capricorn'] },
  { name: "Eagle's Nest Christian School", category: 'school', subCategory: 'Independent Combined School', province: 'Limpopo', aliases: ['Polokwane', 'Capricorn'] },
  { name: 'Northern Muslim School', category: 'school', subCategory: 'Independent High School', province: 'Limpopo', aliases: ['Polokwane', 'Capricorn'] },
  { name: 'Calvin College (Polokwane)', category: 'school', subCategory: 'Independent High School', province: 'Limpopo', aliases: ['Polokwane', 'Capricorn'] },
  { name: 'Setotolwane Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Polokwane', 'Capricorn South'] },
  { name: 'Seshego High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Seshego', 'Polokwane', 'Capricorn'] },
  { name: 'Bokamoso Secondary School (Seshego)', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Seshego', 'Polokwane', 'Capricorn'] },
  { name: 'Mankweng High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Mankweng', 'Turfloop', 'Capricorn'] },
  { name: 'Lebowakgomo High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Lebowakgomo', 'Capricorn South'] },
  { name: 'Mothiba Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Mankweng', 'Lebowakgomo', 'Capricorn'] },
  { name: 'Alldays Combined Academy', category: 'school', subCategory: 'Public Combined School', province: 'Limpopo', aliases: ['Alldays', 'Capricorn North'] },
  // Mopani (Phalaborwa, Namakgale, Lulekani, Tzaneen, Nkowankowa, Giyani, Hoedspruit)
  { name: 'Phalaborwa High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Phalaborwa', 'Mopani East'] },
  { name: 'Lebeko High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Namakgale', 'Phalaborwa', 'Mopani East'] },
  { name: 'Lepato M High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Namakgale', 'Phalaborwa', 'Mopani East'] },
  { name: 'Makikela Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Namakgale', 'Phalaborwa', 'Mopani East'] },
  { name: 'Maphokwane Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Namakgale', 'Phalaborwa', 'Mopani East'] },
  { name: 'Lulekani Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Lulekani', 'Phalaborwa', 'Mopani East'] },
  { name: 'Ntshuxeko High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Lulekani', 'Phalaborwa', 'Mopani East'] },
  { name: 'Kurhula Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Phalaborwa', 'Lulekani', 'Mopani East'] },
  { name: 'Medingen Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Phalaborwa', 'Mopani East'] },
  { name: 'Drakensig Combined School', category: 'school', subCategory: 'Public Combined School', province: 'Limpopo', aliases: ['Hoedspruit', 'Mopani East'] },
  { name: 'Lowveld Academy (Hoedspruit)', category: 'school', subCategory: 'Independent Combined School', province: 'Limpopo', aliases: ['Hoedspruit', 'Mopani East'] },
  { name: 'Tzaneen High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Tzaneen', 'Mopani West'] },
  { name: 'Meridian College Tzaneen', category: 'school', subCategory: 'Independent High School', province: 'Limpopo', aliases: ['Tzaneen', 'Mopani West'] },
  { name: 'Charles Mathonsi High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Nkowankowa', 'Tzaneen', 'Mopani West'] },
  { name: 'Nkowankowa High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Nkowankowa', 'Tzaneen', 'Mopani West'] },
  { name: 'Dan Nkowana Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Nkowankowa', 'Tzaneen', 'Mopani West'] },
  { name: 'Khataza High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Tzaneen', 'Mopani West'] },
  { name: 'Tiakeni Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Tzaneen', 'Mopani West'] },
  { name: 'Matimu High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Tzaneen', 'Mopani West'] },
  { name: 'Nkwangulatilo Education Centre', category: 'school', subCategory: 'Independent High School', province: 'Limpopo', aliases: ['Giyani', 'Mopani East'] },
  { name: 'Khanyisa Education Centre', category: 'school', subCategory: 'Independent High School', province: 'Limpopo', aliases: ['Giyani', 'Mopani East'] },
  { name: 'Ndengeza High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Giyani', 'Mopani East'] },
  { name: 'Homu Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Giyani', 'Mopani East'] },
  // Vhembe (Thohoyandou, Malamulele, Vuwani, Makhado, Musina)
  { name: 'Thohoyandou Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Thohoyandou', 'Vhembe East'] },
  { name: 'Sibasa Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Sibasa', 'Thohoyandou', 'Vhembe'] },
  { name: 'Dzata Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Thohoyandou', 'Vhembe'] },
  { name: 'Lwamondo Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Thohoyandou', 'Vhembe'] },
  { name: 'Tshifulanani Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Thohoyandou', 'Vhembe'] },
  { name: 'Tshimbupfe Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Vhembe'] },
  { name: 'Khakhu Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Vhembe'] },
  { name: 'Malamulele High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Malamulele', 'Vhembe East'] },
  { name: 'Shigamani High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Malamulele', 'Vhembe East'] },
  { name: 'Davhana Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Vuwani', 'Vhembe East'] },
  { name: 'Edison Nesengani Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Vuwani', 'Vhembe East'] },
  { name: 'John Mutheiwana Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Vuwani', 'Vhembe East'] },
  { name: 'Lwenzhe Technical Secondary School', category: 'school', subCategory: 'Public Technical High School', province: 'Limpopo', aliases: ['Vuwani', 'Vhembe East'] },
  { name: 'Makhado Comprehensive School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Makhado', 'Louis Trichardt', 'Vhembe West'] },
  { name: 'Tshirunzini Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Makhado', 'Vhembe'] },
  { name: 'Musina High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Musina', 'Messina', 'Vhembe'] },
  { name: 'Nancefield Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Musina', 'Vhembe'] },
  { name: 'Rivoni School for the Blind', category: 'school', subCategory: 'Public Special School', province: 'Limpopo', aliases: ['Elim', 'Vhembe West'] },
  // Sekhukhune (Jane Furse, Burgersfort, Groblersdal, Marble Hall)
  { name: 'Tubatse Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Burgersfort', 'Sekhukhune East'] },
  { name: 'Praktiseer Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Burgersfort', 'Sekhukhune East'] },
  { name: 'Maphutha Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Burgersfort', 'Sekhukhune'] },
  { name: 'Kgothala Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Sekhukhune South'] },
  { name: 'Dynamique College (Sekhukhune)', category: 'school', subCategory: 'Independent High School', province: 'Limpopo', aliases: ['Groblersdal', 'Sekhukhune South'] },
  { name: 'Boleu High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Groblersdal', 'Sekhukhune South'] },
  { name: 'Glen Cowie Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Groblersdal', 'Sekhukhune'] },
  { name: 'Abraham Serote Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Groblersdal', 'Sekhukhune'] },
  { name: 'St. Mark’s College (Sekhukhune)', category: 'school', subCategory: 'Independent High School', province: 'Limpopo', aliases: ['Jane Furse', 'Marble Hall', 'Sekhukhune', "St Mark's"] },
  { name: 'Marble Hall Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Marble Hall', 'Sekhukhune South'] },
  { name: 'Phokwane Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Sekhukhune'] },
  // Waterberg & Mogalakwena (Mokopane, Lephalale, Modimolle, Bela-Bela)
  { name: 'Mahwelereng High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Mokopane', 'Mahwelereng', 'Waterberg'] },
  { name: 'Mokopane English Combined School', category: 'school', subCategory: 'Public Combined School', province: 'Limpopo', aliases: ['Mokopane', 'Waterberg'] },
  { name: 'Solomon Mahlangu Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Mokopane', 'Waterberg'] },
  { name: 'DG Tsebe High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Mokopane', 'Waterberg'] },
  { name: 'Waterberg High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Mokopane', 'Mogalakwena', 'Waterberg'] },
  { name: 'Hoërskool Modimolle', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Modimolle', 'Nylstroom', 'Waterberg'] },
  { name: 'Phagameng High School', category: 'school', subCategory: 'Public High School', province: 'Limpopo', aliases: ['Modimolle', 'Waterberg'] },
  { name: 'Lephalale Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Lephalale', 'Ellisras', 'Waterberg'] },
  { name: 'Shongoane Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Lephalale', 'Waterberg'] },
  { name: 'Phaladingoe Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Limpopo', aliases: ['Waterberg', 'Mogalakwena'] },


  // Mpumalanga Public Schools
  { name: 'Hoërskool Nelspruit', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Mbombela', 'Nelspruit'] },
  { name: 'Lowveld High School', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Mbombela', 'Nelspruit'] },
  { name: 'Hoërskool Bergvlam', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Mbombela', 'Nelspruit'] },
  { name: 'Valencia Combined School', category: 'school', subCategory: 'Public Combined School', province: 'Mpumalanga', aliases: ['Mbombela'] },
  { name: 'Sitintile Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Mpumalanga', aliases: ['KaNyamazane', 'Mbombela'] },
  { name: 'Mshadza High School', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['White River', 'Mbombela'] },
  { name: 'Hoërskool Rob Ferreira', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['White River'] },
  { name: 'Barberton High School', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Barberton'] },
  { name: 'Orhovelani High School', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Thulamahashe', 'Bushbuckridge'] },
  { name: 'Mkhuhlu Comprehensive High School', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Mkhuhlu', 'Bushbuckridge'] },
  { name: 'Hoërskool Lydenburg', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Mashishing', 'Lydenburg'] },
  { name: 'Hoërskool Middelburg', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Middelburg'] },
  { name: 'Middelburg Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Mpumalanga', aliases: ['Middelburg'] },
  { name: 'Hoërskool Kanonkop', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Middelburg'] },
  { name: 'Steelcrest High School', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Middelburg'] },
  { name: 'Hoërskool Generaal Hertzog (Witbank)', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['eMalahleni', 'Witbank'] },
  { name: 'Witbank High School', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['eMalahleni', 'Witbank'] },
  { name: 'Witbank Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Mpumalanga', aliases: ['eMalahleni', 'Witbank'] },
  { name: 'Reynopark High School', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['eMalahleni', 'Witbank'] },
  { name: 'Elukhanyisweni Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Mpumalanga', aliases: ['KwaGuqa', 'eMalahleni'] },
  { name: 'Hoërskool Secunda', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Secunda'] },
  { name: 'Highveld Park High School', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Secunda'] },
  { name: 'Kiriyatswane Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Mpumalanga', aliases: ['eMbalenhle', 'Secunda'] },
  { name: 'Hoërskool Ermelo', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Ermelo'] },
  { name: 'Hoërskool Standerton', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Standerton'] },
  { name: 'Hoërskool Hoogenhout (Bethal)', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Bethal'] },
  { name: 'Hoërskool Delmas', category: 'school', subCategory: 'Public High School', province: 'Mpumalanga', aliases: ['Delmas'] },
  { name: 'Mthimkhulu Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Mpumalanga', aliases: ['Mpumalanga'] },

  // North West Public Schools
  { name: 'Potchefstroom Boys High School', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Potchefstroom'] },
  { name: 'Potchefstroom Girls High School', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Potchefstroom'] },
  { name: 'Potchefstroom Gimnasium', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Potchefstroom'] },
  { name: 'Technical High School Potchefstroom', category: 'school', subCategory: 'Public Technical High School', province: 'North West', aliases: ['Potchefstroom'] },
  { name: 'B.A. Seobi Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'North West', aliases: ['Ikageng', 'Potchefstroom'] },
  { name: 'Promosa Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'North West', aliases: ['Potchefstroom'] },
  { name: 'Hoërskool Rustenburg', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Rustenburg'] },
  { name: 'Grenswag Hoërskool', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Rustenburg'] },
  { name: 'Grenville High School', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Rustenburg'] },
  { name: 'Rustenburg Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'North West', aliases: ['Rustenburg'] },
  { name: 'Tlhabane Technical & Commercial High School', category: 'school', subCategory: 'Public Technical High School', province: 'North West', aliases: ['Tlhabane', 'Rustenburg'] },
  { name: 'Boitekong Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'North West', aliases: ['Boitekong', 'Rustenburg'] },
  { name: 'Bafokeng High School', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Phokeng', 'Rustenburg'] },
  { name: 'Brits High School', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Brits'] },
  { name: 'Hoërskool Hartbeespoort', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Hartbeespoort'] },
  { name: 'Mafikeng High School', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Mahikeng', 'Mafikeng'] },
  { name: 'Mmabatho High School', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Mahikeng', 'Mmabatho'] },
  { name: 'Sol Plaatje Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'North West', aliases: ['Mahikeng'] },
  { name: 'Batswana Commercial High School', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Mahikeng'] },
  { name: 'Klerksdorp High School', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Klerksdorp', 'Matlosana'] },
  { name: 'Hoërskool Wesvalia', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Klerksdorp'] },
  { name: 'Milner High School', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Klerksdorp'] },
  { name: 'Matlosana Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'North West', aliases: ['Jouberton', 'Klerksdorp'] },
  { name: 'Vryburg High School', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Vryburg'] },
  { name: 'Colinda High School', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Vryburg'] },
  { name: 'Pinagare High School', category: 'school', subCategory: 'Public High School', province: 'North West', aliases: ['Taung'] },

  // Northern Cape Public Schools
  { name: 'Kimberley Boys High School', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Kimberley'] },
  { name: 'Kimberley Girls High School', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Kimberley'] },
  { name: 'Kimberley Technical High School', category: 'school', subCategory: 'Public Technical High School', province: 'Northern Cape', aliases: ['Kimberley'] },
  { name: 'Hoërskool Noord-Kaap', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Kimberley'] },
  { name: 'Hoërskool Diamantveld', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Kimberley'] },
  { name: 'Floors High School', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Kimberley'] },
  { name: 'William Pescod High School', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Kimberley'] },
  { name: 'Tetlanyo High School', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Galeshewe', 'Kimberley'] },
  { name: 'Thabane High School', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Galeshewe', 'Kimberley'] },
  { name: 'Homevale High School', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Kimberley'] },
  { name: 'Hoërskool Upington', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Upington'] },
  { name: 'Hoërskool Duineveld', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Upington'] },
  { name: 'Saul Damon High School', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Upington'] },
  { name: 'Carlton van Heerden High School', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Upington'] },
  { name: 'Kalahari High School', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Kuruman'] },
  { name: 'Hoërskool Kathu', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Kathu'] },
  { name: 'De Aar High School', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['De Aar'] },
  { name: 'Namaqualand High School', category: 'school', subCategory: 'Public High School', province: 'Northern Cape', aliases: ['Springbok'] },
  { name: 'Vuxeni Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Vuxeni', 'Namakgale', 'Phalaborwa', 'Mopani East'] },
  { name: 'Vuwani Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Vuwani', 'Vhembe East'] },
  { name: 'Sebalamakgolo Secondary School', category: 'school', subCategory: 'Public Secondary School', province: 'Limpopo', aliases: ['Sebalamakgolo', 'Namakgale', 'Phalaborwa', 'Mopani East'] },
];

export const SA_COLLEGES_DIRECTORY: SaDirectoryCatalogEntry[] = [
  // Public TVET Colleges across all 9 provinces (DHET)
  { name: 'Central Johannesburg TVET College (CJC)', category: 'college', subCategory: 'Public TVET College', province: 'Gauteng' },
  { name: 'Ekurhuleni East TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Gauteng' },
  { name: 'Ekurhuleni West TVET College (EWC)', category: 'college', subCategory: 'Public TVET College', province: 'Gauteng' },
  { name: 'Sedibeng TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Gauteng' },
  { name: 'South West Gauteng TVET College (SWGC)', category: 'college', subCategory: 'Public TVET College', province: 'Gauteng' },
  { name: 'Tshwane North TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Gauteng' },
  { name: 'Tshwane South TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Gauteng' },
  { name: 'Western College TVET (Westcol)', category: 'college', subCategory: 'Public TVET College', province: 'Gauteng' },
  { name: 'Boland TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Western Cape' },
  { name: 'College of Cape Town TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Western Cape' },
  { name: 'False Bay TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Western Cape' },
  { name: 'Northlink TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Western Cape' },
  { name: 'South Cape TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Western Cape' },
  { name: 'West Coast TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Western Cape' },
  { name: 'Coastal KZN TVET College', category: 'college', subCategory: 'Public TVET College', province: 'KwaZulu-Natal' },
  { name: 'Elangeni TVET College', category: 'college', subCategory: 'Public TVET College', province: 'KwaZulu-Natal' },
  { name: 'Esayidi TVET College', category: 'college', subCategory: 'Public TVET College', province: 'KwaZulu-Natal' },
  { name: 'Majuba TVET College', category: 'college', subCategory: 'Public TVET College', province: 'KwaZulu-Natal' },
  { name: 'Mnambithi TVET College', category: 'college', subCategory: 'Public TVET College', province: 'KwaZulu-Natal' },
  { name: 'Mthashana TVET College', category: 'college', subCategory: 'Public TVET College', province: 'KwaZulu-Natal' },
  { name: 'Thekwini TVET College', category: 'college', subCategory: 'Public TVET College', province: 'KwaZulu-Natal' },
  { name: 'uMfolozi TVET College', category: 'college', subCategory: 'Public TVET College', province: 'KwaZulu-Natal' },
  { name: 'uMgungundlovu TVET College', category: 'college', subCategory: 'Public TVET College', province: 'KwaZulu-Natal' },
  { name: 'Buffalo City TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Eastern Cape' },
  { name: 'Eastcape Midlands TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Eastern Cape' },
  { name: 'Ikhala TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Eastern Cape' },
  { name: 'Ingwe TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Eastern Cape' },
  { name: 'King Hintsa TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Eastern Cape' },
  { name: 'King Sabata Dalindyebo TVET College (KSD)', category: 'college', subCategory: 'Public TVET College', province: 'Eastern Cape' },
  { name: 'Lovedale TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Eastern Cape' },
  { name: 'Port Elizabeth TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Eastern Cape' },
  { name: 'Flavius Mareka TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Free State' },
  { name: 'Goldfields TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Free State' },
  { name: 'Maluti TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Free State' },
  { name: 'Motheo TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Free State' },
  { name: 'Capricorn TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Limpopo' },
  { name: 'Lephalale TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Limpopo' },
  { name: 'Letaba TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Limpopo' },
  { name: 'Mopani South East TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Limpopo' },
  { name: 'Sekhukhune TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Limpopo' },
  { name: 'Vhembe TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Limpopo' },
  { name: 'Waterberg TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Limpopo' },
  { name: 'Ehlanzeni TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Mpumalanga' },
  { name: 'Gert Sibande TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Mpumalanga' },
  { name: 'Nkangala TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Mpumalanga' },
  { name: 'ORBIT TVET College', category: 'college', subCategory: 'Public TVET College', province: 'North West' },
  { name: 'Taletso TVET College', category: 'college', subCategory: 'Public TVET College', province: 'North West' },
  { name: 'Vuselela TVET College', category: 'college', subCategory: 'Public TVET College', province: 'North West' },
  { name: 'Northern Cape Rural TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Northern Cape' },
  { name: 'Northern Cape Urban TVET College', category: 'college', subCategory: 'Public TVET College', province: 'Northern Cape' },
  // Registered Private Colleges & Technical Institutes
  { name: 'Boston City Campus & Business College', category: 'college', subCategory: 'Private College (DHET)', province: 'National' },
  { name: 'IIE Rosebank College', category: 'college', subCategory: 'Private College (DHET)', province: 'National' },
  { name: 'Damelin College', category: 'college', subCategory: 'Private College', province: 'National' },
  { name: 'Richfield Graduate Institute of Technology', category: 'college', subCategory: 'Private Technical College', province: 'National' },
  { name: 'CTU Training Solutions', category: 'college', subCategory: 'Private Technical College', province: 'National' },
  { name: 'Berea Technical College', category: 'college', subCategory: 'Private Technical College', province: 'KwaZulu-Natal' },
  { name: 'Oxbridge Academy', category: 'college', subCategory: 'Private Distance College', province: 'National' },
  { name: 'Intec College', category: 'college', subCategory: 'Private Distance College', province: 'National' },
  { name: 'SpecCon Holdings / Training Academy', category: 'college', subCategory: 'QCTO / SETA Technical Provider', province: 'National' },
  { name: 'Sol-Tech Beroepsopleidingskollege', category: 'college', subCategory: 'Private Technical College', province: 'Gauteng' },
  { name: 'NOSA Training Academy', category: 'college', subCategory: 'Registered OHS Technical Institute', province: 'National' },
  { name: 'Netcare Education (Nursing College)', category: 'college', subCategory: 'SANC Private Nursing College', province: 'National' },
  { name: 'Mediclinic Learning Centre', category: 'college', subCategory: 'SANC Private Nursing College', province: 'National' },
  { name: 'Life Healthcare College of Learning', category: 'college', subCategory: 'SANC Private Nursing College', province: 'National' },
  { name: 'Belgian Campus iTversity', category: 'college', subCategory: 'Private ICT Technical Institute', province: 'Gauteng' },
  { name: 'WeThinkCode_', category: 'college', subCategory: 'QCTO Software Engineering Academy', province: 'National' },
  { name: 'False Bay College — Westlake Technical Campus', category: 'college', subCategory: 'Public Technical Campus', province: 'Western Cape' },
];

export const SA_UNIVERSITIES_DIRECTORY: SaDirectoryCatalogEntry[] = [
  // Public Traditional Universities
  { name: 'University of Cape Town (UCT)', category: 'university', subCategory: 'Public University', province: 'Western Cape', aliases: ['UCT'] },
  { name: 'University of the Witwatersrand (Wits)', category: 'university', subCategory: 'Public University', province: 'Gauteng', aliases: ['Wits'] },
  { name: 'University of Pretoria (UP)', category: 'university', subCategory: 'Public University', province: 'Gauteng', aliases: ['UP', 'Tuks'] },
  { name: 'University of Johannesburg (UJ)', category: 'university', subCategory: 'Public Comprehensive University', province: 'Gauteng', aliases: ['UJ'] },
  { name: 'Stellenbosch University (SU)', category: 'university', subCategory: 'Public University', province: 'Western Cape', aliases: ['Maties'] },
  { name: 'University of South Africa (UNISA)', category: 'university', subCategory: 'Public Distance University', province: 'National', aliases: ['UNISA'] },
  { name: 'University of KwaZulu-Natal (UKZN)', category: 'university', subCategory: 'Public University', province: 'KwaZulu-Natal', aliases: ['UKZN'] },
  { name: 'North-West University (NWU)', category: 'university', subCategory: 'Public University', province: 'North West', aliases: ['NWU'] },
  { name: 'University of the Western Cape (UWC)', category: 'university', subCategory: 'Public University', province: 'Western Cape', aliases: ['UWC'] },
  { name: 'University of the Free State (UFS)', category: 'university', subCategory: 'Public University', province: 'Free State', aliases: ['UFS', 'Kovsies'] },
  { name: 'Rhodes University', category: 'university', subCategory: 'Public University', province: 'Eastern Cape' },
  { name: 'Nelson Mandela University (NMU)', category: 'university', subCategory: 'Public Comprehensive University', province: 'Eastern Cape', aliases: ['NMU'] },
  { name: 'University of Limpopo (UL)', category: 'university', subCategory: 'Public University', province: 'Limpopo', aliases: ['UL', 'Turfloop'] },
  { name: 'University of Venda (UNIVEN)', category: 'university', subCategory: 'Public University', province: 'Limpopo', aliases: ['UNIVEN'] },
  { name: 'University of Fort Hare (UFH)', category: 'university', subCategory: 'Public University', province: 'Eastern Cape', aliases: ['UFH'] },
  { name: 'Walter Sisulu University (WSU)', category: 'university', subCategory: 'Public Comprehensive University', province: 'Eastern Cape', aliases: ['WSU'] },
  { name: 'University of Zululand (UNIZULU)', category: 'university', subCategory: 'Public Comprehensive University', province: 'KwaZulu-Natal', aliases: ['UNIZULU'] },
  { name: 'University of Mpumalanga (UMP)', category: 'university', subCategory: 'Public University', province: 'Mpumalanga', aliases: ['UMP'] },
  { name: 'Sol Plaatje University (SPU)', category: 'university', subCategory: 'Public University', province: 'Northern Cape', aliases: ['SPU'] },
  { name: 'Sefako Makgatho Health Sciences University (SMU)', category: 'university', subCategory: 'Public Health University', province: 'Gauteng', aliases: ['SMU', 'Medunsa'] },
  // Public Universities of Technology (UoTs)
  { name: 'Tshwane University of Technology (TUT)', category: 'university', subCategory: 'University of Technology', province: 'Gauteng', aliases: ['TUT'] },
  { name: 'Cape Peninsula University of Technology (CPUT)', category: 'university', subCategory: 'University of Technology', province: 'Western Cape', aliases: ['CPUT'] },
  { name: 'Durban University of Technology (DUT)', category: 'university', subCategory: 'University of Technology', province: 'KwaZulu-Natal', aliases: ['DUT'] },
  { name: 'Vaal University of Technology (VUT)', category: 'university', subCategory: 'University of Technology', province: 'Gauteng', aliases: ['VUT'] },
  { name: 'Central University of Technology (CUT)', category: 'university', subCategory: 'University of Technology', province: 'Free State', aliases: ['CUT'] },
  { name: 'Mangosuthu University of Technology (MUT)', category: 'university', subCategory: 'University of Technology', province: 'KwaZulu-Natal', aliases: ['MUT'] },
  // Registered Private Higher Education Institutions (CHE/DHET)
  { name: 'The IIE Varsity College', category: 'university', subCategory: 'Registered Private Higher Education', province: 'National', aliases: ['IIE'] },
  { name: 'IIE MSA (Monash South Africa)', category: 'university', subCategory: 'Registered Private Higher Education', province: 'Gauteng' },
  { name: 'MANCOSA', category: 'university', subCategory: 'Registered Private Higher Education', province: 'National' },
  { name: 'Regenesys Business School', category: 'university', subCategory: 'Registered Private Business School', province: 'Gauteng' },
  { name: 'Regent Business School', category: 'university', subCategory: 'Registered Private Business School', province: 'National' },
  { name: 'STADIO Higher Education', category: 'university', subCategory: 'Registered Private Higher Education', province: 'National' },
  { name: 'Milpark Education', category: 'university', subCategory: 'Registered Private Higher Education', province: 'National' },
  { name: 'Gordon Institute of Business Science (GIBS · UP)', category: 'university', subCategory: 'Graduate Business School', province: 'Gauteng', aliases: ['GIBS'] },
  { name: 'UCT Graduate School of Business (GSB)', category: 'university', subCategory: 'Graduate Business School', province: 'Western Cape' },
  { name: 'Wits Business School (WBS)', category: 'university', subCategory: 'Graduate Business School', province: 'Gauteng' },
  { name: 'Henley Business School Africa', category: 'university', subCategory: 'Graduate Business School', province: 'Gauteng' },
  { name: 'Cornerstone Institute', category: 'university', subCategory: 'Registered Private Higher Education', province: 'Western Cape' },
  { name: 'AFDA (The School for the Creative Economy)', category: 'university', subCategory: 'Registered Private Higher Education', province: 'National' },
  { name: 'Eduvos (formerly Pearson Institute)', category: 'university', subCategory: 'Registered Private Higher Education', province: 'National' },
  { name: 'Da Vinci Institute for Technology Management', category: 'university', subCategory: 'Registered Private Higher Education', province: 'Gauteng' },
];

export const SA_COLLEGE_COURSES: SaDirectoryCatalogEntry[] = [
  {
    name: 'Engineering Studies',
    category: 'college_course',
    subCategory: 'NATED Engineering (N1–N6 · Report 191)',
    aliases: ['nated', 'report 191', 'n1', 'n2', 'n3', 'n4', 'n5', 'n6'],
    streams: [
      'Electrical Engineering (Heavy Current)',
      'Electrical Engineering (Light Current / Electronics)',
      'Mechanical Engineering',
      'Civil Engineering & Building Construction',
      'Chemical Engineering & Water Care',
      'Millwright & Instrumentation',
      'Fitting and Machining',
      'Motor / Diesel Mechanics',
      'Boilermaking & Welding',
    ],
  },
  {
    name: 'Engineering & Related Design',
    category: 'college_course',
    subCategory: 'NCV Level 2–4',
    aliases: ['ncv', 'erd'],
    streams: [
      'Fitting and Turning',
      'Automotive Repair and Maintenance',
      'Welding & Fabrication',
      'Engineering Fabrication & Sheetmetal',
    ],
  },
  {
    name: 'Electrical Infrastructure Construction',
    category: 'college_course',
    subCategory: 'NCV Level 2–4',
    aliases: ['ncv', 'eic', 'electrical'],
    streams: [
      'Electrical Light Current',
      'Electrical Heavy Current & Reticulation',
      'Instrumentation & Control',
    ],
  },
  {
    name: 'Civil Engineering and Building Construction',
    category: 'college_course',
    subCategory: 'NCV Level 2–4',
    aliases: ['ncv', 'cebc', 'civil'],
    streams: [
      'Masonry & Concrete Construction',
      'Plumbing',
      'Carpentry & Joinery',
      'Civil Road & Water Services',
    ],
  },
  {
    name: 'Business Management',
    category: 'college_course',
    subCategory: 'NATED Business (N4–N6)',
    aliases: ['nated', 'business'],
    streams: [
      'General Business Management',
      'Entrepreneurship & Small Business',
      'Retail & Operations Management',
      'Supply Chain & Procurement',
    ],
  },
  {
    name: 'Financial Management',
    category: 'college_course',
    subCategory: 'NATED / ICB Business (N4–N6)',
    aliases: ['nated', 'icb', 'finance'],
    streams: [
      'Financial Accounting & Bookkeeping',
      'Cost & Management Accounting',
      'Payroll & SARS Tax Administration',
      'Public Sector Financial Management',
    ],
  },
  {
    name: 'Human Resource Management',
    category: 'college_course',
    subCategory: 'NATED Business (N4–N6)',
    aliases: ['nated', 'hr', 'hrm'],
    streams: [
      'Personnel & Talent Administration',
      'Labour Relations & Employment Law',
      'Training & Skills Development (SDF)',
    ],
  },
  {
    name: 'Public Management',
    category: 'college_course',
    subCategory: 'NATED Public Sector (N4–N6)',
    aliases: ['nated', 'public admin'],
    streams: [
      'Municipal & Local Government Administration',
      'National & Provincial Public Policy',
      'Public Finance & PFMA Compliance',
    ],
  },
  {
    name: 'Marketing Management',
    category: 'college_course',
    subCategory: 'NATED Business (N4–N6)',
    aliases: ['nated', 'marketing'],
    streams: [
      'Digital Marketing & Brand Strategy',
      'Sales & Key Account Management',
      'Market Research & Consumer Communications',
    ],
  },
  {
    name: 'Management Assistant / Office Administration',
    category: 'college_course',
    subCategory: 'NATED / NCV Business',
    aliases: ['nated', 'ncv', 'office admin', 'management assistant'],
    streams: [
      'Executive & Office Administration',
      'Legal Secretary & Paralegal Support',
      'Medical Secretary & Practice Administration',
    ],
  },
  {
    name: 'Information Technology and Computer Science',
    category: 'college_course',
    subCategory: 'NCV / QCTO ICT College Programme',
    aliases: ['ncv', 'qcto', 'it', 'ict', 'computer science'],
    streams: [
      'Systems Support & Technical Repair',
      'Software & Web Development',
      'Networking & Cybersecurity',
      'Data Capturing & End-User Computing',
    ],
  },
  {
    name: 'Finance, Economics and Accounting',
    category: 'college_course',
    subCategory: 'NCV Level 2–4',
    aliases: ['ncv', 'finance', 'economics', 'accounting'],
    streams: [
      'Accounting & Pastel / Payroll',
      'Banking & Financial Services',
      'Public Finance',
    ],
  },
  {
    name: 'Transport and Logistics',
    category: 'college_course',
    subCategory: 'NCV / QCTO Logistics & Supply Chain',
    aliases: ['ncv', 'qcto', 'logistics', 'transport'],
    streams: [
      'Supply Chain & Warehouse Operations',
      'Freight, Fleet & Dispatch Logistics',
      'Clearing & Forwarding',
    ],
  },
  {
    name: 'Hospitality and Catering Services',
    category: 'college_course',
    subCategory: 'NATED / NCV Hospitality & Tourism',
    aliases: ['nated', 'ncv', 'hospitality', 'catering'],
    streams: [
      'Culinary Arts & Professional Cookery',
      'Food & Beverage / Hotel Operations',
      'Events & Accommodation Management',
    ],
  },
  {
    name: 'Tourism Management',
    category: 'college_course',
    subCategory: 'NATED / NCV Hospitality & Tourism',
    aliases: ['nated', 'ncv', 'tourism'],
    streams: [
      'Travel Office Operations (Galileo/Amadeus)',
      'Ecotourism & Tour Guiding',
      'Destination & Hospitality Management',
    ],
  },
  {
    name: 'Educare / Early Childhood Development',
    category: 'college_course',
    subCategory: 'NATED / NCV Education & Care',
    aliases: ['nated', 'ncv', 'educare', 'ecd'],
    streams: [
      'Early Childhood Development (ECD · Birth–4 yrs)',
      'Daycare & Pre-Primary Administration',
    ],
  },
  {
    name: 'Safety in Society',
    category: 'college_course',
    subCategory: 'NCV Policing, Security & Law',
    aliases: ['ncv', 'policing', 'security'],
    streams: [
      'Policing & Criminal Justice',
      'Private Security & Risk Control',
      'Correctional & Community Safety',
    ],
  },
  {
    name: 'Primary Agriculture',
    category: 'college_course',
    subCategory: 'NCV / AgriSETA Agriculture & Farming',
    aliases: ['ncv', 'agriseta', 'agriculture'],
    streams: [
      'Plant Production & Agronomy',
      'Animal Production & Livestock',
      'Agri-Business & Farm Mechanics',
    ],
  },
  {
    name: 'Occupational Health, Safety & Environmental Management',
    category: 'college_course',
    subCategory: 'QCTO / SAMTRAC SHEQ',
    aliases: ['qcto', 'samtrac', 'sheq', 'ohs', 'safety'],
    streams: [
      'Mining & Industrial Safety (MHSA)',
      'Construction Health & Safety (SACPCMP)',
      'Corporate OHS & Environmental Compliance',
    ],
  },
  {
    name: 'Basic & Enrolled Nursing Auxiliary',
    category: 'college_course',
    subCategory: 'Health Sciences College (SANC)',
    aliases: ['sanc', 'nursing', 'ena'],
    streams: [
      'Higher Certificate in Nursing (SANC R.169)',
      'Community & Clinic Care',
    ],
  },
  {
    name: 'Pharmacist Assistant',
    category: 'college_course',
    subCategory: 'Health Sciences College (SAPC · Basic / Post-Basic)',
    aliases: ['sapc', 'pharmacy', 'pharmacist assistant'],
    streams: [
      'Retail Community Pharmacy',
      'Institutional / Hospital Pharmacy',
    ],
  },
];

export const GENERIC_COLLEGE_STREAMS = [
  'General / Core Stream',
  'Electrical Engineering (Heavy Current)',
  'Electrical Engineering (Light Current)',
  'Mechanical Engineering',
  'Civil Engineering',
  'Financial Accounting & Bookkeeping',
  'Business & Operations Management',
  'Human Resources & Labour Relations',
  'Public Sector & Municipal Administration',
  'Software & Systems Support',
  'Supply Chain & Logistics',
  'Occupational Health & Safety (SHEQ)',
] as const;

export type CertificationSectionGroup = 'tools' | 'workplace' | 'general';

export const SA_CERTIFICATIONS_TRAINING_DIRECTORY: Array<
  SaDirectoryCatalogEntry & { certGroup: CertificationSectionGroup }
> = [
  // Workplace Tools (Microsoft Word, ERP, CRS, JDE, etc.)
  { name: 'Microsoft Word', category: 'certification', subCategory: 'Workplace Tools · Office', certGroup: 'tools', aliases: ['ms word', 'word processing'] },
  { name: 'Microsoft Excel (Intermediate / Advanced)', category: 'certification', subCategory: 'Workplace Tools · Office', certGroup: 'tools', aliases: ['ms excel', 'spreadsheets', 'pivot tables'] },
  { name: 'Microsoft PowerPoint', category: 'certification', subCategory: 'Workplace Tools · Office', certGroup: 'tools' },
  { name: 'Microsoft Outlook & Office 365', category: 'certification', subCategory: 'Workplace Tools · Office', certGroup: 'tools' },
  { name: 'Microsoft Teams & SharePoint', category: 'certification', subCategory: 'Workplace Tools · Office', certGroup: 'tools' },
  { name: 'Microsoft Access', category: 'certification', subCategory: 'Workplace Tools · Office', certGroup: 'tools' },
  { name: 'SAP ERP / S/4HANA', category: 'certification', subCategory: 'Workplace Tools · ERP', certGroup: 'tools', aliases: ['erp', 'sap mm', 'sap fico', 'sap sd', 'sap hr'] },
  { name: 'Oracle JD Edwards (JDE)', category: 'certification', subCategory: 'Workplace Tools · ERP', certGroup: 'tools', aliases: ['jde', 'jd edwards', 'oracle erp'] },
  { name: 'CRS (Central Reservation System · Amadeus / Galileo)', category: 'certification', subCategory: 'Workplace Tools · Travel & Hospitality', certGroup: 'tools', aliases: ['crs', 'amadeus', 'galileo', 'sabre'] },
  { name: 'Sage Pastel Accounting & Partner', category: 'certification', subCategory: 'Workplace Tools · Finance', certGroup: 'tools', aliases: ['pastel', 'sage 50'] },
  { name: 'Sage VIP Payroll & HR', category: 'certification', subCategory: 'Workplace Tools · Payroll', certGroup: 'tools', aliases: ['vip payroll', 'sage 300 people'] },
  { name: 'SYSPRO ERP', category: 'certification', subCategory: 'Workplace Tools · Manufacturing ERP', certGroup: 'tools', aliases: ['syspro'] },
  { name: 'Power BI & Data Analytics', category: 'certification', subCategory: 'Workplace Tools · Analytics', certGroup: 'tools' },
  { name: 'AutoCAD / SolidWorks CAD', category: 'certification', subCategory: 'Workplace Tools · Engineering', certGroup: 'tools' },
  { name: 'Salesforce / HubSpot CRM', category: 'certification', subCategory: 'Workplace Tools · CRM', certGroup: 'tools' },
  { name: 'Xero / QuickBooks Online', category: 'certification', subCategory: 'Workplace Tools · Cloud Accounting', certGroup: 'tools' },
  { name: 'POS Till & Inventory Scanner Systems', category: 'certification', subCategory: 'Workplace Tools · Retail', certGroup: 'tools' },
  { name: 'Google Workspace (Docs, Sheets, Drive)', category: 'certification', subCategory: 'Workplace Tools · Office', certGroup: 'tools' },

  // Workplace Certificates (HIRA, First Aid Level 1, Basic Fire Fighting, etc.)
  { name: 'HIRA (Hazard Identification & Risk Assessment)', category: 'certification', subCategory: 'Workplace Certificates · SHEQ', certGroup: 'workplace', aliases: ['risk assessment', 'sheq'] },
  { name: 'First Aid Level 1 (DoEL Approved)', category: 'certification', subCategory: 'Workplace Certificates · Emergency', certGroup: 'workplace', aliases: ['first aid', 'level 1'] },
  { name: 'First Aid Level 2 / Level 3 (DoEL Approved)', category: 'certification', subCategory: 'Workplace Certificates · Emergency', certGroup: 'workplace' },
  { name: 'Basic Fire Fighting & Emergency Evacuation', category: 'certification', subCategory: 'Workplace Certificates · Safety', certGroup: 'workplace', aliases: ['fire fighting', 'fire marshal'] },
  { name: 'SHE Representative (OHSA Section 17) Certificate', category: 'certification', subCategory: 'Workplace Certificates · Safety', certGroup: 'workplace', aliases: ['she rep'] },
  { name: 'SAMTRAC (NOSA Safety Management Training Course)', category: 'certification', subCategory: 'Workplace Certificates · SHEQ', certGroup: 'workplace' },
  { name: 'COMSOC Level 1 & 2 (Mining Safety Officer Certificate)', category: 'certification', subCategory: 'Workplace Certificates · Mining Safety', certGroup: 'workplace' },
  { name: 'Working at Heights & Fall Arrest (SAQA US 229998)', category: 'certification', subCategory: 'Workplace Certificates · Safety', certGroup: 'workplace' },
  { name: 'Confined Space Entry & Gas Testing Certificate', category: 'certification', subCategory: 'Workplace Certificates · Safety', certGroup: 'workplace' },
  { name: 'Lockout / Tagout (LOTO) & Zero Energy Isolation', category: 'certification', subCategory: 'Workplace Certificates · Plant Safety', certGroup: 'workplace' },
  { name: 'Forklift Operator Certificate (Counterbalance / Reach · TETA)', category: 'certification', subCategory: 'Workplace Certificates · Fleet', certGroup: 'workplace' },
  { name: 'Overhead Crane & Rigging / Banksman Certificate', category: 'certification', subCategory: 'Workplace Certificates · Lifting', certGroup: 'workplace' },
  { name: 'Food Safety & HACCP Hygiene Certificate (FoodBev SETA / CATHSSETA)', category: 'certification', subCategory: 'Workplace Certificates · Food Safety', certGroup: 'workplace', aliases: ['haccp', 'foodbev', 'cathsseta', 'food safety'] },
  { name: 'Incident & Root Cause Investigation (RCAT)', category: 'certification', subCategory: 'Workplace Certificates · SHEQ', certGroup: 'workplace' },
  { name: 'Dangerous Goods Handling (TETA Hazchem)', category: 'certification', subCategory: 'Workplace Certificates · Logistics', certGroup: 'workplace' },

  // General Certification (Trades, Statutory Registrations, ICT, Finance, Healthcare, Law)
  { name: 'Red Seal Artisan Trade Test Certificate (NAMB / merSETA)', category: 'certification', subCategory: 'Artisan & Engineering', certGroup: 'general' },
  { name: 'Electrician Wireman’s Licence (DoEL / Three-Phase)', category: 'certification', subCategory: 'Artisan & Engineering', certGroup: 'general' },
  { name: 'Millwright Red Seal Trade Certificate', category: 'certification', subCategory: 'Artisan & Engineering', certGroup: 'general' },
  { name: 'Fitter and Turner Red Seal Certificate', category: 'certification', subCategory: 'Artisan & Engineering', certGroup: 'general' },
  { name: 'Boilermaker / Welder Red Seal Certificate', category: 'certification', subCategory: 'Artisan & Engineering', certGroup: 'general' },
  { name: 'Diesel / Motor Mechanic Red Seal Certificate', category: 'certification', subCategory: 'Artisan & Engineering', certGroup: 'general' },
  { name: 'ECSA Professional Registration (PrEng / PrTech Eng / Candidate)', category: 'certification', subCategory: 'Engineering Statutory', certGroup: 'general' },
  { name: 'GCC (Government Certificate of Competency — Factories / Mines)', category: 'certification', subCategory: 'Engineering Statutory', certGroup: 'general' },
  { name: 'SACPCMP Construction Health & Safety Officer (CHSO)', category: 'certification', subCategory: 'Construction Statutory', certGroup: 'general' },
  { name: 'Fibre Optic Splicing & OTDR Testing Certificate', category: 'certification', subCategory: 'Telecoms & Technical', certGroup: 'general' },
  { name: 'Professional Driving Permit (PrDP · Goods / Passengers)', category: 'certification', subCategory: 'Logistics & Fleet', certGroup: 'general' },
  { name: 'PSIRA Grades E–A Security Officer Registration', category: 'certification', subCategory: 'Security Statutory', certGroup: 'general' },
  { name: 'Firearm Competency Certificate (SAPS / Business Purposes)', category: 'certification', subCategory: 'Security Statutory', certGroup: 'general' },
  { name: 'SAICA Chartered Accountant CA(SA) Registration', category: 'certification', subCategory: 'Finance Statutory', certGroup: 'general' },
  { name: 'SAIPA Professional Accountant (SA) Registration', category: 'certification', subCategory: 'Finance Statutory', certGroup: 'general' },
  { name: 'SAIT Registered Tax Practitioner (SARS)', category: 'certification', subCategory: 'Finance Statutory', certGroup: 'general' },
  { name: 'CIMA / CGMA Chartered Management Accountant', category: 'certification', subCategory: 'Finance & Accounting', certGroup: 'general' },
  { name: 'ICB Bookkeeping & Financial Accounting Certificate', category: 'certification', subCategory: 'Finance & Accounting', certGroup: 'general' },
  { name: 'RE5 / RE1 Regulatory Examination (FSCA · FAIS)', category: 'certification', subCategory: 'Banking & Insurance', certGroup: 'general' },
  { name: 'MFMA Municipal Minimum Competency (National Treasury)', category: 'certification', subCategory: 'Public Finance', certGroup: 'general' },
  { name: 'SANC Annual Practising Certificate (South African Nursing Council)', category: 'certification', subCategory: 'Healthcare Statutory', certGroup: 'general' },
  { name: 'HPCSA Practitioner Registration Certificate', category: 'certification', subCategory: 'Healthcare Statutory', certGroup: 'general' },
  { name: 'SAPC Pharmacy / Pharmacist Assistant Registration', category: 'certification', subCategory: 'Healthcare Statutory', certGroup: 'general' },
  { name: 'ICD-10 Clinical Coding & Medical Billing Certificate (HWSETA)', category: 'certification', subCategory: 'Healthcare Admin', certGroup: 'general' },
  { name: 'BLS / ACLS / PALS Emergency Medical Life Support', category: 'certification', subCategory: 'Healthcare Clinical', certGroup: 'general' },
  { name: 'SACE Educator Registration Certificate', category: 'certification', subCategory: 'Education Statutory', certGroup: 'general' },
  { name: 'OD ETDP Assessor & Moderator Registration (ETDP SETA)', category: 'certification', subCategory: 'Training & HR', certGroup: 'general' },
  { name: 'SABPP HR Practitioner Registration & Skills Development Facilitator (SDF)', category: 'certification', subCategory: 'HR Statutory', certGroup: 'general' },
  { name: 'LPC Legal Practice Council Admitted Attorney / Advocate', category: 'certification', subCategory: 'Legal Statutory', certGroup: 'general' },
  { name: 'POPIA Information Officer & FICA Compliance Certification', category: 'certification', subCategory: 'Compliance & Governance', certGroup: 'general' },
  { name: 'Practical Labour Law Short Course (CCMA / LRA / BCEA)', category: 'certification', subCategory: 'HR & Legal', certGroup: 'general' },
  { name: 'CompTIA A+ & Network+ Certification', category: 'certification', subCategory: 'ICT & Networking', certGroup: 'general' },
  { name: 'CompTIA Security+ / Cybersecurity Fundamentals', category: 'certification', subCategory: 'ICT & Cybersecurity', certGroup: 'general' },
  { name: 'Microsoft Azure Fundamentals (AZ-900) / Administrator (AZ-104)', category: 'certification', subCategory: 'Cloud Computing', certGroup: 'general' },
  { name: 'AWS Certified Cloud Practitioner / Solutions Architect', category: 'certification', subCategory: 'Cloud Computing', certGroup: 'general' },
  { name: 'Google IT Support Professional Certificate', category: 'certification', subCategory: 'ICT & Support', certGroup: 'general' },
  { name: 'PMP / PRINCE2 Foundation & Practitioner', category: 'certification', subCategory: 'Project Management', certGroup: 'general' },
  { name: 'W&RSETA POS Till Operations & Merchandising Certificate', category: 'certification', subCategory: 'Retail Training', certGroup: 'general' },
  { name: 'SAVC Veterinary / Para-Veterinary Registration', category: 'certification', subCategory: 'Veterinary Statutory', certGroup: 'general', aliases: ['savc', 'vet', 'animal health'] },
  { name: 'PPRA / EAAB Property Practitioner Fidelity Fund Certificate (FFC)', category: 'certification', subCategory: 'Property Statutory', certGroup: 'general', aliases: ['ppra', 'eaab', 'estate agent', 'ffc'] },
  { name: 'ASSA Actuarial Society of South Africa Examinations', category: 'certification', subCategory: 'Actuarial Professional Body', certGroup: 'general', aliases: ['assa', 'actuary'] },
  { name: 'AAT(SA) Accounting Technician Qualification', category: 'certification', subCategory: 'Finance & Accounting', certGroup: 'general', aliases: ['aat', 'aatsa'] },
  { name: 'IRBA Registered Auditor (RA) Designation', category: 'certification', subCategory: 'Audit Statutory', certGroup: 'general', aliases: ['irba', 'registered auditor'] },
  { name: 'ACCA Chartered Certified Accountant', category: 'certification', subCategory: 'Finance & Accounting', certGroup: 'general', aliases: ['acca'] },
  { name: 'CGISA Chartered Governance / Company Secretary Qualification', category: 'certification', subCategory: 'Governance & Legal', certGroup: 'general', aliases: ['cgisa', 'cssa', 'company secretary'] },
  { name: 'SACQSP Registered Quantity Surveyor (PrQS)', category: 'certification', subCategory: 'Built Environment Statutory', certGroup: 'general', aliases: ['sacqsp', 'prqs'] },
  { name: 'SACAP Registered Architectural Professional', category: 'certification', subCategory: 'Built Environment Statutory', certGroup: 'general', aliases: ['sacap', 'architect'] },
  { name: 'SACNASP Registered Natural Scientist (PrSciNat)', category: 'certification', subCategory: 'Science Statutory', certGroup: 'general', aliases: ['sacnasp', 'prscinat'] },
  { name: 'SACSSP Registered Social Worker / Social Auxiliary Worker', category: 'certification', subCategory: 'Social Services Statutory', certGroup: 'general', aliases: ['sacssp', 'social worker'] },
  { name: 'AHPCSA Allied Health Professions Registration', category: 'certification', subCategory: 'Healthcare Statutory', certGroup: 'general', aliases: ['ahpcsa'] },
  { name: 'SAQA DFQEAS Foreign Qualification Evaluation (SCOE)', category: 'certification', subCategory: 'Qualification Evaluation', certGroup: 'general', aliases: ['saqa', 'dfqeas', 'scoe'] },
  { name: 'SAPVIA PV GreenCard Solar Installer Certificate', category: 'certification', subCategory: 'Renewable Energy', certGroup: 'general', aliases: ['sapvia', 'solar pv'] },
  { name: 'FGASA Field Guide Qualification (Level 1+)', category: 'certification', subCategory: 'Tourism & Conservation', certGroup: 'general', aliases: ['fgasa', 'game ranger', 'field guide'] },
  { name: 'WSET Level 2 / 3 Wine & Spirits Certificate', category: 'certification', subCategory: 'Hospitality & Sommelier', certGroup: 'general', aliases: ['wset', 'sommelier'] },
  { name: 'ACAMS Certified Anti-Money Laundering Specialist (CAMS)', category: 'certification', subCategory: 'Compliance & Banking', certGroup: 'general', aliases: ['cams', 'aml', 'acams'] },
  { name: 'CISA / CPrac Compliance Institute of South Africa', category: 'certification', subCategory: 'Compliance & Governance', certGroup: 'general', aliases: ['cisa', 'cprac', 'compliance'] },
  { name: 'ISTQB Certified Tester (Foundation / Advanced)', category: 'certification', subCategory: 'IT & Quality Assurance', certGroup: 'general', aliases: ['istqb', 'qa testing'] },
  { name: 'CKA Certified Kubernetes Administrator', category: 'certification', subCategory: 'Cloud & DevOps', certGroup: 'general', aliases: ['cka', 'kubernetes'] },
  { name: 'TOGAF Enterprise Architecture Certification', category: 'certification', subCategory: 'IT Architecture', certGroup: 'general', aliases: ['togaf', 'enterprise architect'] },
  { name: 'NEBOSH International General Certificate (OHS)', category: 'certification', subCategory: 'Workplace Certificates · SHEQ', certGroup: 'workplace', aliases: ['nebosh', 'ohs'] },
  { name: 'ICAM Incident Cause Analysis Method Certificate', category: 'certification', subCategory: 'Workplace Certificates · SHEQ', certGroup: 'workplace', aliases: ['icam', 'incident investigation'] },
  { name: 'NACE / AMPP Coating & Corrosion Inspector Certificate', category: 'certification', subCategory: 'Engineering & Inspection', certGroup: 'general', aliases: ['nace', 'ampp', 'corrosion'] },
  { name: 'IWE International Welding Engineer Diploma', category: 'certification', subCategory: 'Engineering & Welding', certGroup: 'general', aliases: ['iwe', 'welding engineer'] },
  { name: 'NDT Non-Destructive Testing (UT, RT, MT, PT — Level 2/3)', category: 'certification', subCategory: 'Engineering & Inspection', certGroup: 'general', aliases: ['ndt', 'ultrasonic', 'radiographic'] },
  { name: 'Primavera P6 Project Scheduling & Planning', category: 'certification', subCategory: 'Workplace Tools · Projects', certGroup: 'tools', aliases: ['primavera', 'p6', 'scheduling'] },
  { name: 'Autodesk Revit / BIM Modelling', category: 'certification', subCategory: 'Workplace Tools · Engineering', certGroup: 'tools', aliases: ['revit', 'bim'] },
  { name: 'Air-conditioning & Refrigeration Red Seal Trade Certificate', category: 'certification', subCategory: 'Artisan & Engineering', certGroup: 'general', aliases: ['hvac', 'refrigeration', 'red seal'] },
  { name: 'Plumber Red Seal Trade Certificate', category: 'certification', subCategory: 'Artisan & Construction', certGroup: 'general', aliases: ['plumber', 'red seal'] },
  { name: 'Bricklayer / Carpenter / Joiner Red Seal Trade Certificate', category: 'certification', subCategory: 'Artisan & Construction', certGroup: 'general', aliases: ['bricklayer', 'carpenter', 'joiner', 'red seal'] },
  { name: 'Rigger & Slinger Red Seal Trade Certificate', category: 'certification', subCategory: 'Artisan & Mining', certGroup: 'general', aliases: ['rigger', 'slinger', 'red seal'] },
  { name: 'Toolmaker / Instrument Mechanician Red Seal Certificate', category: 'certification', subCategory: 'Artisan & Engineering', certGroup: 'general', aliases: ['toolmaker', 'instrument mechanician', 'red seal'] },
  { name: 'Chef / Professional Cookery Red Seal Trade Certificate', category: 'certification', subCategory: 'Hospitality & Trades', certGroup: 'general', aliases: ['chef', 'cook', 'red seal'] },
  { name: 'Hairdresser Red Seal Trade Certificate', category: 'certification', subCategory: 'Services & Trades', certGroup: 'general', aliases: ['hairdresser', 'red seal'] },
  { name: 'Goldsmith / Manufacturing Jeweller Red Seal Certificate', category: 'certification', subCategory: 'Manufacturing & Trades', certGroup: 'general', aliases: ['goldsmith', 'jeweller', 'red seal'] },
];

export function normalizeSearchText(raw: string): string {
  return String(raw || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’‘`]/g, "'")
    .replace(/[–—-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function searchLocalDirectoryCatalog(
  entries: SaDirectoryCatalogEntry[],
  query: string,
  exclude: string[] = [],
  limit = 10
): SaDirectoryCatalogEntry[] {
  const excludeLower = new Set(exclude.map((e) => normalizeSearchText(e)));
  const qNorm = normalizeSearchText(query || '');
  const available = entries.filter((e) => !excludeLower.has(normalizeSearchText(e.name)));

  if (!qNorm) return available.slice(0, limit);

  const tokens = qNorm.split(/\s+/).filter(Boolean);
  const scored: Array<{ entry: SaDirectoryCatalogEntry; rank: number }> = [];

  for (const entry of available) {
    const nameNorm = normalizeSearchText(entry.name);
    const subNorm = normalizeSearchText(entry.subCategory);
    const provNorm = normalizeSearchText(entry.province || '');
    const aliasNorm = normalizeSearchText((entry.aliases || []).join(' '));
    const streamsNorm = normalizeSearchText((entry.streams || []).join(' '));
    const combined = `${nameNorm} ${subNorm} ${provNorm} ${aliasNorm} ${streamsNorm}`;

    let rank = 0;
    if (nameNorm === qNorm) rank += 200;
    else if (nameNorm.startsWith(qNorm)) rank += 150;
    else if (nameNorm.includes(qNorm)) rank += 110;
    else if (aliasNorm.includes(qNorm)) rank += 90;
    else if (streamsNorm.includes(qNorm)) rank += 75;
    else if (subNorm.includes(qNorm) || provNorm.includes(qNorm)) rank += 50;

    const words = combined.split(/[^a-z0-9']+/).filter(Boolean);
    const tokenMatches = (t: string) =>
      t.length <= 2 ? words.some((w) => w === t) : combined.includes(t);

    if (tokens.length > 0 && tokens.every(tokenMatches)) {
      rank += 70;
    } else if (tokens.some((t) => t.length >= 3 && combined.includes(t))) {
      rank += 35;
    }

    if (rank > 0) scored.push({ entry, rank });
  }

  scored.sort((a, b) => b.rank - a.rank || a.entry.name.localeCompare(b.entry.name));
  return scored.slice(0, limit).map((s) => s.entry);
}

export function searchLocalSaInstitutions(
  institutionType: SaInstitutionTypeKey | string | undefined,
  query: string,
  limit = 10
): SaDirectoryCatalogEntry[] {
  const raw = normalizeSearchText(String(institutionType || ''));
  const pool =
    raw.includes('high') || raw.includes('school')
      ? SA_SCHOOLS_DIRECTORY
      : raw.includes('tertiary') || raw.includes('college') || raw.includes('tvet')
      ? SA_COLLEGES_DIRECTORY
      : SA_UNIVERSITIES_DIRECTORY;
  return searchLocalDirectoryCatalog(pool, query, [], limit);
}

export interface CollegeCourseFilterContext {
  institution?: string;
  tertiaryType?: string;
  level?: string;
}

export function searchLocalSaCollegeCoursesFiltered(
  query: string,
  context: CollegeCourseFilterContext = {},
  limit = 10
): SaDirectoryCatalogEntry[] {
  const instNorm = normalizeSearchText(context.institution || '');
  const typeNorm = normalizeSearchText(context.tertiaryType || '');
  const levelNorm = normalizeSearchText(context.level || '');

  const wantsNcv = typeNorm.includes('ncv') || levelNorm.includes('ncv');
  const wantsNated =
    typeNorm.includes('nated') || /\bn[1-6]\b/.test(levelNorm) || levelNorm.includes('n6');
  const wantsQcto = typeNorm.includes('qcto') || typeNorm.includes('occupational') || levelNorm.includes('qcto');
  const wantsTrade = typeNorm.includes('trade') || typeNorm.includes('short course') || levelNorm.includes('artisan');
  const isHealthCollege = /\b(nurs|mediclinic|netcare|life healthcare|pharmac|health)\b/.test(instNorm);
  const isItCollege = /\b(wethinkcode|belgian campus|ctu|richfield|ict|software)\b/.test(instNorm);
  const isSafetyCollege = /\b(nosa|safety|sheq)\b/.test(instNorm);

  const qNorm = normalizeSearchText(query || '');
  const tokens = qNorm.split(/\s+/).filter(Boolean);

  const scored = SA_COLLEGE_COURSES.map((entry) => {
    const nameNorm = normalizeSearchText(entry.name);
    const subNorm = normalizeSearchText(entry.subCategory);
    const streamNorm = normalizeSearchText((entry.streams || []).join(' '));
    const combined = `${nameNorm} ${subNorm} ${streamNorm}`;

    let score = 0;
    let matchesQuery = !qNorm;
    if (qNorm) {
      if (nameNorm === qNorm) {
        score += 200;
        matchesQuery = true;
      } else if (nameNorm.startsWith(qNorm)) {
        score += 150;
        matchesQuery = true;
      } else if (nameNorm.includes(qNorm)) {
        score += 110;
        matchesQuery = true;
      } else if (streamNorm.includes(qNorm)) {
        score += 80;
        matchesQuery = true;
      } else if (subNorm.includes(qNorm)) {
        score += 55;
        matchesQuery = true;
      }
      if (tokens.length > 0 && tokens.every((t) => combined.includes(t))) {
        score += 65;
        matchesQuery = true;
      } else if (tokens.some((t) => t.length >= 2 && combined.includes(t))) {
        score += 30;
        matchesQuery = true;
      }
    }

    if (!matchesQuery) return null;

    // Context boosts/penalties based on selected College, Qualification Type, and Level
    if (wantsNcv && combined.includes('ncv')) score += 60;
    else if (wantsNcv && !combined.includes('ncv')) score -= 18;

    if (wantsNated && (combined.includes('nated') || combined.includes('n4') || combined.includes('n1'))) score += 60;
    else if (wantsNated && !combined.includes('nated')) score -= 18;

    if (wantsQcto && (combined.includes('qcto') || combined.includes('occupational') || combined.includes('samtrac'))) score += 60;
    if (wantsTrade && (combined.includes('engineering') || combined.includes('safety') || combined.includes('trade'))) score += 45;

    if (isHealthCollege && /\b(nurs|pharmac|health|clinic)\b/.test(combined)) score += 90;
    if (isItCollege && /\b(information technology|computer|software|ict|network)\b/.test(combined)) score += 90;
    if (isSafetyCollege && /\b(safety|sheq|samtrac|ohs|environment)\b/.test(combined)) score += 90;

    return { entry, score };
  }).filter((item): item is { entry: SaDirectoryCatalogEntry; score: number } => Boolean(item));

  scored.sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name));
  return scored.slice(0, limit).map((s) => s.entry);
}

export function searchLocalSaCollegeCourses(query: string, limit = 10): SaDirectoryCatalogEntry[] {
  return searchLocalDirectoryCatalog(SA_COLLEGE_COURSES, query, [], limit);
}

export function getStreamsForCollegeCourse(courseName?: string): string[] {
  const clean = String(courseName || '').trim().toLowerCase();
  if (!clean) return [...GENERIC_COLLEGE_STREAMS];

  const exact = SA_COLLEGE_COURSES.find((c) => c.name.toLowerCase() === clean);
  if (exact?.streams?.length) return exact.streams;

  const partial = SA_COLLEGE_COURSES.find(
    (c) =>
      clean.includes(c.name.toLowerCase().split('(')[0].trim()) ||
      c.name.toLowerCase().includes(clean) ||
      clean.split(/\s+/).some((w) => w.length >= 5 && c.name.toLowerCase().includes(w))
  );
  if (partial?.streams?.length) return partial.streams;

  return [...GENERIC_COLLEGE_STREAMS];
}

export function searchLocalSaCertifications(
  query: string,
  existing: string[] = [],
  limit = 10,
  group?: CertificationSectionGroup
): SaDirectoryCatalogEntry[] {
  const pool = group
    ? SA_CERTIFICATIONS_TRAINING_DIRECTORY.filter((item) => item.certGroup === group)
    : SA_CERTIFICATIONS_TRAINING_DIRECTORY;
  return searchLocalDirectoryCatalog(pool, query, existing, limit);
}
