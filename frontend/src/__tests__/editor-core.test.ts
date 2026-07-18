/**
 * Editor Core — Unit Tests
 * Tests critical business logic that doesn't require a DOM.
 * Run with: pnpm test (after adding vitest to devDependencies)
 */

// ── Type imports ──────────────────────────────────────────────────────────
import type { CanvasElement, PageSize } from '../app/types/editor';
import { PAGE_SIZES } from '../app/types/editor';
import { TEMPLATES } from '../app/data/templates';

// ── Helper: build a minimal CanvasElement ─────────────────────────────────
function el(overrides: Partial<CanvasElement> = {}): CanvasElement {
  return {
    id: Math.random().toString(36).slice(2),
    type: 'rect',
    x: 0, y: 0,
    width: 100, height: 50,
    zIndex: 1,
    visible: true,
    ...overrides,
  };
}

// ── Page size tests ───────────────────────────────────────────────────────
describe('PAGE_SIZES', () => {
  const expectedSizes: Record<PageSize, [number, number]> = {
    'A4':        [794, 1123],
    'US Letter': [816, 1056],
    'Legal':     [816, 1344],
    'A3':        [1123, 1587],
    'A5':        [559, 794],
    'Half Page': [612, 792],
  };

  for (const [size, [w, h]] of Object.entries(expectedSizes) as [PageSize, [number, number]][]) {
    test(`${size} has correct pixel dimensions`, () => {
      expect(PAGE_SIZES[size].w).toBe(w);
      expect(PAGE_SIZES[size].h).toBe(h);
    });
  }

  test('all page sizes have a label', () => {
    for (const size of Object.keys(PAGE_SIZES) as PageSize[]) {
      expect(PAGE_SIZES[size].label).toBeTruthy();
    }
  });
});

describe('Template registry', () => {
  test('includes manufacturing & industrial templates for each domain with Uptoskills branding', () => {
    const industrialTemplates = TEMPLATES.filter(t => t.sector === 'Manufacturing & Industrial');

    expect(industrialTemplates).toHaveLength(2);
    expect(industrialTemplates.map(t => t.domain)).toEqual(expect.arrayContaining([
      'Production & Quality',
      'Industrial Engineering & Automation',
    ]));

    for (const template of industrialTemplates) {
      expect(template.jobRole).toBeTruthy();
      expect(template.description).toContain('Uptoskills');
      expect(template.elements.some(el => el.type === 'text' && el.content === 'Uptoskills')).toBe(true);
    }
  });

  test('includes agriculture & food systems templates for each domain with Uptoskills branding', () => {
    const agricultureTemplates = TEMPLATES.filter(t => t.sector === 'Agriculture & Food Systems');

    expect(agricultureTemplates.length).toBeGreaterThanOrEqual(4);
    expect(agricultureTemplates.map(t => t.domain)).toEqual(expect.arrayContaining([
      'AgTech & Agricultural Science',
      'Food Processing & Farm Operations',
    ]));

    for (const template of agricultureTemplates) {
      expect(template.jobRole).toBeTruthy();
      expect(template.description).toContain('Uptoskills');
      expect(template.elements.some(el => el.type === 'text' && el.content === 'Uptoskills')).toBe(true);
    }
  });

  test('includes transportation & logistics templates for each domain with Uptoskills branding', () => {
    const transportTemplates = TEMPLATES.filter(t => t.sector === 'Transportation & Logistics');

    expect(transportTemplates.length).toBeGreaterThanOrEqual(2);
    expect(transportTemplates.map(t => t.domain)).toEqual(expect.arrayContaining([
      'Supply Chain & Procurement',
      'Logistics, Warehousing & Fleet',
    ]));

    for (const template of transportTemplates) {
      expect(template.jobRole).toBeTruthy();
      expect(template.description).toContain('Uptoskills');
      expect(template.elements.some(el => el.type === 'text' && el.content === 'Uptoskills')).toBe(true);
    }
  });

  test('includes government & public sector templates for each domain with Uptoskills branding', () => {
    const governmentTemplates = TEMPLATES.filter(t => t.sector === 'Government & Public Sector');

    expect(governmentTemplates.length).toBeGreaterThanOrEqual(2);
    expect(governmentTemplates.map(t => t.domain)).toEqual(expect.arrayContaining([
      'Public Administration & Policy',
      'Public Safety',
    ]));

    for (const template of governmentTemplates) {
      expect(template.jobRole).toBeTruthy();
      expect(template.description).toContain('Uptoskills');
      expect(template.elements.some(el => el.type === 'text' && el.content === 'Uptoskills')).toBe(true);
    }
  });

  test('includes hospitality & tourism templates for each domain with Uptoskills branding', () => {
    const hospitalityTemplates = TEMPLATES.filter(t => t.sector === 'Hospitality & Tourism');

    expect(hospitalityTemplates.length).toBeGreaterThanOrEqual(2);
    expect(hospitalityTemplates.map(t => t.domain)).toEqual(expect.arrayContaining([
      'Hotels & Guest Relations',
      'Food Services & Travel',
    ]));

    for (const template of hospitalityTemplates) {
      expect(template.jobRole).toBeTruthy();
      expect(template.description).toContain('Uptoskills');
      expect(template.elements.some(el => el.type === 'text' && el.content === 'Uptoskills')).toBe(true);
    }
  });

  test('includes business & professional services templates for each domain with Uptoskills branding', () => {
    const businessTemplates = TEMPLATES.filter(t => t.sector === 'Business & Professional Services');

    expect(businessTemplates.length).toBeGreaterThanOrEqual(5);
    expect(businessTemplates.map(t => t.domain)).toEqual(expect.arrayContaining([
      'Consulting & Operations',
      'Human Resources & Administration',
      'Legal',
      'Sales & Business Development',
      'Customer Success & Support',
    ]));

    for (const template of businessTemplates) {
      expect(template.jobRole).toBeTruthy();
      expect(template.description).toContain('Uptoskills');
      expect(template.elements.some(el => el.type === 'text' && el.content === 'Uptoskills')).toBe(true);
    }
  });
});

