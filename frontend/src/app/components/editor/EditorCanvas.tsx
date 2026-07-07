import React, { useRef, useCallback, useState, useEffect } from 'react';
import { Trash2, Copy, Edit3 } from 'lucide-react';
import { CanvasElement, ResizeHandle, SnapGuide } from '../../types/editor';
import { SnapGuides } from './SnapGuides';

const HANDLE_SIZE = 7;
const SNAP_THRESHOLD = 6;

interface Props {
  elements: CanvasElement[];
  selectedId: string | null;
  editingId: string | null;
  zoom: number;
  canvasW?: number;
  canvasH?: number;
  multiSelectedIds?: string[];
  onSelectElement: (id: string | null) => void;
  onMultiSelect?: (id: string) => void;
  onStartEdit: (id: string) => void;
  onStopEdit: () => void;
  onUpdateElement: (id: string, changes: Partial<CanvasElement>) => void;
  onUpdateMany?: (updates: { id: string; changes: Partial<CanvasElement> }[]) => void;
  canvasRef: React.RefObject<HTMLDivElement | null> | { current: null };
  onDeleteSelected?: () => void;
  onDuplicateSelected?: () => void;
}

// ─── Snap calculation ──────────────────────────────────────────────────────
function computeSnap(
  x: number, y: number, w: number, h: number,
  others: CanvasElement[], draggedId: string,
  canvasW: number, canvasH: number,
): { x: number; y: number; guides: SnapGuide[] } {
  const guides: SnapGuide[] = [];
  let snappedX = x, snappedY = y;
  const vCandidates = [0, canvasW / 2, canvasW];
  const hCandidates = [0, canvasH / 2, canvasH];
  others.forEach((el) => {
    if (el.id === draggedId) return;
    vCandidates.push(el.x, el.x + el.width / 2, el.x + el.width);
    hCandidates.push(el.y, el.y + el.height / 2, el.y + el.height);
  });
  const myVEdges = [x, x + w / 2, x + w];
  const myHEdges = [y, y + h / 2, y + h];
  vCandidates.forEach((cand) => {
    myVEdges.forEach((edge, idx) => {
      if (Math.abs(edge - cand) < SNAP_THRESHOLD) {
        snappedX = cand - (idx === 0 ? 0 : idx === 1 ? w / 2 : w);
        guides.push({ type: 'v', pos: cand });
      }
    });
  });
  hCandidates.forEach((cand) => {
    myHEdges.forEach((edge, idx) => {
      if (Math.abs(edge - cand) < SNAP_THRESHOLD) {
        snappedY = cand - (idx === 0 ? 0 : idx === 1 ? h / 2 : h);
        guides.push({ type: 'h', pos: cand });
      }
    });
  });
  return { x: snappedX, y: snappedY, guides };
}

// ─── Editable text component to preserve cursor selection while typing ──────────────────────────────────
function EditableText({
  el,
  textStyle,
  onTextChange,
}: {
  el: CanvasElement;
  textStyle: React.CSSProperties;
  onTextChange: (id: string, content: string) => void;
}) {
  const [draft, setDraft] = useState(el.content ?? '');

  useEffect(() => {
    setDraft(el.content ?? '');
  }, [el.content]);

  return (
    <div style={{ outline: '2px solid #2563EB', outlineOffset: '2px' }}>
      <div
        contentEditable
        suppressContentEditableWarning
        style={{ ...textStyle, outline: 'none', minHeight: '100%', cursor: 'text' }}
        onInput={(e) => setDraft((e.target as HTMLElement).innerText)}
        onBlur={() => onTextChange(el.id, draft)}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {draft}
      </div>
    </div>
  );
}

