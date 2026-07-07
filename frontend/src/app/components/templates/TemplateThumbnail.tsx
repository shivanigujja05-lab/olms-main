import React from 'react';
import { Template, CanvasElement } from '../../types/editor';

const CANVAS_W = 794;
const CANVAS_H = 1123;

function ThumbnailElement({ el }: { el: CanvasElement }) {
  const base: React.CSSProperties = {
    position: 'absolute',
    left: el.x,
    top: el.y,
    width: el.width,
    height: el.height,
    zIndex: el.zIndex,
  };

  if (el.type === 'rect') {
    return (
      <div
        style={{
          ...base,
          backgroundColor: el.fill,
          borderRadius: el.borderRadius,
          opacity: el.opacity ?? 1,
          border: el.borderWidth ? `${el.borderWidth}px solid ${el.borderColor}` : undefined,
        }}
      />
    );
  }

  if (el.type === 'line') {
    return (
      <div
        style={{
          ...base,
          backgroundColor: el.stroke,
          height: el.strokeWidth ?? 1,
        }}
      />
    );
  }

  if (el.type === 'text') {
    return (
      <div
        style={{
          ...base,
          fontFamily: el.fontFamily ?? 'Inter, sans-serif',
          fontSize: el.fontSize,
          fontWeight: el.fontWeight ?? '400',
          fontStyle: el.fontStyle,
          color: el.color ?? '#000',
          backgroundColor: el.backgroundColor ?? 'transparent',
          textAlign: el.textAlign ?? 'left',
          lineHeight: el.lineHeight ?? 1.4,
          letterSpacing: el.letterSpacing ? `${el.letterSpacing}px` : undefined,
          whiteSpace: 'pre-wrap',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'flex-start',
          pointerEvents: 'none',
          userSelect: 'none',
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
          src={el.src}
          style={{ ...base, objectFit: el.objectFit ?? 'contain', borderRadius: el.borderRadius }}
          alt=""
        />
      );
    }
    // Placeholder
    return (
      <div
        style={{
          ...base,
          backgroundColor: el.fill ?? '#E5E7EB',
          borderRadius: el.borderRadius,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg viewBox="0 0 24 24" width={Math.min(el.width, el.height) * 0.4} height={Math.min(el.width, el.height) * 0.4} fill="none">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
          <circle cx="8.5" cy="8.5" r="1.5" fill="rgba(255,255,255,0.6)" />
          <path d="M3 15l5-5 4 4 3-3 6 6" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return null;
}

interface Props {
  template: Template;
  scale?: number;
}

export function TemplateThumbnail({ template, scale = 0.36 }: Props) {
  const displayW = CANVAS_W * scale;
  const displayH = CANVAS_H * scale;

  const sorted = [...template.elements].sort((a, b) => a.zIndex - b.zIndex);

  return (
    <div
      style={{
        width: displayW,
        height: displayH,
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 6,
      }}
    >
      <div
        style={{
          width: CANVAS_W,
          height: CANVAS_H,
          position: 'absolute',
          top: 0,
          left: 0,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          overflow: 'hidden',
        }}
      >
        {sorted.map((el) => (
          <ThumbnailElement key={el.id} el={el} />
        ))}
      </div>
    </div>
  );
}