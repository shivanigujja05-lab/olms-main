import { useState } from 'react';
import {
  Eye, EyeOff, Lock, Unlock, Square, Type, Image, Minus as LineIcon,
  ChevronUp, ChevronDown, Trash2, Group, Copy,
} from 'lucide-react';
import type { CanvasElement } from '../../types/editor';

interface Props {
  elements: CanvasElement[];
  selectedId: string | null;
  multiSelectedIds: string[];
  onSelectElement: (id: string) => void;
  onUpdateElement: (id: string, changes: Partial<CanvasElement>) => void;
  onDeleteElement: (id: string) => void;
  onDuplicateElement: (id: string) => void;
  onMoveForward: (id: string) => void;
  onMoveBack: (id: string) => void;
}

function getElementIcon(type: CanvasElement['type']) {
  switch (type) {
    case 'text': return <Type className="w-3 h-3" />;
    case 'image': return <Image className="w-3 h-3" />;
    case 'line': return <LineIcon className="w-3 h-3" />;
    default: return <Square className="w-3 h-3" />;
  }
}

function getElementLabel(el: CanvasElement): string {
  if (el.type === 'text' && el.content) {
    const trimmed = el.content.trim();
    return trimmed.length > 28 ? trimmed.slice(0, 28) + '…' : trimmed;
  }
  if (el.type === 'image') return el.src ? 'Image' : 'Image placeholder';
  if (el.type === 'line') return `Line (${el.strokeWidth ?? 1}px)`;
  if (el.type === 'rect') {
    if (el.fill === '#FFFFFF') return 'Background';
    return `Shape${el.borderRadius ? ' (rounded)' : ''}`;
  }
  return el.type;
}

function getElementColor(el: CanvasElement): string {
  if (el.type === 'text') return el.color ?? '#374151';
  if (el.type === 'rect') return el.fill ?? '#E5E7EB';
  if (el.type === 'line') return el.stroke ?? '#9CA3AF';
  return '#9CA3AF';
}

export function LayersPanel({
  elements,
  selectedId,
  multiSelectedIds,
  onSelectElement,
  onUpdateElement,
  onDeleteElement,
  onDuplicateElement,
  onMoveForward,
  onMoveBack,
}: Props) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Sort by zIndex descending (top layers first in the list)
  const sorted = [...elements].sort((a, b) => b.zIndex - a.zIndex);

  return (
    <div className="flex flex-col h-full" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <div className="px-3 py-2.5 border-b border-gray-100 flex-shrink-0 flex items-center justify-between">
        <span className="text-xs font-bold text-gray-800">Layers</span>
        <span className="text-[10px] text-gray-400">{elements.length} elements</span>
      </div>

      {/* Layer legend */}
      <div className="px-3 py-1.5 border-b border-gray-100 flex-shrink-0 flex items-center gap-3 text-[9px] text-gray-400 font-semibold uppercase tracking-wide">
        <span className="flex-1">Element</span>
        <span>Vis</span>
        <span>Lock</span>
      </div>

      {/* Layer list */}
      <div className="flex-1 overflow-y-auto">
        {sorted.map((el, idx) => {
          const isSelected = selectedId === el.id || multiSelectedIds.includes(el.id);
          const isHovered = hoveredId === el.id;
          const isHidden = el.visible === false;
          const colorSwatch = getElementColor(el);

          return (
            <div
              key={el.id}
              className="group border-b border-gray-50 last:border-0"
              onMouseEnter={() => setHoveredId(el.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div
                className="flex items-center gap-2 px-3 py-2 cursor-pointer transition-all"
                style={{
                  backgroundColor: isSelected
                    ? '#EFF6FF'
                    : isHovered
                    ? '#F9FAFB'
                    : 'transparent',
                  opacity: isHidden ? 0.45 : 1,
                }}
                onClick={() => onSelectElement(el.id)}
              >
                {/* Layer index */}
                <span className="text-[9px] text-gray-300 w-4 flex-shrink-0 text-right">
                  {sorted.length - idx}
                </span>

                {/* Color swatch */}
                <div
                  className="w-3 h-3 rounded-sm flex-shrink-0 border border-gray-200"
                  style={{ backgroundColor: colorSwatch }}
                />

                {/* Type icon */}
                <span
                  className="flex-shrink-0"
                  style={{ color: isSelected ? '#2563EB' : '#9CA3AF' }}
                >
                  {getElementIcon(el.type)}
                </span>

                {/* Label */}
                <span
                  className="flex-1 text-[11px] truncate min-w-0"
                  style={{
                    color: isSelected ? '#1D4ED8' : '#374151',
                    fontWeight: isSelected ? '600' : '400',
                  }}
                >
                  {getElementLabel(el)}
                </span>

                {/* Group indicator */}
                {el.group && (
                  <Group className="w-3 h-3 text-amber-400 flex-shrink-0" />
                )}

                {/* Visibility toggle */}
                <button
                  className="flex-shrink-0 p-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-200"
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateElement(el.id, { visible: el.visible === false ? true : false });
                  }}
                  title={isHidden ? 'Show layer' : 'Hide layer'}
                >
                  {isHidden
                    ? <EyeOff className="w-3 h-3 text-gray-400" />
                    : <Eye className="w-3 h-3 text-gray-400" />
                  }
                </button>

                {/* Lock toggle */}
                <button
                  className="flex-shrink-0 p-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-200"
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateElement(el.id, { locked: !el.locked });
                  }}
                  title={el.locked ? 'Unlock' : 'Lock'}
                >
                  {el.locked
                    ? <Lock className="w-3 h-3 text-blue-400" />
                    : <Unlock className="w-3 h-3 text-gray-400" />
                  }
                </button>
              </div>

              {/* Expanded actions row — only on hover/selected */}
              {(isHovered || isSelected) && (
                <div className="flex items-center gap-1 px-3 pb-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onMoveForward(el.id)}
                    className="p-1 rounded hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors"
                    title="Bring forward"
                  >
                    <ChevronUp className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => onMoveBack(el.id)}
                    className="p-1 rounded hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors"
                    title="Send backward"
                  >
                    <ChevronDown className="w-3 h-3" />
                  </button>
                  <div className="w-px h-3 bg-gray-200 mx-0.5" />
                  <button
                    onClick={() => onDuplicateElement(el.id)}
                    className="p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                    title="Duplicate"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => onDeleteElement(el.id)}
                    className="p-1 rounded hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors ml-auto"
                    title="Delete"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer tip */}
      <div className="px-3 py-2 border-t border-gray-100 flex-shrink-0">
        <p className="text-[9px] text-gray-400 text-center">
          Click to select · Use ↑↓ to reorder layers
        </p>
      </div>
    </div>
  );
}
