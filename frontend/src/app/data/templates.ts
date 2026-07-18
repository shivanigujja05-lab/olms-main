import { Template } from '../types/editor';
import { EDUCATION_TEMPLATES } from './educationTemplates';
import { FINANCE_TEMPLATES } from './financeTemplates';
import { HC_TEMPLATES } from './healthcareTemplates';
import { IT_MISSING_TEMPLATES } from './itTemplates';
import { MANUFACTURING_TEMPLATES } from './manufacturingTemplates';
import { ENERGY_TEMPLATES } from './energyTemplates';
import { AGRICULTURE_TEMPLATES } from './agricultureTemplates';
import { RETAIL_TEMPLATES } from './retailTemplates';
import { TRANSPORTATION_TEMPLATES } from './transportationTemplates';
import { TELECOM_TEMPLATES } from './telecomTemplates';
import { CONSTRUCTION_TEMPLATES } from './constructionTemplates';
import { MEDIA_TEMPLATES } from './mediaTemplates';
import { BUSINESS_TEMPLATES } from './businessTemplates';
import { GOV_TEMPLATES } from './govTemplates';
import { HOSPITALITY_TEMPLATES } from './hospitalityTemplates';

// ─── Import other sector templates (uncomment when you create the files) ──
// import { MANUFACTURING_TEMPLATES } from './manufacturingTemplates';
// import { ENERGY_TEMPLATES } from './energyTemplates';
// import { AGRICULTURE_TEMPLATES } from './agricultureTemplates';
// import { RETAIL_TEMPLATES } from './retailTemplates';
// import { TRANSPORT_TEMPLATES } from './transportTemplates';
// import { MEDIA_TEMPLATES } from './mediaTemplates';
// import { BUSINESS_TEMPLATES } from './businessTemplates';
// import { GOV_TEMPLATES } from './govTemplates';
// import { HOSPITALITY_TEMPLATES } from './hospitalityTemplates';

export const TEMPLATES: Template[] = [
  ...HC_TEMPLATES.map(t => ({ ...t, sector: 'healthcare' as const })),
  ...EDUCATION_TEMPLATES.map(t => ({ ...t, sector: 'Education & Research' as const })),
  ...FINANCE_TEMPLATES.map(t => ({ ...t, sector: 'Finance & FinTech' as const })),
  ...IT_MISSING_TEMPLATES.map(t => ({ ...t, sector: 'it' as const })),
  ...MANUFACTURING_TEMPLATES.map(t => ({ ...t, sector: 'Manufacturing & Industrial' as const })),
  ...ENERGY_TEMPLATES.map(t => ({ ...t, sector: 'Energy & Environment' as const })),
  ...AGRICULTURE_TEMPLATES.map(t => ({ ...t, sector: 'Agriculture & Food Systems' as const })),
  ...RETAIL_TEMPLATES.map(t => ({ ...t, sector: 'Retail & Consumer Goods' as const })),
  ...TELECOM_TEMPLATES.map(t => ({ ...t, sector: 'Telecommunications & Networking' as const })),
  ...TRANSPORTATION_TEMPLATES.map(t => ({ ...t, sector: 'Transportation & Logistics' as const })),
  ...CONSTRUCTION_TEMPLATES.map(t => ({ ...t, sector: 'Construction & Real Estate' as const })),
  ...MEDIA_TEMPLATES.map(t => ({ ...t, sector: 'Media & Creative Industries' as const })),
  ...BUSINESS_TEMPLATES.map(t => ({ ...t, sector: 'Business & Professional Services' as const })),
  ...GOV_TEMPLATES.map(t => ({ ...t, sector: 'Government & Public Sector' as const })),
  ...HOSPITALITY_TEMPLATES.map(t => ({ ...t, sector: 'Hospitality & Tourism' as const })),
];
