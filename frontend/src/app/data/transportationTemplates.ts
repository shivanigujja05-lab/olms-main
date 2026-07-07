import type { Template } from '../types/editor';

type TransportationSpec = {
  id: string;
  name: string;
  domain: string;
  jobRole: string;
  accent: string;
  light: string;
  tag: string;
  body: string;
  designation: string;
  department: string;
  joiningDate: string;
  salary: string;
  workMode: string;
  benefits: string;
  closing: string;
};

function buildTransportationTemplate(spec: TransportationSpec): Template {
  return {
    id: spec.id,
    name: spec.name,
    category: 'Letter',
    style: ['Professional', 'Modern'],
    description: `Uptoskills offer letter template for ${spec.jobRole} in ${spec.domain}.`,
    accentColor: spec.accent,
    domain: spec.domain,
    jobRole: spec.jobRole,
    elements: [
      { id: 'bg', type: 'rect', x: 0, y: 0, width: 794, height: 1123, fill: '#F8FAFC', zIndex: 0 },
      { id: 'hdr', type: 'rect', x: 0, y: 0, width: 794, height: 148, fill: spec.accent, zIndex: 1 },
      { id: 'hbar', type: 'rect', x: 0, y: 148, width: 794, height: 4, fill: spec.light, zIndex: 2 },
      { id: 'logo', type: 'image', x: 36, y: 30, width: 68, height: 68, isPlaceholder: true, fill: 'rgba(255,255,255,0.15)', borderRadius: 10, zIndex: 5 },
      { id: 'co', type: 'text', x: 122, y: 40, width: 450, height: 28, content: 'Uptoskills', fontSize: 18, fontWeight: '700', color: '#FFFFFF', fontFamily: 'Inter', zIndex: 5 },
      { id: 'cotag', type: 'text', x: 122, y: 74, width: 400, height: 18, content: 'Transportation & Logistics • Operations Careers', fontSize: 10, color: 'rgba(255,255,255,0.78)', fontFamily: 'Inter', zIndex: 5 },
      { id: 'badge', type: 'rect', x: 624, y: 34, width: 130, height: 24, fill: spec.light, borderRadius: 12, zIndex: 4 },
      { id: 'badge-t', type: 'text', x: 624, y: 41, width: 130, height: 12, content: spec.tag, fontSize: 9, fontWeight: '700', color: spec.accent, fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
      { id: 'date', type: 'text', x: 40, y: 184, width: 200, height: 18, content: 'June 18, 2026', fontSize: 11, color: '#6B7280', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'rname', type: 'text', x: 40, y: 214, width: 440, height: 26, content: 'Mr. Arjun Rao', fontSize: 15, fontWeight: '700', color: '#111827', fontFamily: 'Inter', zIndex: 5 },
      { id: 'raddr', type: 'text', x: 40, y: 242, width: 440, height: 18, content: '12/4 Logistics Park, Chennai 600028', fontSize: 11, color: '#6B7280', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'div', type: 'line', x: 40, y: 278, width: 714, height: 1, stroke: '#E5E7EB', strokeWidth: 1, zIndex: 3 },
      { id: 'title', type: 'text', x: 40, y: 296, width: 714, height: 30, content: `Offer of Employment — ${spec.jobRole}`, fontSize: 17, fontWeight: '700', color: '#111827', fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
      { id: 'pbg', type: 'rect', x: 177, y: 336, width: 440, height: 28, fill: spec.light, borderRadius: 14, zIndex: 3 },
      { id: 'pt', type: 'text', x: 177, y: 344, width: 440, height: 14, content: `${spec.domain} · ${spec.jobRole}`, fontSize: 10, fontWeight: '600', color: spec.accent, fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
      { id: 'dear', type: 'text', x: 40, y: 384, width: 500, height: 20, content: 'Dear Arjun,', fontSize: 12, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'body', type: 'text', x: 40, y: 416, width: 714, height: 64, content: spec.body, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', lineHeight: 1.8, zIndex: 5 },
      { id: 'th', type: 'text', x: 40, y: 494, width: 300, height: 22, content: 'Employment Terms', fontSize: 13, fontWeight: '700', color: '#111827', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tbar', type: 'rect', x: 40, y: 520, width: 36, height: 3, fill: spec.accent, zIndex: 3 },
      { id: 'tl1', type: 'text', x: 40, y: 536, width: 190, height: 18, content: 'Designation:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv1', type: 'text', x: 250, y: 536, width: 504, height: 18, content: spec.designation, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'tl2', type: 'text', x: 40, y: 562, width: 190, height: 18, content: 'Department:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv2', type: 'text', x: 250, y: 562, width: 504, height: 18, content: spec.department, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'tl3', type: 'text', x: 40, y: 588, width: 190, height: 18, content: 'Joining Date:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv3', type: 'text', x: 250, y: 588, width: 504, height: 18, content: spec.joiningDate, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'tl4', type: 'text', x: 40, y: 614, width: 190, height: 18, content: 'Annual CTC:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv4', type: 'text', x: 250, y: 614, width: 504, height: 18, content: spec.salary, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'tl5', type: 'text', x: 40, y: 640, width: 190, height: 18, content: 'Work Mode:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv5', type: 'text', x: 250, y: 640, width: 504, height: 18, content: spec.workMode, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'bh', type: 'text', x: 40, y: 680, width: 300, height: 22, content: 'Benefits', fontSize: 13, fontWeight: '700', color: '#111827', fontFamily: 'Inter', zIndex: 5 },
      { id: 'bbar', type: 'rect', x: 40, y: 706, width: 36, height: 3, fill: spec.accent, zIndex: 3 },
      { id: 'btxt', type: 'text', x: 40, y: 722, width: 714, height: 52, content: spec.benefits, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', lineHeight: 1.8, zIndex: 5 },
      { id: 'close', type: 'text', x: 40, y: 790, width: 714, height: 44, content: spec.closing, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', lineHeight: 1.8, zIndex: 5 },
      { id: 'sl1', type: 'line', x: 40, y: 874, width: 180, height: 1, stroke: '#D1D5DB', strokeWidth: 1, zIndex: 3 },
      { id: 'sn1', type: 'text', x: 40, y: 882, width: 200, height: 18, content: 'Priyanka Sharma', fontSize: 11, fontWeight: '700', color: spec.accent, fontFamily: 'Inter', zIndex: 5 },
      { id: 'st1', type: 'text', x: 40, y: 900, width: 260, height: 16, content: 'HR Manager, Uptoskills', fontSize: 10, color: '#6B7280', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'sl2', type: 'line', x: 494, y: 874, width: 180, height: 1, stroke: '#D1D5DB', strokeWidth: 1, zIndex: 3 },
      { id: 'sn2', type: 'text', x: 494, y: 882, width: 200, height: 18, content: 'Arjun Rao', fontSize: 11, fontWeight: '700', color: spec.accent, fontFamily: 'Inter', zIndex: 5 },
      { id: 'sd2', type: 'text', x: 494, y: 900, width: 180, height: 16, content: 'Date: _______________', fontSize: 10, color: '#6B7280', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'fbg', type: 'rect', x: 0, y: 1074, width: 794, height: 49, fill: spec.light, zIndex: 1 },
      { id: 'fbar', type: 'rect', x: 0, y: 1074, width: 794, height: 3, fill: spec.accent, zIndex: 2 },
      { id: 'ftxt', type: 'text', x: 40, y: 1088, width: 714, height: 18, content: 'Uptoskills • Chennai Logistics Hub • hr@uptoskills.in', fontSize: 9, color: spec.accent, fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
    ],
  };
}

export const TRANSPORTATION_TEMPLATES: Template[] = [
  buildTransportationTemplate({
    id: 'transport-supply-chain-analyst',
    name: 'TL · Supply Chain & Procurement',
    domain: 'Supply Chain & Procurement',
    jobRole: 'Supply Chain Analyst',
    accent: '#0F766E',
    light: '#CCFBF1',
    tag: '🚚 Supply Chain',
    body: 'Uptoskills is pleased to offer you the position of Supply Chain Analyst in our Procurement and Operations division. Your experience in demand planning, supplier coordination, and process optimization makes you a strong contributor to our logistics network.',
    designation: 'Supply Chain Analyst',
    department: 'Supply Chain & Procurement',
    joiningDate: 'July 10, 2026',
    salary: '₹9,60,000 per annum',
    workMode: 'Hybrid • 3 days WFO',
    benefits: 'Medical insurance • PF • Travel reimbursement • Learning stipend • Annual performance bonus',
    closing: 'Please confirm your acceptance by June 28, 2026. We are excited to welcome you to Uptoskills and support your growth in supply chain excellence.',
  }),
  buildTransportationTemplate({
    id: 'transport-logistics-manager',
    name: 'TL · Logistics, Warehousing & Fleet',
    domain: 'Logistics, Warehousing & Fleet',
    jobRole: 'Logistics Manager',
    accent: '#7C3AED',
    light: '#EDE9FE',
    tag: '📦 Logistics',
    body: 'Uptoskills is delighted to offer you the role of Logistics Manager. Your strong track record in warehouse operations, fleet coordination, and route planning aligns well with our mission to build reliable, scalable transportation services.',
    designation: 'Logistics Manager',
    department: 'Logistics, Warehousing & Fleet',
    joiningDate: 'July 15, 2026',
    salary: '₹12,40,000 per annum',
    workMode: 'On-site • Regional operations hub',
    benefits: 'Health coverage • PF • Fuel allowance • Shift bonus • Leadership development programme',
    closing: 'Please confirm your acceptance by June 30, 2026. We look forward to welcoming you to Uptoskills and helping you drive operational excellence.',
  }),
];
