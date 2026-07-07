import type { CanvasElement } from '../../types/editor';

interface Props {
  selectedIds: string[];
  elements: CanvasElement[];
  canvasW: number;
  canvasH: number;
  onUpdateMany: (updates: { id: string; changes: Partial<CanvasElement> }[]) => void;
}

// ─── Alignment computations ────────────────────────────────────────────────
function getBounds(els: CanvasElement[]) {
  const minX = Math.min(...els.map((e) => e.x));
  const minY = Math.min(...els.map((e) => e.y));
  const maxX = Math.max(...els.map((e) => e.x + e.width));
  const maxY = Math.max(...els.map((e) => e.y + e.height));
  return { minX, minY, maxX, maxY, w: maxX - minX, h: maxY - minY };
}

// ─── Tiny icon SVG buttons ────────────────────────────────────────────────
function AlignBtn({ title, onClick, children }: { title: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="w-7 h-7 rounded flex items-center justify-center text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors flex-shrink-0"
    >
      {children}
    </button>
  );
}

// Inline SVG icons for alignment
const icons = {
  alignLeft: (
    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
      <rect x="2" y="3" width="1" height="10" fill="currentColor" />
      <rect x="4" y="5" width="7" height="3" rx="0.5" fill="currentColor" />
      <rect x="4" y="9" width="10" height="3" rx="0.5" fill="currentColor" />
    </svg>
  ),
  alignCenter: (
    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
      <rect x="7.5" y="2" width="1" height="12" fill="currentColor" />
      <rect x="3" y="5" width="10" height="3" rx="0.5" fill="currentColor" />
      <rect x="5" y="9" width="6" height="3" rx="0.5" fill="currentColor" />
    </svg>
  ),
  alignRight: (
    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
      <rect x="13" y="3" width="1" height="10" fill="currentColor" />
      <rect x="5" y="5" width="7" height="3" rx="0.5" fill="currentColor" />
      <rect x="2" y="9" width="10" height="3" rx="0.5" fill="currentColor" />
    </svg>
  ),
  alignTop: (
    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
      <rect x="3" y="2" width="10" height="1" fill="currentColor" />
      <rect x="5" y="4" width="3" height="7" rx="0.5" fill="currentColor" />
      <rect x="9" y="4" width="3" height="10" rx="0.5" fill="currentColor" />
    </svg>
  ),
  alignMiddle: (
    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
      <rect x="3" y="7.5" width="10" height="1" fill="currentColor" />
      <rect x="5" y="3" width="3" height="10" rx="0.5" fill="currentColor" />
      <rect x="9" y="5" width="3" height="6" rx="0.5" fill="currentColor" />
    </svg>
  ),
  alignBottom: (
    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
      <rect x="3" y="13" width="10" height="1" fill="currentColor" />
      <rect x="5" y="2" width="3" height="10" rx="0.5" fill="currentColor" />
      <rect x="9" y="5" width="3" height="7" rx="0.5" fill="currentColor" />
    </svg>
  ),
  distributeH: (
    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
      <rect x="1" y="3" width="1" height="10" fill="currentColor" />
      <rect x="14" y="3" width="1" height="10" fill="currentColor" />
      <rect x="4" y="5" width="3" height="6" rx="0.5" fill="currentColor" />
      <rect x="9" y="5" width="3" height="6" rx="0.5" fill="currentColor" />
    </svg>
  ),
  distributeV: (
    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
      <rect x="3" y="1" width="10" height="1" fill="currentColor" />
      <rect x="3" y="14" width="10" height="1" fill="currentColor" />
      <rect x="5" y="4" width="6" height="3" rx="0.5" fill="currentColor" />
      <rect x="5" y="9" width="6" height="3" rx="0.5" fill="currentColor" />
    </svg>
  ),
  canvasCenter: (
    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
      <rect x="7.5" y="2" width="1" height="12" fill="currentColor" opacity="0.4" />
      <rect x="2" y="7.5" width="12" height="1" fill="currentColor" opacity="0.4" />
      <rect x="5" y="5" width="6" height="6" rx="1" fill="currentColor" />
    </svg>
  ),
};