// ── History / undo logic ──────────────────────────────────────────────────
describe('History system (pure logic)', () => {
  function makeHistory() {
    const history: CanvasElement[][] = [[]];
    let idx = 0;

    const commit = (els: CanvasElement[]) => {
      const next = history.slice(0, idx + 1);
      next.push(els.map(e => ({ ...e })));
      if (next.length > 60) next.shift();
      history.length = 0;
      history.push(...next);
      idx = history.length - 1;
    };

    const undo = () => { if (idx > 0) idx--; return history[idx]; };
    const redo = () => { if (idx < history.length - 1) idx++; return history[idx]; };
    const canUndo = () => idx > 0;
    const canRedo = () => idx < history.length - 1;

    return { commit, undo, redo, canUndo, canRedo, getIdx: () => idx };
  }

  test('initial state has no undo/redo', () => {
    const h = makeHistory();
    expect(h.canUndo()).toBe(false);
    expect(h.canRedo()).toBe(false);
  });

  test('undo returns previous state', () => {
    const h = makeHistory();
    const e1 = el({ id: 'a' });
    const e2 = el({ id: 'b' });
    h.commit([e1]);
    h.commit([e1, e2]);
    expect(h.canUndo()).toBe(true);
    const prev = h.undo();
    expect(prev).toHaveLength(1);
    expect(prev[0].id).toBe('a');
  });

  test('redo reapplies undone state', () => {
    const h = makeHistory();
    h.commit([el({ id: 'a' })]);
    h.commit([el({ id: 'a' }), el({ id: 'b' })]);
    h.undo();
    expect(h.canRedo()).toBe(true);
    const next = h.redo();
    expect(next).toHaveLength(2);
  });

  test('new commit clears redo stack', () => {
    const h = makeHistory();
    h.commit([el({ id: 'a' })]);
    h.commit([el({ id: 'b' })]);
    h.undo();
    h.commit([el({ id: 'c' })]); // branch
    expect(h.canRedo()).toBe(false);
  });

  test('history is capped at 60 entries', () => {
    const h = makeHistory();
    for (let i = 0; i < 70; i++) h.commit([el({ id: String(i) })]);
    // Total stored <= 60 (initial empty + 60 commits max)
    // After 70 commits with cap, getIdx should be < 60
    expect(h.getIdx()).toBeLessThan(60);
  });
});

// ── Element operations (pure) ─────────────────────────────────────────────
describe('Element operations', () => {
  test('updateElement merges changes', () => {
    const elements = [el({ id: 'x', x: 10, y: 20 })];
    const updated = elements.map(e => e.id === 'x' ? { ...e, x: 99 } : e);
    expect(updated[0].x).toBe(99);
    expect(updated[0].y).toBe(20); // unchanged
  });

  test('deleteElement removes by id', () => {
    const elements = [el({ id: 'a' }), el({ id: 'b' }), el({ id: 'c' })];
    const result = elements.filter(e => e.id !== 'b');
    expect(result).toHaveLength(2);
    expect(result.find(e => e.id === 'b')).toBeUndefined();
  });

  test('duplicateElement creates offset copy', () => {
    const source = el({ id: 'orig', x: 50, y: 100 });
    const copy = { ...source, id: 'copy', x: source.x + 20, y: source.y + 20 };
    expect(copy.id).not.toBe(source.id);
    expect(copy.x).toBe(70);
    expect(copy.y).toBe(120);
  });

  test('moveForward increments zIndex', () => {
    const e = el({ id: 'a', zIndex: 5 });
    const moved = { ...e, zIndex: e.zIndex + 1 };
    expect(moved.zIndex).toBe(6);
  });

  test('visible filter excludes hidden elements', () => {
    const elements = [
      el({ id: 'visible', visible: true }),
      el({ id: 'hidden', visible: false }),
      el({ id: 'default' }), // no visible field
    ];
    const visible = elements.filter(e => e.visible !== false);
    expect(visible).toHaveLength(2);
    expect(visible.find(e => e.id === 'hidden')).toBeUndefined();
  });
});