// ─── Individual canvas element renderer ──────────────────────────────────
function CanvasEl({
  el, isSelected, isEditing, isMultiSelected,
  onMouseDown, onDoubleClick, onTextChange,
}: {
  el: CanvasElement;
  isSelected: boolean;
  isEditing: boolean;
  isMultiSelected: boolean;
  onMouseDown: (e: React.MouseEvent, id: string) => void;
  onDoubleClick: (id: string) => void;
  onTextChange: (id: string, content: string) => void;
}) {
  const [hovered, setHovered] = useState(false);

  const base: React.CSSProperties = {
    position: 'absolute',
    left: el.x,
    top: el.y,
    width: el.width,
    height: el.height,
    zIndex: el.zIndex,
    cursor: el.locked ? 'not-allowed' : isEditing ? 'text' : 'default',
    userSelect: isEditing ? 'text' : 'none',
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isEditing) {
      e.stopPropagation();
      onMouseDown(e, el.id);
    }
  };

  // Hover: faint dashed outline only on interactive (non-locked) elements
  // Selected/editing: handled by SelectionOverlay — no outline on the element itself
  const hoverOutline: React.CSSProperties =
    hovered && !isSelected && !isMultiSelected && !isEditing && !el.locked
      ? { outline: '1px dashed rgba(37,99,235,0.35)', outlineOffset: '1px' }
      : {};

  // Multi-select: amber dashed border
  const multiStyle: React.CSSProperties =
    isMultiSelected && !isSelected
      ? { outline: '2px solid #F59E0B', outlineOffset: '1px' }
      : {};

  const interactiveProps = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onMouseDown: handleMouseDown,
  };

  if (el.type === 'rect') {
    return (
      <div
        style={{
          ...base,
          backgroundColor: el.fill ?? 'transparent',
          borderRadius: el.borderRadius,
          opacity: el.opacity ?? 1,
          border: el.borderWidth ? `${el.borderWidth}px solid ${el.borderColor ?? '#000'}` : undefined,
          ...hoverOutline,
          ...multiStyle,
        }}
        {...interactiveProps}
        onDoubleClick={() => onDoubleClick(el.id)}
      />
    );
  }

  if (el.type === 'line') {
    return (
      <div
        style={{
          ...base,
          backgroundColor: el.stroke ?? '#000',
          height: el.strokeWidth ?? 1,
          ...multiStyle,
        }}
        {...interactiveProps}
      />
    );
  }

  if (el.type === 'text') {
    const textStyle: React.CSSProperties = {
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
      width: '100%',
      height: '100%',
      overflow: 'hidden',
    };

    if (isEditing) {
      return (
        <div style={{ ...base, outline: '2px solid #2563EB', outlineOffset: '2px' }}>
          <EditableText el={el} textStyle={textStyle} onTextChange={onTextChange} />
        </div>
      );
    }

    return (
      <div
        style={{
          ...base,
          ...hoverOutline,
          ...multiStyle,
          cursor: el.locked ? 'not-allowed' : 'default',
        }}
        {...interactiveProps}
        onDoubleClick={() => onDoubleClick(el.id)}
      >
        <div style={textStyle}>{el.content}</div>
      </div>
    );
  }

  if (el.type === 'image') {
    const isCircle = el.imageShape === 'circle';
    const isRounded = el.imageShape === 'rounded';
    const bRad = isCircle ? '50%' : isRounded ? '8px' : el.borderRadius;
    const objFit = isCircle || isRounded ? 'cover' : (el.objectFit ?? 'contain');
    if (el.src) {
      return (
        <img
          src={el.src}
          draggable={false}
          style={{
            ...base,
            objectFit: objFit,
            borderRadius: bRad,
            ...hoverOutline,
            ...multiStyle,
          }}
          {...interactiveProps}
          alt=""
        />
      );
    }
    return (
      <div
        style={{
          ...base,
          backgroundColor: el.fill ?? '#E5E7EB',
          borderRadius: bRad,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          ...hoverOutline,
          ...multiStyle,
        }}
        {...interactiveProps}
        onDoubleClick={() => onDoubleClick(el.id)}
      >
        <div style={{ textAlign: 'center', pointerEvents: 'none' }}>
          <svg viewBox="0 0 24 24" width={el.width * 0.3} height={el.height * 0.3} fill="none">
            <rect x="3" y="3" width="18" height="18" rx="3" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
            <circle cx="8.5" cy="8.5" r="1.5" fill="rgba(255,255,255,0.7)" />
            <path d="M3 15l5-5 4 4 3-3 6 6" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', marginTop: 4, fontFamily: 'Inter' }}>Image</div>
        </div>
      </div>
    );
  }

  return null;
}

