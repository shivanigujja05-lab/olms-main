export interface UserProfile {
  name: string;
  email: string;
  company: string;
  memberSince: string;
}

export interface RecentDocument {
  id: string;
  templateId: string;
  name: string;
  date: string;
  status: 'Draft' | 'Sent';
}

export interface UsageStats {
  lettersCreated: number;
  pdfExports: number;
  templatesUsed: string[];
}

const PROFILE_KEY = 'offer_letter_profile';
const RECENT_KEY = 'offer_letter_recent';
const STATS_KEY = 'offer_letter_stats';

export function getProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    name: 'Your Name',
    email: 'you@company.com',
    company: 'Your Company',
    memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
  };
}

export function saveProfile(profile: UserProfile): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function getRecentDocuments(): RecentDocument[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

export function trackDocumentOpen(templateId: string, name: string): void {
  const recent = getRecentDocuments();
  const existing = recent.find(r => r.templateId === templateId);
  const doc: RecentDocument = {
    id: existing?.id ?? Math.random().toString(36).slice(2),
    templateId,
    name,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    status: 'Draft',
  };
  const updated = [doc, ...recent.filter(r => r.templateId !== templateId)].slice(0, 10);
  localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
}

export function markDocumentSent(templateId: string): void {
  const recent = getRecentDocuments();
  const updated = recent.map(r => r.templateId === templateId ? { ...r, status: 'Sent' as const } : r);
  localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
}

export function getStats(): UsageStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { lettersCreated: 0, pdfExports: 0, templatesUsed: [] };
}

export function trackExport(): void {
  const stats = getStats();
  stats.pdfExports += 1;
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

export function trackTemplateUsed(templateId: string): void {
  const stats = getStats();
  stats.lettersCreated += 1;
  if (!stats.templatesUsed.includes(templateId)) {
    stats.templatesUsed = [...stats.templatesUsed, templateId];
  }
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}