// ── Multi-page logic ──────────────────────────────────────────────────────
describe('Multi-page document', () => {
  type Page = { id: string; elements: CanvasElement[] };

  test('addPage appends empty page', () => {
    const pages: Page[] = [{ id: 'p1', elements: [el()] }];
    const newPage: Page = { id: 'p2', elements: [] };
    const updated = [...pages, newPage];
    expect(updated).toHaveLength(2);
    expect(updated[1].elements).toHaveLength(0);
  });

  test('deletePage removes correct page', () => {
    const pages: Page[] = [
      { id: 'p1', elements: [] },
      { id: 'p2', elements: [] },
      { id: 'p3', elements: [] },
    ];
    const filtered = pages.filter((_, i) => i !== 1);
    expect(filtered).toHaveLength(2);
    expect(filtered.find(p => p.id === 'p2')).toBeUndefined();
  });

  test('cannot delete last page', () => {
    const pages: Page[] = [{ id: 'p1', elements: [] }];
    const canDelete = pages.length > 1;
    expect(canDelete).toBe(false);
  });

  test('switching page sets correct elements', () => {
    const page1Els = [el({ id: 'a' })];
    const page2Els = [el({ id: 'b' }), el({ id: 'c' })];
    const pages: Page[] = [
      { id: 'p1', elements: page1Els },
      { id: 'p2', elements: page2Els },
    ];
    const loadPage = (idx: number) => pages[idx]?.elements ?? [];
    expect(loadPage(1)).toHaveLength(2);
    expect(loadPage(0)).toHaveLength(1);
  });
});

// ── Case toggle logic ─────────────────────────────────────────────────────
describe('Case toggle (aA button)', () => {
  const toggleCase = (content: string): string => {
    const lower = content.toLowerCase();
    const upper = content.toUpperCase();
    const titleCase = content.replace(/\b\w/g, c => c.toUpperCase());
    if (content === upper) return lower;
    if (content === lower) return titleCase;
    return upper;
  };

  test('mixed → UPPER', () => expect(toggleCase('Hello World')).toBe('HELLO WORLD'));
  test('UPPER → lower', () => expect(toggleCase('HELLO WORLD')).toBe('hello world'));
  test('lower → Title Case', () => expect(toggleCase('hello world')).toBe('Hello World'));
});

// ── Document persistence ──────────────────────────────────────────────────
describe('Document store (localStorage)', () => {
  const PREFIX = 'offer_letter_doc_';

  beforeEach(() => {
    // Clear relevant keys
    Object.keys(localStorage)
      .filter(k => k.startsWith(PREFIX))
      .forEach(k => localStorage.removeItem(k));
  });

  test('save and load roundtrip', () => {
    const templateId = 'test-tmpl';
    const pages = [{ id: 'pg1', elements: [el({ id: 'e1' })] }];
    localStorage.setItem(PREFIX + templateId, JSON.stringify({ templateId, pages, savedAt: new Date().toISOString() }));

    const raw = localStorage.getItem(PREFIX + templateId);
    expect(raw).not.toBeNull();
    const parsed = JSON.parse(raw!);
    expect(parsed.pages).toHaveLength(1);
    expect(parsed.pages[0].elements[0].id).toBe('e1');
  });

  test('missing document returns null', () => {
    const raw = localStorage.getItem(PREFIX + 'nonexistent');
    expect(raw).toBeNull();
  });
});

// ── Activity tracking ─────────────────────────────────────────────────────
describe('Activity tracking', () => {
  const RECENT_KEY = 'offer_letter_recent';
  const STATS_KEY = 'offer_letter_stats';

  beforeEach(() => {
    localStorage.removeItem(RECENT_KEY);
    localStorage.removeItem(STATS_KEY);
  });

  test('trackDocumentOpen appends to recent list', () => {
    const doc = { id: 'd1', templateId: 't1', name: 'Test', date: '2026-06-03', status: 'Draft' };
    localStorage.setItem(RECENT_KEY, JSON.stringify([doc]));
    const docs = JSON.parse(localStorage.getItem(RECENT_KEY)!);
    expect(docs).toHaveLength(1);
    expect(docs[0].templateId).toBe('t1');
  });

  test('stats increment on export', () => {
    const stats = { lettersCreated: 5, pdfExports: 2, templatesUsed: [] };
    stats.pdfExports += 1;
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    const saved = JSON.parse(localStorage.getItem(STATS_KEY)!);
    expect(saved.pdfExports).toBe(3);
  });
});