// ─── Resize handles ───────────────────────────────────────────────────────
const HANDLES: { pos: ResizeHandle; cursor: string; top?: number | string; left?: number | string; transform: string }[] = [
  { pos: 'nw', cursor: 'nw-resize', top: 0, left: 0,     transform: 'translate(-50%,-50%)' },
  { pos: 'n',  cursor: 'n-resize',  top: 0, left: '50%', transform: 'translate(-50%,-50%)' },
  { pos: 'ne', cursor: 'ne-resize', top: 0, left: '100%',transform: 'translate(-50%,-50%)' },
  { pos: 'w',  cursor: 'w-resize',  top: '50%', left: 0, transform: 'translate(-50%,-50%)' },
  { pos: 'e',  cursor: 'e-resize',  top: '50%', left: '100%', transform: 'translate(-50%,-50%)' },
  { pos: 'sw', cursor: 'sw-resize', top: '100%', left: 0,     transform: 'translate(-50%,-50%)' },
  { pos: 's',  cursor: 's-resize',  top: '100%', left: '50%', transform: 'translate(-50%,-50%)' },
  { pos: 'se', cursor: 'se-resize', top: '100%', left: '100%',transform: 'translate(-50%,-50%)' },
];

function SelectionOverlay({
  el, onResizeStart, onDelete, onDuplicate, onStartEdit,
}: {
  el: CanvasElement;
  onResizeStart: (e: React.MouseEvent, handle: ResizeHandle) => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onStartEdit?: () => void;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: el.x - 1,
        top: el.y - 1,
        width: el.width + 2,
        height: el.height + 2,
        zIndex: 9999,
        pointerEvents: 'none',
        border: '1.5px solid #2563EB',
        borderRadius: 1,
      }}
    >
      {/* Dimension chip — top left, compact */}
      <div
        style={{
          position: 'absolute',
          bottom: '100%',
          left: 0,
          marginBottom: 5,
          backgroundColor: '#2563EB',
          color: '#fff',
          fontSize: 9,
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          padding: '2px 6px',
          borderRadius: 4,
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          userSelect: 'none',
          letterSpacing: '0.02em',
        }}
      >
        {Math.round(el.width)} × {Math.round(el.height)}
      </div>

      {HANDLES.map(({ pos, cursor, top, left, transform }) => (
        <div
          key={pos}
          onMouseDown={(e) => { e.stopPropagation(); onResizeStart(e, pos); }}
          style={{
            position: 'absolute',
            top, left, transform,
            width: HANDLE_SIZE,
            height: HANDLE_SIZE,
            backgroundColor: '#fff',
            border: '1.5px solid #2563EB',
            borderRadius: 2,
            cursor,
            pointerEvents: 'all',
            zIndex: 10000,
            boxShadow: '0 1px 3px rgba(0,0,0,0.18)',
          }}
        />
      ))}

      {/* Floating Action Buttons */}
      {!el.locked && (
        <div
          onMouseDown={(e) => e.stopPropagation()}
          style={{
            position: 'absolute',
            top: el.height + 8,
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#ffffff',
            borderRadius: '6px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)',
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
            padding: '2px',
            pointerEvents: 'all',
            zIndex: 10001,
          }}
        >
          {el.type === 'text' && onStartEdit && (
            <button
              onClick={onStartEdit}
              title="Edit text"
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 text-gray-700 transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={onDuplicate}
            title="Duplicate element"
            className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 text-gray-700 transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onDelete}
            title="Delete element"
            className="w-7 h-7 flex items-center justify-center rounded hover:bg-red-50 text-red-500 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Main EditorCanvas component ─────────────────────────────────────────
export function EditorCanvas({
  elements, selectedId, editingId, zoom,
  canvasW = 794, canvasH = 1123,
  multiSelectedIds = [],
  onSelectElement, onMultiSelect, onStartEdit, onStopEdit,
  onUpdateElement, onUpdateMany, canvasRef,
  onDeleteSelected, onDuplicateSelected,
}: Props) {
  const isDragging = useRef(false);
  const dragStart = useRef({ mouseX: 0, mouseY: 0, elX: 0, elY: 0 });
  const multiInitialPositions = useRef<Record<string, { x: number; y: number }>>({});
  const isResizing = useRef(false);
  const resizeHandle = useRef<ResizeHandle>('se');
  const resizeStart = useRef({ mouseX: 0, mouseY: 0, x: 0, y: 0, w: 0, h: 0 });
  const [snapGuides, setSnapGuides] = useState<SnapGuide[]>([]);

  const sorted = [...elements].sort((a, b) => a.zIndex - b.zIndex);

  const handleCanvasMouseDown = () => {
    if (editingId) { onStopEdit(); return; }
    onSelectElement(null);
    setSnapGuides([]);
  };

  const handleElementMouseDown = useCallback(
    (e: React.MouseEvent, id: string) => {
      e.preventDefault();
      if (editingId === id) return;
      if (editingId) { onStopEdit(); return; }

      if (e.shiftKey && onMultiSelect) { onMultiSelect(id); return; }

      onSelectElement(id);
      const el = elements.find((x) => x.id === id);
      if (!el || el.locked) return;

      isDragging.current = true;
      dragStart.current = { mouseX: e.clientX / zoom, mouseY: e.clientY / zoom, elX: el.x, elY: el.y };

      const isInMulti = multiSelectedIds.includes(id);
      if (isInMulti && multiSelectedIds.length > 1) {
        const initPositions: Record<string, { x: number; y: number }> = {};
        multiSelectedIds.forEach((mid) => {
          const mel = elements.find((e) => e.id === mid);
          if (mel) initPositions[mid] = { x: mel.x, y: mel.y };
        });
        multiInitialPositions.current = initPositions;
      }

      const onMouseMove = (ev: MouseEvent) => {
        if (!isDragging.current) return;
        const dx = ev.clientX / zoom - dragStart.current.mouseX;
        const dy = ev.clientY / zoom - dragStart.current.mouseY;
        const rawX = Math.round(dragStart.current.elX + dx);
        const rawY = Math.round(dragStart.current.elY + dy);

        if (isInMulti && multiSelectedIds.length > 1 && onUpdateMany) {
          const updates = multiSelectedIds
            .filter((mid) => multiInitialPositions.current[mid])
            .map((mid) => ({
              id: mid,
              changes: {
                x: Math.round(multiInitialPositions.current[mid].x + dx),
                y: Math.round(multiInitialPositions.current[mid].y + dy),
              } as Partial<CanvasElement>,
            }));
          onUpdateMany(updates);
          setSnapGuides([]);
        } else {
          const others = elements.filter((x) => x.id !== id);
          const { x: snappedX, y: snappedY, guides } = computeSnap(rawX, rawY, el.width, el.height, others, id, canvasW, canvasH);
          setSnapGuides(guides);
          onUpdateElement(id, { x: snappedX, y: snappedY });
        }
      };

      const onMouseUp = () => {
        isDragging.current = false;
        setSnapGuides([]);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
      };
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    },
    [elements, zoom, editingId, multiSelectedIds, onSelectElement, onStopEdit, onUpdateElement, onUpdateMany, onMultiSelect, canvasW, canvasH]
  );

  const handleResizeStart = useCallback(
    (e: React.MouseEvent, handle: ResizeHandle) => {
      e.preventDefault(); e.stopPropagation();
      if (!selectedId) return;
      const el = elements.find((x) => x.id === selectedId);
      if (!el) return;
      isResizing.current = true;
      resizeHandle.current = handle;
      resizeStart.current = { mouseX: e.clientX / zoom, mouseY: e.clientY / zoom, x: el.x, y: el.y, w: el.width, h: el.height };

      const onMouseMove = (ev: MouseEvent) => {
        if (!isResizing.current || !selectedId) return;
        const dx = ev.clientX / zoom - resizeStart.current.mouseX;
        const dy = ev.clientY / zoom - resizeStart.current.mouseY;
        const h = resizeHandle.current;
        let { x, y, w, h: ht } = resizeStart.current;
        const minSize = 10;
        if (h.includes('e')) w = Math.max(minSize, w + dx);
        if (h.includes('s')) ht = Math.max(minSize, ht + dy);
        if (h.includes('w')) { x = x + dx; w = Math.max(minSize, w - dx); }
        if (h.includes('n')) { y = y + dy; ht = Math.max(minSize, ht - dy); }
        onUpdateElement(selectedId, { x: Math.round(x), y: Math.round(y), width: Math.round(w), height: Math.round(ht) });
      };

      const onMouseUp = () => {
        isResizing.current = false;
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
      };
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    },
    [selectedId, elements, zoom, onUpdateElement]
  );

  const selectedEl = elements.find((e) => e.id === selectedId);

  return (
    <div
      ref={canvasRef}
      style={{ width: canvasW, height: canvasH, position: 'relative', backgroundColor: '#FFFFFF', overflow: 'hidden', cursor: 'default' }}
      onMouseDown={handleCanvasMouseDown}
    >
      {/* Printable canvas content */}
      <div id="offer-canvas" style={{ width: canvasW, height: canvasH, position: 'relative', overflow: 'hidden' }}>
        {sorted.map((el) => (
          <CanvasEl
            key={el.id}
            el={el}
            isSelected={selectedId === el.id}
            isEditing={editingId === el.id}
            isMultiSelected={multiSelectedIds.includes(el.id) && selectedId !== el.id}
            onMouseDown={handleElementMouseDown}
            onDoubleClick={onStartEdit}
            onTextChange={(id, content) => onUpdateElement(id, { content })}
          />
        ))}
      </div>

      <SnapGuides guides={snapGuides} canvasW={canvasW} canvasH={canvasH} />

      {/* Selection overlay — only when an element is selected and not being edited */}
      {selectedEl && !editingId && (
        <SelectionOverlay
          el={selectedEl}
          onResizeStart={handleResizeStart}
          onDelete={onDeleteSelected ?? (() => {})}
          onDuplicate={onDuplicateSelected ?? (() => {})}
          onStartEdit={selectedId ? () => onStartEdit(selectedId) : undefined}
        />
      )}

      {/* Multi-select bounding box */}
      {multiSelectedIds.length > 1 && (() => {
        const els = elements.filter((e) => multiSelectedIds.includes(e.id));
        if (els.length === 0) return null;
        const minX = Math.min(...els.map((e) => e.x));
        const minY = Math.min(...els.map((e) => e.y));
        const maxX = Math.max(...els.map((e) => e.x + e.width));
        const maxY = Math.max(...els.map((e) => e.y + e.height));
        return (
          <div
            style={{
              position: 'absolute',
              left: minX - 4, top: minY - 4,
              width: maxX - minX + 8, height: maxY - minY + 8,
              border: '1.5px dashed #F59E0B',
              borderRadius: 3,
              zIndex: 9998,
              pointerEvents: 'none',
            }}
          />
        );
      })()}
    </div>
  );
}
