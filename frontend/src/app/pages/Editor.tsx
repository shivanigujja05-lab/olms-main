import { useState, useRef, useCallback, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { CanvasElement, Template, PAGE_SIZES, PageSize } from '../types/editor';
import { TEMPLATES } from '../data/templates';
import { EditorCanvas } from '../components/editor/EditorCanvas';
import { LeftSidebar } from '../components/editor/LeftSidebar';
import { TopToolbar } from '../components/editor/TopToolbar';
import { ContextToolbar } from '../components/editor/ContextToolbar';
import { ExportModal } from '../components/editor/ExportModal';
import { ColorThemeModal } from '../components/editor/ColorThemeModal';
import { ShareModal } from '../components/editor/ShareModal';
import { AiPanel } from '../components/editor/AiPanel';
import { createDocument, fetchDocuments, updateDocument } from '../services/api';
import { AlignmentBar } from '../components/editor/AlignmentBar';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { getSmartContent } from '../data/healthcareSectorData'; // for IT we'll have fallback
import {
  Plus, ChevronDown, StickyNote,
  Maximize2, Minus, ZoomIn, ZoomOut, FileText,
  Group, Ungroup, Sparkles
} from 'lucide-react';

function sanitizeOklch(cssText: string): string {
  let result = '';
  let lastIdx = 0;
  let idx = cssText.indexOf('oklch(');
  while (idx !== -1) {
    result += cssText.substring(lastIdx, idx);
    let depth = 1;
    let i = idx + 6;
    while (i < cssText.length && depth > 0) {
      if (cssText[i] === '(') {
        depth++;
      } else if (cssText[i] === ')') {
        depth--;
      }
      i++;
    }
    result += 'transparent';
    lastIdx = i;
    idx = cssText.indexOf('oklch(', lastIdx);
  }
  result += cssText.substring(lastIdx);
  return result;
}

const cleanOklchStyles = () => {
  const restoredElements: { element: any; originalDisabled: boolean }[] = [];
  const tempElements: HTMLStyleElement[] = [];

  try {
    const styleSheets = Array.from(document.styleSheets);
    for (const sheet of styleSheets) {
      const ownerNode = sheet.ownerNode as any;
      if (!ownerNode || typeof ownerNode.disabled === 'undefined') continue;

      let cssText = '';
      const isStyleTag = ownerNode.tagName === 'STYLE';
      
      if (isStyleTag) {
        cssText = ownerNode.textContent ?? '';
      } else {
        try {
          if (sheet.cssRules) {
            cssText = Array.from(sheet.cssRules).map(rule => rule.cssText).join('\n');
          }
        } catch (e) {
          continue;
        }
      }

      if (cssText.includes('oklch')) {
        restoredElements.push({
          element: ownerNode,
          originalDisabled: ownerNode.disabled,
        });

        ownerNode.disabled = true;

        const sanitizedText = sanitizeOklch(cssText);
        const tempStyle = document.createElement('style');
        tempStyle.textContent = sanitizedText;
        document.head.appendChild(tempStyle);
        tempElements.push(tempStyle);
      }
    }
  } catch (error) {
    console.error('Error during cleanOklchStyles:', error);
  }

  return () => {
    for (const temp of tempElements) {
      if (temp.parentNode) {
        temp.parentNode.removeChild(temp);
      }
    }
    for (const item of restoredElements) {
      item.element.disabled = item.originalDisabled;
    }
  };
};

function generateId() {
  return Math.random().toString(36).slice(2, 9);
}

// ── Ruler component ────────────────────────────────────────────────────────
function HorizontalRuler({ zoom, scrollLeft, canvasW }: { zoom: number; scrollLeft: number; canvasW: number }) {
  const cmToPx = 37.8 * zoom;
  const totalCm = Math.ceil((canvasW * zoom + 200) / cmToPx) + 4;
  return (
    <div
      className="flex-shrink-0 relative overflow-hidden"
      style={{ height: 20, backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', userSelect: 'none' }}
    >
      <svg width="100%" height="20" style={{ position: 'absolute', left: -scrollLeft, top: 0 }}>
        {Array.from({ length: totalCm + 1 }, (_, i) => {
          const x = i * cmToPx;
          const isMajor = i % 5 === 0;
          const isHalf = i % 5 === 2 || i % 5 === 3;
          return (
            <g key={i}>
              <line
                x1={x} y1={isMajor ? 6 : isHalf ? 10 : 13}
                x2={x} y2={20}
                stroke="#CBD5E1" strokeWidth={isMajor ? 1 : 0.8}
              />
              {isMajor && i > 0 && (
                <text x={x + 2} y={8} fill="#94A3B8" fontSize="7" fontFamily="Inter, sans-serif">
                  {i / 5}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ── Zoom slider ────────────────────────────────────────────────────────────
function ZoomControl({ zoom, onZoomIn, onZoomOut, onZoomReset, onSet }: {
  zoom: number; onZoomIn: () => void; onZoomOut: () => void; onZoomReset: () => void;
  onSet: (z: number) => void;
}) {
  const pct = Math.round(zoom * 100);
  return (
    <div className="flex items-center gap-1.5">
      <button onClick={onZoomOut} className="w-5 h-5 flex items-center justify-center text-gray-500 hover:text-gray-800 transition-colors">
        <Minus className="w-3.5 h-3.5" />
      </button>
      <input
        type="range"
        min={15}
        max={250}
        value={pct}
        onChange={e => onSet(parseInt(e.target.value) / 100)}
        className="w-24 h-1 cursor-pointer"
        style={{ accentColor: '#2563EB' }}
      />
      <button onClick={onZoomIn} className="w-5 h-5 flex items-center justify-center text-gray-500 hover:text-gray-800 transition-colors">
        <ZoomIn className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={onZoomReset}
        className="text-[11px] font-medium text-gray-600 hover:text-gray-900 w-10 text-center transition-colors tabular-nums"
      >
        {pct}%
      </button>
    </div>
  );
}

export default function Editor() {
  const { templateId } = useParams<{ templateId: string }>();
  const navigate = useNavigate();
  const initial = TEMPLATES.find(t => t.id === templateId) ?? TEMPLATES[0];
  const defaultPages = [{ id: generateId(), elements: initial.elements.map((e) => ({ ...e })) }];

  const [currentTemplate, setCurrentTemplate] = useState<Template>(initial);
  const [pageSize, setPageSize] = useState<PageSize>(initial.pageSize ?? 'A4');
  const [customDims, setCustomDims] = useState<{ w: number; h: number } | null>(null);
  const { w: CANVAS_W, h: CANVAS_H } = customDims ?? PAGE_SIZES[pageSize] ?? PAGE_SIZES['A4'];

  const [pages, setPages] = useState<{ id: string; elements: CanvasElement[] }[]>(defaultPages);
  const [currentPageIdx, setCurrentPageIdx] = useState(0);
  // Working elements for the current page (synced with pages[currentPageIdx])
  const [elements, setElementsRaw] = useState<CanvasElement[]>(defaultPages[0].elements);
  const [documentId, setDocumentId] = useState<number | null>(null);
  const [exportCount, setExportCount] = useState(0);
  const [isLoadingDocument, setIsLoadingDocument] = useState(true);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [multiSelectedIds, setMultiSelectedIds] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(0.72);

  // Modals
  const [showExport, setShowExport] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showColorTheme, setShowColorTheme] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [notesText, setNotesText] = useState('');
  const [autoSaved, setAutoSaved] = useState(true);
  const [aiQuery, setAiQuery] = useState('');
  const [showAiPanel, setShowAiPanel] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);
  const uploadRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Keep a ref to currentPageIdx so setElements never needs to be recreated
  const currentPageIdxRef = useRef(currentPageIdx);
  useEffect(() => { currentPageIdxRef.current = currentPageIdx; }, [currentPageIdx]);

  useEffect(() => {
    let cancelled = false;

    async function loadSavedDocument() {
      if (!currentTemplate.id) return;
      setIsLoadingDocument(true);
      try {
        const documents = await fetchDocuments(currentTemplate.id);
        if (cancelled) return;
        if (documents.length > 0) {
          const doc = documents[0];
          const loadedPages = doc.content?.pages ?? defaultPages;
          setDocumentId(doc.id);
          setExportCount(doc.export_count ?? 0);
          setPageSize((doc.page_size as PageSize) ?? initial.pageSize ?? 'A4');
          setPages(loadedPages);
          setElementsRaw(loadedPages[0]?.elements ?? defaultPages[0].elements);
          history.current = [loadedPages[0]?.elements ?? defaultPages[0].elements];
          histIdx.current = 0;
        } else {
          const created = await createDocument({
            templateId: currentTemplate.id,
            name: currentTemplate.name,
            pageSize,
            content: { pages: defaultPages },
            status: 'Draft',
            exportCount: 0,
          });
          if (cancelled) return;
          setDocumentId(created.id);
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (!cancelled) setIsLoadingDocument(false);
      }
    }

    loadSavedDocument();
    return () => {
      cancelled = true;
    };
  }, [currentTemplate.id]);

  // setElements: always syncs to pages[currentPageIdx] via the ref (stable reference)
  const setElements = useCallback((updater: CanvasElement[] | ((prev: CanvasElement[]) => CanvasElement[])) => {
    setElementsRaw(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      setPages(pp => pp.map((p, i) => i === currentPageIdxRef.current ? { ...p, elements: next } : p));
      return next;
    });
  }, []);

  // History — initializes from whatever elements state was initialized to
  const history = useRef<CanvasElement[][]>([initial.elements.map(e => ({ ...e }))]);
  const histIdx = useRef(0);
  const skipHist = useRef(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const commitHist = useCallback((els: CanvasElement[]) => {
    if (skipHist.current) return;
    const next = history.current.slice(0, histIdx.current + 1);
    next.push(els.map(e => ({ ...e })));
    if (next.length > 60) next.shift();
    history.current = next;
    histIdx.current = next.length - 1;
    setAutoSaved(false);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => setAutoSaved(true), 1000);
  }, []);

  const undo = useCallback(() => {
    if (histIdx.current > 0) {
      histIdx.current--;
      skipHist.current = true;
      setElements(history.current[histIdx.current].map(e => ({ ...e })));
      skipHist.current = false;
    }
  }, []);

  const redo = useCallback(() => {
    if (histIdx.current < history.current.length - 1) {
      histIdx.current++;
      skipHist.current = true;
      setElements(history.current[histIdx.current].map(e => ({ ...e })));
      skipHist.current = false;
    }
  }, []);

  const updateElement = useCallback((id: string, changes: Partial<CanvasElement>) => {
    setElements(prev => {
      const next = prev.map(el => el.id === id ? { ...el, ...changes } : el);
      commitHist(next);
      return next;
    });
  }, [commitHist]);

  const updateManyElements = useCallback((updates: { id: string; changes: Partial<CanvasElement> }[]) => {
    setElements(prev => {
      let next = [...prev];
      updates.forEach(({ id, changes }) => {
        next = next.map(el => el.id === id ? { ...el, ...changes } : el);
      });
      commitHist(next);
      return next;
    });
  }, [commitHist]);


  const deleteSelected = useCallback(() => {
    if (!selectedId) return;
    setElements(prev => { const next = prev.filter(el => el.id !== selectedId); commitHist(next); return next; });
    setSelectedId(null);
  }, [selectedId, commitHist]);

  const deleteElement = useCallback((id: string) => {
    setElements(prev => { const next = prev.filter(el => el.id !== id); commitHist(next); return next; });
    if (selectedId === id) setSelectedId(null);
  }, [selectedId, commitHist]);

  const deleteMulti = useCallback(() => {
    setElements(prev => { const next = prev.filter(el => !multiSelectedIds.includes(el.id)); commitHist(next); return next; });
    setMultiSelectedIds([]); setSelectedId(null);
  }, [multiSelectedIds, commitHist]);

  const duplicateSelected = useCallback(() => {
    if (!selectedId) return;
    setElements(prev => {
      const el = prev.find(e => e.id === selectedId);
      if (!el) return prev;
      const newEl: CanvasElement = { ...el, id: generateId(), x: el.x + 20, y: el.y + 20, zIndex: Math.max(...prev.map(e => e.zIndex)) + 1 };
      const next = [...prev, newEl];
      commitHist(next);
      setSelectedId(newEl.id);
      return next;
    });
  }, [selectedId, commitHist]);

  const duplicateElement = useCallback((id: string) => {
    setElements(prev => {
      const el = prev.find(e => e.id === id);
      if (!el) return prev;
      const newEl: CanvasElement = { ...el, id: generateId(), x: el.x + 20, y: el.y + 20, zIndex: Math.max(...prev.map(e => e.zIndex)) + 1 };
      const next = [...prev, newEl];
      commitHist(next);
      return next;
    });
  }, [commitHist]);

  const addElement = useCallback((partial: Partial<CanvasElement>) => {
    const maxZ = elements.length > 0 ? Math.max(...elements.map(e => e.zIndex)) : 0;
    const newEl: CanvasElement = { id: generateId(), type: 'rect', x: 100, y: 300, width: 200, height: 80, zIndex: maxZ + 1, visible: true, ...partial };
    setElements(prev => { const next = [...prev, newEl]; commitHist(next); return next; });
    setSelectedId(newEl.id);
  }, [elements, commitHist]);

  const moveForwardById = useCallback((id: string) => {
    setElements(prev => { const next = prev.map(e => e.id === id ? { ...e, zIndex: e.zIndex + 1 } : e); commitHist(next); return next; });
  }, [commitHist]);

  const moveBackById = useCallback((id: string) => {
    setElements(prev => { const next = prev.map(e => e.id === id ? { ...e, zIndex: Math.max(0, e.zIndex - 1) } : e); commitHist(next); return next; });
  }, [commitHist]);

  const moveForward = useCallback(() => { if (selectedId) moveForwardById(selectedId); }, [selectedId, moveForwardById]);
  const moveBack = useCallback(() => { if (selectedId) moveBackById(selectedId); }, [selectedId, moveBackById]);
  const toggleLock = useCallback(() => { if (!selectedId) return; updateElement(selectedId, { locked: !elements.find(e => e.id === selectedId)?.locked }); }, [selectedId, elements, updateElement]);

  const groupSelected = useCallback(() => {
    if (multiSelectedIds.length < 2) return;
    const gid = generateId();
    setElements(prev => { const next = prev.map(el => multiSelectedIds.includes(el.id) ? { ...el, group: gid } : el); commitHist(next); return next; });
  }, [multiSelectedIds, commitHist]);

  const ungroupSelected = useCallback(() => {
    if (!selectedId) return;
    const el = elements.find(e => e.id === selectedId);
    if (!el?.group) return;
    const gid = el.group;
    setElements(prev => { const next = prev.map(e => e.group === gid ? { ...e, group: undefined } : e); commitHist(next); return next; });
  }, [selectedId, elements, commitHist]);

  const switchTemplate = useCallback((tmpl: Template) => {
    setCurrentTemplate(tmpl);
    setPageSize(tmpl.pageSize ?? 'A4');
    const newEls = tmpl.elements.map(e => ({ ...e }));
    const firstPage = { id: generateId(), elements: newEls };
    setPages([firstPage]);
    setCurrentPageIdx(0);
    setElementsRaw(newEls);
    setSelectedId(null); setEditingId(null); setMultiSelectedIds([]);
    history.current = [newEls]; histIdx.current = 0;
    navigate(`/editor/${tmpl.id}`, { replace: true });
  }, [navigate]);

  const addPage = useCallback(() => {
    const duplicatedElements = elements
      .filter(el => {
        const id = el.id.toLowerCase();
        
        // Exclude document content, candidate, and terms explicitly
        if (
          id === 'date' ||
          id === 'dear' ||
          id === 'dear-label' ||
          id.startsWith('recipient') ||
          id.startsWith('rname') ||
          id.startsWith('rqual') ||
          id.startsWith('raddr') ||
          id === 'main-heading' ||
          id === 'title' ||
          id.includes('heading') ||
          id.startsWith('body') ||
          id.startsWith('close') ||
          id.startsWith('closing') ||
          id.startsWith('regards') ||
          id.startsWith('tbl-') ||
          id.startsWith('val-') ||
          id.startsWith('label-') ||
          id.startsWith('lbl-') ||
          id.startsWith('tv') ||
          id.startsWith('tl') ||
          id.startsWith('th') ||
          id.startsWith('tbar') ||
          id.startsWith('bh') ||
          id.startsWith('bbar') ||
          id.startsWith('btxt') ||
          id.startsWith('add-') ||
          id.startsWith('comp-') ||
          id.includes('badge')
        ) {
          return false;
        }

        // Include backgrounds, logos, company titles, sidebars, headers, footers, signatures
        if (
          id === 'bg' ||
          id.startsWith('hdr') ||
          id.startsWith('header') ||
          id.startsWith('logo') ||
          id.startsWith('company') ||
          id.startsWith('co') ||
          id.startsWith('top-bar') ||
          id.startsWith('sidebar') ||
          id.startsWith('sb-') ||
          id.startsWith('footer') ||
          id.startsWith('fbg') ||
          id.startsWith('fbar') ||
          id.startsWith('ftxt') ||
          id.startsWith('sig') ||
          id.startsWith('accept') ||
          id.startsWith('sl') ||
          id.startsWith('sn') ||
          id.startsWith('st') ||
          id.startsWith('sd')
        ) {
          return true;
        }

        // Fallback to position-based classification:
        // Typically, headers are at the very top (y < 180) and footers/signatures are at the bottom (y >= 740).
        if (el.y < 180 || el.y >= 740) {
          return true;
        }

        return false;
      })
      .map(el => ({
        ...el,
        id: generateId(), // Unique React/DOM key
      }));

    const newPage = { id: generateId(), elements: duplicatedElements };
    const newIdx = pages.length; // index of the page we're about to add
    setPages(prev => [...prev, newPage]);
    setCurrentPageIdx(newIdx);
    setElementsRaw(duplicatedElements);
    setSelectedId(null); setEditingId(null); setMultiSelectedIds([]);
    history.current = [duplicatedElements]; histIdx.current = 0;
  }, [pages.length, elements]);

  const goToPage = useCallback((idx: number) => {
    setCurrentPageIdx(idx);
    setElementsRaw(pages[idx]?.elements ?? []);
    setSelectedId(null); setEditingId(null); setMultiSelectedIds([]);
    history.current = [pages[idx]?.elements ?? []]; histIdx.current = 0;
  }, [pages]);

  const deletePage = useCallback((idx: number) => {
    if (pages.length <= 1) return;
    const newPages = pages.filter((_, i) => i !== idx);
    const newIdx = Math.min(idx, newPages.length - 1);
    setPages(newPages);
    setCurrentPageIdx(newIdx);
    setElementsRaw(newPages[newIdx]?.elements ?? []);
    setSelectedId(null); setEditingId(null); setMultiSelectedIds([]);
    history.current = [newPages[newIdx]?.elements ?? []]; histIdx.current = 0;
  }, [pages]);

  const handleUploadImage = useCallback((src: string) => {
    if (selectedId) {
      const el = elements.find(e => e.id === selectedId);
      if (el?.type === 'image') { updateElement(selectedId, { src, isPlaceholder: false }); return; }
    }
    addElement({ type: 'image', src, isPlaceholder: false, x: 40, y: 300, width: 150, height: 150, objectFit: 'contain' });
  }, [selectedId, elements, updateElement, addElement]);

  const handleApplyTheme = useCallback((newEls: CanvasElement[]) => { setElements(newEls); commitHist(newEls); }, [commitHist]);

  const handleExportPDF = async (fileName: string, quality: string, format: string) => {
    console.log(`Starting export: file="${fileName}", format="${format}", quality="${quality}", pages=${pages.length}`);
    const restoreStyles = cleanOklchStyles();
    try {
      const scale = quality === 'high' ? 2.5 : quality === 'standard' ? 1.5 : 1;
      
      const pageSizeMap: Record<string, [number, number]> = {
        'A4': [210, 297],
        'US Letter': [215.9, 279.4],
        'Legal': [215.9, 355.6],
        'A3': [297, 420],
        'A5': [148, 210],
        'Half Page': [139.7, 215.9],
      };
      const [pw, ph] = pageSizeMap[pageSize] ?? [210, 297];

      let pdf: jsPDF | null = null;
      if (format !== 'png') {
        pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: [pw, ph] });
      }

      for (let idx = 0; idx < pages.length; idx++) {
        const pageId = `export-page-${idx}`;
        const pageEl = document.getElementById(pageId);
        if (!pageEl) {
          throw new Error(`Export element #${pageId} not found in DOM`);
        }

        console.log(`Capturing page ${idx + 1}/${pages.length}...`);
        const canvas = await html2canvas(pageEl, {
          scale,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          width: CANVAS_W,
          height: CANVAS_H,
          logging: false,
        });

        if (format === 'png') {
          const link = document.createElement('a');
          link.download = pages.length > 1 ? `${fileName}-page-${idx + 1}.png` : `${fileName}.png`;
          link.href = canvas.toDataURL('image/png');
          link.click();
          console.log(`Downloaded page ${idx + 1} image`);
        } else {
          const imgData = canvas.toDataURL('image/jpeg', 0.95);
          if (idx > 0 && pdf) {
            pdf.addPage();
          }
          if (pdf) {
            pdf.addImage(imgData, 'JPEG', 0, 0, pw, ph);
          }
          console.log(`Added page ${idx + 1} to PDF`);
        }
      }

      if (pdf) {
        pdf.save(`${fileName}.pdf`);
        console.log('Saved PDF successfully');
      }
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to generate export file. Please check console logs.');
      throw error;
    } finally {
      restoreStyles();
    }

    if (documentId !== null) {
      try {
        await updateDocument(documentId, { exportCount: exportCount + 1 });
        setExportCount((current) => current + 1);
      } catch (error) {
        console.error(error);
      }
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target as HTMLElement)?.contentEditable === 'true';
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.shiftKey && e.key === 'z'))) { e.preventDefault(); redo(); }
      if (!isInput) {
        if ((e.key === 'Delete' || e.key === 'Backspace') && !editingId) {
          e.preventDefault();
          if (multiSelectedIds.length > 1) deleteMulti();
          else if (selectedId) deleteSelected();
        }
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') { e.preventDefault(); duplicateSelected(); }
        if ((e.ctrlKey || e.metaKey) && e.key === 'a') { e.preventDefault(); setMultiSelectedIds(elements.map(el => el.id)); }
        if ((e.ctrlKey || e.metaKey) && e.key === 'g') { e.preventDefault(); groupSelected(); }
        if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key) && selectedId) {
          e.preventDefault();
          const step = e.shiftKey ? 10 : 1;
          const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
          const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
          const el = elements.find(el => el.id === selectedId);
          if (el) updateElement(selectedId, { x: el.x + dx, y: el.y + dy });
        }
      }
      if (e.key === 'Escape') { setEditingId(null); setSelectedId(null); setMultiSelectedIds([]); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selectedId, editingId, multiSelectedIds, elements, undo, redo, deleteMulti, deleteSelected, duplicateSelected, groupSelected, updateElement]);

  const addSmartContentToCanvas = (content: any) => {
    const yOffset = 200;
    const sections = [
      { key: 'responsibilities', label: 'Responsibilities', items: content.responsibilities },
      { key: 'requiredSkills', label: 'Required Skills', items: content.requiredSkills },
      { key: 'qualifications', label: 'Qualifications', items: content.qualifications },
      { key: 'benefits', label: 'Benefits', items: content.benefits },
      { key: 'complianceClauses', label: 'Compliance', items: content.complianceClauses },
    ];

    let y = yOffset;
    sections.forEach((section) => {
      if (section.items && section.items.length) {
        // Title
        addElement({
          type: 'text',
          content: section.label + ':',
          fontSize: 14,
          fontWeight: 'bold',
          x: 50,
          y,
          width: 400,
          height: 20,
          color: '#1F2937',
        });
        y += 24;
        // Bullet items
        section.items.forEach((item: string) => {
          addElement({
            type: 'text',
            content: `• ${item}`,
            fontSize: 11,
            x: 60,
            y,
            width: 600,
            height: 16,
            color: '#374151',
          });
          y += 18;
        });
        y += 12;
      }
    });
  };
  const autosaveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => {
    if (!documentId) return;
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    autosaveTimer.current = setTimeout(async () => {
      try {
        await updateDocument(documentId, {
          content: { pages },
          pageSize,
        });
      } catch (error) {
        console.error(error);
      }
    }, 2000);
    return () => { if (autosaveTimer.current) clearTimeout(autosaveTimer.current); };
  }, [pages, currentTemplate.id, documentId, pageSize]);

  // Auto zoom fit
  useEffect(() => {
    const fit = () => setZoom(Math.min((window.innerHeight - 160) / CANVAS_H, 0.80));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [CANVAS_H]);

  const selectedElement = elements.find(e => e.id === selectedId) ?? null;
  const canGroup = multiSelectedIds.length >= 2;
  const canUngroup = !!selectedElement?.group;
  const candidateName = elements.find(
    e => e.type === 'text' && (e.id.includes('recipient') || e.id === 'recipient-name')
  )?.content ?? currentTemplate.name;
  const visibleElements = elements.filter(e => e.visible !== false);

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ fontFamily: 'Inter, sans-serif', backgroundColor: '#E8ECEF' }}
    >
      {/* ─── Top Toolbar (teal Canva-style) ─── */}
      <TopToolbar
        templateName={currentTemplate.name}
        canUndo={histIdx.current > 0}
        canRedo={histIdx.current < history.current.length - 1}
        zoom={zoom}
        autoSaved={autoSaved}
        pageSize={pageSize}
        onUndo={undo}
        onRedo={redo}
        onZoomIn={() => setZoom(z => Math.min(z + 0.1, 2.5))}
        onZoomOut={() => setZoom(z => Math.max(z - 0.1, 0.15))}
        onZoomReset={() => setZoom(0.72)}
        onExport={() => setShowExport(true)}
        onPreview={() => setShowPreview(true)}
        onColorTheme={() => setShowColorTheme(true)}
        onShare={() => setShowShare(true)}
        onPageSizeChange={size => { setPageSize(size); setCustomDims(null); }}
        onCustomSize={(w, h) => setCustomDims({ w, h })}
        onNewDocument={() => navigate('/templates')}
        onDuplicateDocument={() => {
          const title = `${currentTemplate.name} (Copy)`;
          setCurrentTemplate(prev => ({ ...prev, name: title }));
        }}
        onAiSearch={query => {
          alert("AI-powered document improvements are coming soon.");
          setAiQuery(query);
          setShowAiPanel(true);
        }}
        onTitleChange={title => setCurrentTemplate(prev => ({ ...prev, name: title }))}
      />

      {/* ─── Context toolbar (text/element format bar) ─── */}
      {selectedElement && !editingId && multiSelectedIds.length <= 1 && (
        <ContextToolbar
          element={selectedElement}
          onUpdate={changes => selectedId && updateElement(selectedId, changes)}
          onDelete={deleteSelected}
          onDuplicate={duplicateSelected}
          onMoveForward={moveForward}
          onMoveBack={moveBack}
          onToggleLock={toggleLock}
          onUploadImage={() => uploadRef.current?.click()}
          onGroup={canGroup ? groupSelected : undefined}
          onUngroup={canUngroup ? ungroupSelected : undefined}
          canvasW={CANVAS_W}
          canvasH={CANVAS_H}
        />
      )}

      {/* ─── Alignment bar (multi-select) ─── */}
      {multiSelectedIds.length >= 2 && (
        <AlignmentBar
          selectedIds={multiSelectedIds}
          elements={elements}
          canvasW={CANVAS_W}
          canvasH={CANVAS_H}
          onUpdateMany={updateManyElements}
        />
      )}

      {/* ─── Main editor body ─── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Left sidebar */}
        <LeftSidebar
          currentTemplateId={currentTemplate.id}
          onSwitchTemplate={switchTemplate}
          onAddElement={addElement}
          onUploadImage={handleUploadImage}
          elements={elements}
          selectedId={selectedId}
          multiSelectedIds={multiSelectedIds}
          onUpdateElement={updateElement}
          onSelectElement={id => { setSelectedId(id); setEditingId(null); }}
          onDeleteElement={deleteElement}
          onDuplicateElement={duplicateElement}
          onMoveForward={moveForwardById}
          onMoveBack={moveBackById}
        />

        {/* ─── Canvas area ─── */}
        <div
          className="flex-1 flex flex-col overflow-hidden"
          style={{ backgroundColor: '#E8ECEF' }}
        >
          {/* Ruler */}
          <HorizontalRuler zoom={zoom} scrollLeft={scrollLeft} canvasW={CANVAS_W} />

          {/* Scrollable canvas workspace */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-auto"
            style={{ backgroundColor: '#E8ECEF' }}
            onScroll={e => setScrollLeft((e.target as HTMLDivElement).scrollLeft)}
            onClick={e => {
              if ((e.target as HTMLElement) === e.currentTarget) {
                setSelectedId(null); setEditingId(null); setMultiSelectedIds([]);
              }
            }}
          >
            <div
              className="flex flex-col items-center"
              style={{ padding: '32px 60px 80px', minWidth: CANVAS_W * zoom + 120 }}
            >
              {/* All pages rendered in document order */}
              <div
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: 'top center',
                  width: CANVAS_W,
                  flexShrink: 0,
                  // Collapse the whitespace that transform:scale leaves behind
                  marginBottom: (1 - zoom) * -(CANVAS_H * pages.length + 48 * (pages.length - 1)),
                  marginRight: (1 - zoom) * -CANVAS_W,
                }}
              >
                {pages.map((pg, idx) => {
                  const isCurrent = idx === currentPageIdx;
                  return (
                    <div key={pg.id} style={{ flexShrink: 0, marginTop: idx === 0 ? 0 : 40 }}>
                      {isCurrent ? (
                        /* ── Active page: full interactive EditorCanvas ── */
                        <div
                          style={{
                            boxShadow: '0 4px 32px rgba(0,0,0,0.18), 0 1px 4px rgba(0,0,0,0.08)',
                            borderRadius: 2,
                            overflow: 'hidden',
                            outline: '2px solid #2563EB',
                            outlineOffset: 2,
                          }}
                        >
                          <EditorCanvas
                            elements={visibleElements}
                            selectedId={selectedId}
                            editingId={editingId}
                            zoom={zoom}
                            canvasW={CANVAS_W}
                            canvasH={CANVAS_H}
                            multiSelectedIds={multiSelectedIds}
                            onSelectElement={id => { setSelectedId(id); if (!id) setMultiSelectedIds([]); }}
                            onMultiSelect={id => setMultiSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])}
                            onStartEdit={setEditingId}
                            onStopEdit={() => setEditingId(null)}
                            onUpdateElement={updateElement}
                            onUpdateMany={updateManyElements}
                            canvasRef={canvasRef}
                            onDeleteSelected={deleteSelected}
                            onDuplicateSelected={duplicateSelected}
                          />
                        </div>
                      ) : (
                        /* ── Inactive page: static thumbnail, click to switch ── */
                        <button
                          onClick={() => goToPage(idx)}
                          style={{ display: 'block', padding: 0, border: 'none', background: 'transparent', cursor: 'pointer', width: CANVAS_W }}
                          title={`Go to page ${idx + 1}`}
                        >
                          <div
                            style={{
                              width: CANVAS_W,
                              height: CANVAS_H,
                              backgroundColor: '#fff',
                              boxShadow: '0 2px 16px rgba(0,0,0,0.12)',
                              borderRadius: 2,
                              overflow: 'hidden',
                              opacity: 0.8,
                              position: 'relative',
                            }}
                          >
                            {pg.elements.filter(e => e.visible !== false).map(el => (
                              <div
                                key={el.id}
                                style={{
                                  position: 'absolute',
                                  left: el.x, top: el.y,
                                  width: el.width, height: el.height,
                                  backgroundColor: el.type === 'rect' ? (el.fill ?? 'transparent')
                                    : el.type === 'text' ? (el.backgroundColor ?? 'transparent')
                                    : 'transparent',
                                  borderRadius: el.borderRadius,
                                  color: el.color ?? '#000',
                                  fontSize: el.fontSize,
                                  fontFamily: el.fontFamily ?? 'Inter',
                                  fontWeight: el.fontWeight ?? '400',
                                  overflow: 'hidden',
                                  zIndex: el.zIndex,
                                }}
                              >
                                {el.type === 'text' && el.content}
                                {el.type === 'image' && el.src && (
                                  <img src={el.src} style={{ width: '100%', height: '100%', objectFit: el.objectFit ?? 'contain' }} alt="" />
                                )}
                              </div>
                            ))}
                          </div>
                        </button>
                      )}

                      {/* Per-page label + delete */}
                      <div className="flex items-center justify-between mt-2" style={{ height: 20 }}>
                        <span className="text-[10px] text-gray-400 font-medium">
                          Page {idx + 1}{isCurrent && pages.length > 1 ? ` of ${pages.length}` : ''}
                        </span>
                        {pages.length > 1 && (
                          <button
                            onClick={() => deletePage(idx)}
                            className="text-[9px] text-red-400 hover:text-red-600 px-1.5 py-0.5 rounded hover:bg-red-50 transition-colors"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Add page button always at the bottom */}
                <div className="flex items-center justify-center mt-8 mb-4">
                  <button
                    onClick={addPage}
                    className="flex items-center gap-2 px-8 py-2.5 bg-white rounded-full border border-gray-200 text-[12px] font-medium text-gray-600 hover:bg-gray-50 hover:shadow transition-all shadow-sm group"
                  >
                    <Plus className="w-3.5 h-3.5 group-hover:text-blue-500 transition-colors" />
                    <span>Add page</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Bottom Status Bar (Canva-style) ─── */}
      <div
        className="flex items-center h-9 bg-white border-t border-gray-200 px-4 gap-3 flex-shrink-0"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {/* Left: Notes */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => setShowNotes(!showNotes)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <StickyNote className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Notes</span>
          </button>
        </div>

        {/* Center: canvas info */}
        <div className="flex-1 flex items-center justify-center gap-2 text-[11px] text-gray-400 min-w-0">
          {selectedElement ? (
            <>
              <span className="font-medium text-blue-600 capitalize">{selectedElement.type}</span>
              <span>·</span>
              <span className="font-mono">{Math.round(selectedElement.width)} × {Math.round(selectedElement.height)}px</span>
              <span>·</span>
              <span className="font-mono text-gray-400">X:{Math.round(selectedElement.x)} Y:{Math.round(selectedElement.y)}</span>
            </>
          ) : (
            <span>{currentTemplate.name}</span>
          )}
          {multiSelectedIds.length > 1 && (
            <>
              <span>·</span>
              <span className="font-semibold text-amber-600">{multiSelectedIds.length} selected</span>
              {canGroup && (
                <button onClick={groupSelected} className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium px-1.5 py-0.5 rounded hover:bg-blue-50 transition-colors">
                  <Group className="w-3 h-3" /> Group
                </button>
              )}
            </>
          )}
        </div>

        {/* Right: Zoom controls + Pages */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Zoom */}
          <ZoomControl
            zoom={zoom}
            onZoomIn={() => setZoom(z => Math.min(z + 0.1, 2.5))}
            onZoomOut={() => setZoom(z => Math.max(z - 0.1, 0.15))}
            onZoomReset={() => setZoom(0.72)}
            onSet={setZoom}
          />

          <div className="w-px h-4 bg-gray-200" />

          {/* Pages */}
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
            <FileText className="w-3.5 h-3.5" />
            <span>Page</span>
            <button
              onClick={() => goToPage(Math.max(0, currentPageIdx - 1))}
              disabled={currentPageIdx === 0}
              className="w-4 h-4 flex items-center justify-center rounded hover:bg-gray-100 disabled:opacity-30 transition-colors text-gray-500"
            >
              ‹
            </button>
            <span className="font-semibold text-gray-700">{currentPageIdx + 1} / {pages.length}</span>
            <button
              onClick={() => goToPage(Math.min(pages.length - 1, currentPageIdx + 1))}
              disabled={currentPageIdx >= pages.length - 1}
              className="w-4 h-4 flex items-center justify-center rounded hover:bg-gray-100 disabled:opacity-30 transition-colors text-gray-500"
            >
              ›
            </button>
            <button
              onClick={addPage}
              className="w-5 h-5 flex items-center justify-center rounded hover:bg-gray-100 transition-colors text-blue-500 font-bold"
              title="Add page"
            >
              +
            </button>
          </div>

          <div className="w-px h-4 bg-gray-200" />

          {/* View fit */}
          <button
            onClick={() => setZoom(0.72)}
            className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 transition-colors text-gray-500"
            title="Fit to screen"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ─── Modals ─── */}
      {showExport && (
        <ExportModal
          templateName={currentTemplate.name}
          candidateName={candidateName}
          onClose={() => setShowExport(false)}
          onDownload={handleExportPDF}
        />
      )}
      {showColorTheme && (
        <ColorThemeModal
          elements={elements}
          accentColor={currentTemplate.accentColor}
          onApply={handleApplyTheme}
          onClose={() => setShowColorTheme(false)}
        />
      )}
      {showShare && (
        <ShareModal
          templateName={currentTemplate.name}
          onClose={() => setShowShare(false)}
        />
      )}

      {/* Preview modal */}
      {showPreview && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-8"
          style={{ backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
          onClick={() => setShowPreview(false)}
        >
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[13px] font-bold text-gray-800">Preview — {currentTemplate.name}</span>
              </div>
              <button onClick={() => setShowPreview(false)} className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors text-lg">×</button>
            </div>
            <div style={{ maxHeight: '80vh', overflowY: 'auto', padding: 24 }}>
              <div style={{ transform: 'scale(0.52)', transformOrigin: 'top left', width: CANVAS_W, height: CANVAS_H, marginBottom: (0.52 - 1) * CANVAS_H, marginRight: (0.52 - 1) * CANVAS_W }}>
                <EditorCanvas elements={visibleElements} selectedId={null} editingId={null} zoom={0.52} canvasW={CANVAS_W} canvasH={CANVAS_H} onSelectElement={() => {}} onStartEdit={() => {}} onStopEdit={() => {}} onUpdateElement={() => {}} canvasRef={{ current: null }} />
              </div>
            </div>
            <div className="px-5 py-3 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
              <span className="text-[10px] text-gray-500">{CANVAS_W}×{CANVAS_H}px · {pageSize}</span>
              <button onClick={() => { setShowPreview(false); setShowExport(true); }} className="px-4 py-1.5 rounded-lg text-[12px] font-bold text-white" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                Download →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Panel */}
      {showAiPanel && (
        <AiPanel
          query={aiQuery}
          elements={elements}
          templateName={currentTemplate.name}
          onApplySuggestion={(field, value) => {
            const el = elements.find(e => e.id === field);
            if (el) updateElement(field, { content: value });
          }}
          onClose={() => setShowAiPanel(false)}
        />
      )}

      {/* Notes */}
      {showNotes && (
        <div className="fixed bottom-12 left-20 w-72 bg-yellow-50 rounded-2xl shadow-2xl border border-yellow-200 p-4 z-[80]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[12px] font-bold text-yellow-800 flex items-center gap-1.5"><StickyNote className="w-3.5 h-3.5" /> Notes</span>
            <button onClick={() => setShowNotes(false)} className="text-yellow-500 hover:text-yellow-700 w-5 h-5 flex items-center justify-center rounded hover:bg-yellow-200 transition-colors">×</button>
          </div>
          <textarea
            value={notesText}
            onChange={e => setNotesText(e.target.value)}
            className="w-full h-28 text-[11px] text-yellow-900 bg-yellow-100 border border-yellow-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400 p-2.5 placeholder-yellow-400"
            placeholder="Add notes or reminders..."
          />
        </div>
      )}

      {/* Hidden upload input */}
      <input
        ref={uploadRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={e => {
          const file = e.target.files?.[0];
          if (file) handleUploadImage(URL.createObjectURL(file));
          if (uploadRef.current) uploadRef.current.value = '';
        }}
      />

      {/* Hidden export container for offscreen rendering */}
      <div
        id="hidden-export-container"
        style={{
          position: 'fixed',
          left: -9999,
          top: -9999,
          width: CANVAS_W,
          zIndex: -1000,
        }}
      >
        {pages.map((pg, idx) => (
          <div
            key={pg.id}
            id={`export-page-${idx}`}
            style={{
              width: CANVAS_W,
              height: CANVAS_H,
              backgroundColor: '#ffffff',
              position: 'relative',
              overflow: 'hidden',
              marginBottom: 40,
            }}
          >
            {pg.elements.filter(e => e.visible !== false).map(el => {
              const isCircle = el.imageShape === 'circle';
              const isRounded = el.imageShape === 'rounded';
              const bRad = isCircle ? '50%' : isRounded ? '8px' : el.borderRadius;
              const objFit = isCircle || isRounded ? 'cover' : (el.objectFit ?? 'contain');
              
              const baseStyle: React.CSSProperties = {
                position: 'absolute',
                left: el.x,
                top: el.y,
                width: el.width,
                height: el.height,
                zIndex: el.zIndex,
                opacity: el.opacity ?? 1,
              };

              if (el.type === 'rect') {
                return (
                  <div
                    key={el.id}
                    style={{
                      ...baseStyle,
                      backgroundColor: el.fill ?? 'transparent',
                      borderRadius: el.borderRadius,
                      border: el.borderWidth ? `${el.borderWidth}px solid ${el.borderColor ?? '#000'}` : undefined,
                    }}
                  />
                );
              }

              if (el.type === 'line') {
                return (
                  <div
                    key={el.id}
                    style={{
                      ...baseStyle,
                      backgroundColor: el.stroke ?? '#000',
                      height: el.strokeWidth ?? 1,
                    }}
                  />
                );
              }

              if (el.type === 'text') {
                return (
                  <div
                    key={el.id}
                    style={{
                      ...baseStyle,
                      fontFamily: el.fontFamily ?? 'Inter, sans-serif',
                      fontSize: el.fontSize,
                      fontWeight: el.fontWeight ?? '400',
                      fontStyle: el.fontStyle ?? 'normal',
                      textDecoration: el.textDecoration,
                      color: el.color ?? '#000',
                      textAlign: el.textAlign ?? 'left',
                      lineHeight: el.lineHeight ?? 1.4,
                      letterSpacing: el.letterSpacing ? `${el.letterSpacing}px` : undefined,
                      backgroundColor: el.backgroundColor ?? 'transparent',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      overflow: 'hidden',
                    }}
                  >
                    {el.content}
                  </div>
                );
              }

              if (el.type === 'image') {
                if (el.src) {
                  return (
                    <img
                      key={el.id}
                      src={el.src}
                      alt=""
                      style={{
                        ...baseStyle,
                        objectFit: objFit,
                        borderRadius: bRad,
                      }}
                    />
                  );
                }
                return (
                  <div
                    key={el.id}
                    style={{
                      ...baseStyle,
                      backgroundColor: el.fill ?? '#E5E7EB',
                      borderRadius: bRad,
                    }}
                  />
                );
              }

              return null;
            })}
          </div>
        ))}
      </div>
    </div>
    
  );
}