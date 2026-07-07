// ─── IT Sector Hierarchical Data ─────────────────────────────────────────────
// Structure: IT Industry → Domain → Job Role → Career Level

export const IT_DOMAIN_ROLE_MAP: Record<string, string[]> = {
  'Software Development':         ['Software Engineer', 'Senior Software Engineer', 'Full Stack Developer', 'QA Engineer'],
  'Web Development':              ['Full Stack Developer', 'Software Engineer'],
  'Mobile App Development':       ['Software Engineer', 'Full Stack Developer'],
  'Cybersecurity':                ['Cybersecurity Analyst', 'Ethical Hacker', 'System Administrator'],
  'Ethical Hacking':              ['Ethical Hacker', 'Cybersecurity Analyst'],
  'Cloud Computing':              ['Cloud Engineer', 'DevOps Engineer', 'System Administrator'],
  'Artificial Intelligence (AI)': ['AI Engineer', 'Data Scientist'],
  'Machine Learning (ML)':        ['AI Engineer', 'Data Scientist'],
  'Data Science':                 ['Data Scientist', 'AI Engineer'],
  'Data Analytics':               ['Data Scientist'],
  'DevOps':                       ['DevOps Engineer', 'Cloud Engineer', 'System Administrator'],
  'Blockchain':                   ['Software Engineer', 'Full Stack Developer'],
  'IoT':                          ['Software Engineer', 'Network Administrator'],
  'Network Engineering':          ['Network Administrator', 'System Administrator'],
  'Database Administration':      ['System Administrator'],
  'QA & Testing':                 ['QA Engineer', 'Software Engineer'],
  'IT Support & Service Mgmt':    ['System Administrator'],
  'ERP / CRM / SAP':              ['ERP Consultant'],
};

export const IT_DOMAINS: string[] = Object.keys(IT_DOMAIN_ROLE_MAP);

export const IT_LEVELS: string[] = [
  'Entry Level',
  'Mid Level',
  'Senior Level',
  'Leadership Level',
  'Executive Level',
];

/** Flat list of all unique job roles across all domains */
export const IT_ALL_JOB_ROLES: string[] = [
  'Software Engineer',
  'Senior Software Engineer',
  'Full Stack Developer',
  'Cybersecurity Analyst',
  'Ethical Hacker',
  'Cloud Engineer',
  'AI Engineer',
  'Data Scientist',
  'DevOps Engineer',
  'Network Administrator',
  'QA Engineer',
  'System Administrator',
  'ERP Consultant',
];
