import type { CanvasElement } from '../types/editor';

const STORE_PREFIX = 'offer_letter_doc_';

interface StoredDocument {
  templateId: string;
  pages: { id: string; elements: CanvasElement[] }[];
  savedAt: string;
}

export function saveDocument(templateId: string, pages: { id: string; elements: CanvasElement[] }[]): void {
  try {
    const doc: StoredDocument = {
      templateId,
      pages,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORE_PREFIX + templateId, JSON.stringify(doc));
  } catch {}
}

export function loadDocument(templateId: string): StoredDocument | null {
  try {
    const raw = localStorage.getItem(STORE_PREFIX + templateId);
    if (!raw) return null;
    return JSON.parse(raw) as StoredDocument;
  } catch {
    return null;
  }
}

export function clearDocument(templateId: string): void {
  localStorage.removeItem(STORE_PREFIX + templateId);
}
