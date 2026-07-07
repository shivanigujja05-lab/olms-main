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

// ─── Import other sector templates (uncomment when you create the files) ──
// import { MANUFACTURING_TEMPLATES } from './manufacturingTemplates';
// import { ENERGY_TEMPLATES } from './energyTemplates';
// import { AGRICULTURE_TEMPLATES } from './agricultureTemplates';
// import { RETAIL_TEMPLATES } from './retailTemplates';
// import { TELECOM_TEMPLATES } from './telecomTemplates';
// import { TRANSPORT_TEMPLATES } from './transportTemplates';
// import { CONSTRUCTION_TEMPLATES } from './constructionTemplates';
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
  ...TRANSPORTATION_TEMPLATES.map(t => ({ ...t, sector: 'Transportation & Logistics' as const })),
];