// ─── Main AlignmentBar ────────────────────────────────────────────────────
export function AlignmentBar({ selectedIds, elements, canvasW, canvasH, onUpdateMany }: Props) {
  const selected = elements.filter((e) => selectedIds.includes(e.id));
  if (selected.length < 2) return null;

  const bounds = getBounds(selected);

  const align = (axis: 'x' | 'y', mode: 'start' | 'center' | 'end') => {
    const updates = selected.map((el) => {
      let val: number;
      if (axis === 'x') {
        val = mode === 'start' ? bounds.minX
          : mode === 'center' ? bounds.minX + bounds.w / 2 - el.width / 2
          : bounds.maxX - el.width;
      } else {
        val = mode === 'start' ? bounds.minY
          : mode === 'center' ? bounds.minY + bounds.h / 2 - el.height / 2
          : bounds.maxY - el.height;
      }
      return { id: el.id, changes: { [axis]: Math.round(val) } as Partial<CanvasElement> };
    });
    onUpdateMany(updates);
  };

  const distributeH = () => {
    const sorted = [...selected].sort((a, b) => a.x - b.x);
    const total = bounds.w;
    const totalW = sorted.reduce((s, e) => s + e.width, 0);
    const gap = (total - totalW) / (sorted.length - 1);
    let cursor = bounds.minX;
    const updates = sorted.map((el) => {
      const x = Math.round(cursor);
      cursor += el.width + gap;
      return { id: el.id, changes: { x } as Partial<CanvasElement> };
    });
    onUpdateMany(updates);
  };

  const distributeV = () => {
    const sorted = [...selected].sort((a, b) => a.y - b.y);
    const total = bounds.h;
    const totalH = sorted.reduce((s, e) => s + e.height, 0);
    const gap = (total - totalH) / (sorted.length - 1);
    let cursor = bounds.minY;
    const updates = sorted.map((el) => {
      const y = Math.round(cursor);
      cursor += el.height + gap;
      return { id: el.id, changes: { y } as Partial<CanvasElement> };
    });
    onUpdateMany(updates);
  };

  const centerOnCanvas = () => {
    const updates = selected.map((el) => ({
      id: el.id,
      changes: {
        x: Math.round(canvasW / 2 - el.width / 2),
        y: Math.round(canvasH / 2 - el.height / 2),
      } as Partial<CanvasElement>,
    }));
    onUpdateMany(updates);
  };

  const Divider = () => <div className="w-px h-4 bg-gray-200 mx-0.5 flex-shrink-0" />;

  return (
    <div
      className="flex items-center gap-0.5 px-3 h-9 bg-amber-50 border-b border-amber-200 overflow-x-auto flex-shrink-0"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <span className="text-[10px] font-bold text-amber-700 mr-1 flex-shrink-0">
        {selectedIds.length} selected:
      </span>

      {/* Horizontal alignment */}
      <AlignBtn title="Align left edges" onClick={() => align('x', 'start')}>{icons.alignLeft}</AlignBtn>
      <AlignBtn title="Align horizontal centers" onClick={() => align('x', 'center')}>{icons.alignCenter}</AlignBtn>
      <AlignBtn title="Align right edges" onClick={() => align('x', 'end')}>{icons.alignRight}</AlignBtn>

      <Divider />

      {/* Vertical alignment */}
      <AlignBtn title="Align top edges" onClick={() => align('y', 'start')}>{icons.alignTop}</AlignBtn>
      <AlignBtn title="Align vertical midpoints" onClick={() => align('y', 'center')}>{icons.alignMiddle}</AlignBtn>
      <AlignBtn title="Align bottom edges" onClick={() => align('y', 'end')}>{icons.alignBottom}</AlignBtn>

      <Divider />

      {/* Distribution */}
      <AlignBtn title="Distribute horizontally" onClick={distributeH}>{icons.distributeH}</AlignBtn>
      <AlignBtn title="Distribute vertically" onClick={distributeV}>{icons.distributeV}</AlignBtn>

      <Divider />

      {/* Canvas center */}
      <AlignBtn title="Center on canvas" onClick={centerOnCanvas}>{icons.canvasCenter}</AlignBtn>

      <span className="text-[9px] text-amber-500 ml-1 flex-shrink-0">Shift+click to add/remove</span>
    </div>
  );
}
