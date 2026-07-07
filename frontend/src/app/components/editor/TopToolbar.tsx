import { useState, useRef } from 'react';
import { Link } from 'react-router';
import {
  Undo2, Redo2,
  Download, Cloud, Sparkles,
  Eye, Palette as PaletteIcon,
  FilePlus, Copy, Share2, Check, Pencil,
} from 'lucide-react';
import type { PageSize } from '../../types/editor';
import { PAGE_SIZES } from '../../types/editor';

// Brand color tokens — single source of truth for toolbar palette
const BRAND = {
  bg: '#1a5f5f',          // dark teal base
  bgMid: '#1e7070',
  bgLight: '#22888a',
  accent: '#5eead4',      // teal-300 highlight
  text: 'rgba(255,255,255,0.92)',
  textMuted: 'rgba(255,255,255,0.55)',
  hover: 'rgba(255,255,255,0.1)',
  border: 'rgba(255,255,255,0.15)',
};

interface Props {
  templateName: string;
  canUndo: boolean;
  canRedo: boolean;
  zoom?: number;
  autoSaved?: boolean;
  pageSize?: PageSize;
  onUndo: () => void;
  onRedo: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onZoomReset?: () => void;
  onExport: () => void;
  onPreview: () => void;
  onTitleChange?: (title: string) => void;
  onColorTheme?: () => void;
  onShare?: () => void;
  onNewDocument?: () => void;
  onDuplicateDocument?: () => void;
  onPageSizeChange?: (size: PageSize) => void;
  onCustomSize?: (w: number, h: number) => void;
  onAiSearch?: (query: string) => void;
}

// ── Toolbar button ──────────────────────────────────────────────────────
function TBtn({
  children, onClick, title, disabled, active, className = '',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  title?: string;
  disabled?: boolean;
  active?: boolean;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={className}
      style={{
        display: 'flex', alignItems: 'center', gap: 5,
        padding: '4px 8px', borderRadius: 6,
        fontSize: 12, fontWeight: 500, fontFamily: 'Inter, sans-serif',
        color: disabled ? BRAND.textMuted : active ? BRAND.accent : BRAND.text,
        background: active ? 'rgba(94,234,212,0.12)' : 'transparent',
        border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        transition: 'background 0.12s, color 0.12s',
        whiteSpace: 'nowrap',
      }}
      onMouseEnter={e => { if (!disabled) (e.currentTarget as HTMLElement).style.background = BRAND.hover; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = active ? 'rgba(94,234,212,0.12)' : 'transparent'; }}
    >
      {children}
    </button>
  );
}

// ── Vertical divider ────────────────────────────────────────────────────
function VDiv() {
  return <div style={{ width: 1, height: 18, background: BRAND.border, flexShrink: 0 }} />;
}

// ── Dropdown wrapper ────────────────────────────────────────────────────
function Dropdown({
  trigger, children, open, onToggle,
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div style={{ position: 'relative' }}>
      <div onClick={onToggle}>{trigger}</div>
      {open && (
        <>
          <div style={{ position: 'fixed', inset: 0, zIndex: 199 }} onClick={onToggle} />
          <div
            style={{
              position: 'absolute', top: 'calc(100% + 6px)', left: 0,
              background: '#fff', border: '1px solid #E5E7EB',
              borderRadius: 12, boxShadow: '0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)',
              padding: '6px 0', zIndex: 200, minWidth: 200,
              fontFamily: 'Inter, sans-serif',
            }}
          >
            {children}
          </div>
        </>
      )}
    </div>
  );
}

// ── Dropdown item ───────────────────────────────────────────────────────
function DItem({
  icon, label, sub, onClick, active,
}: {
  icon?: React.ReactNode;
  label: string;
  sub?: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 10,
        padding: '8px 14px', background: 'transparent', border: 'none',
        cursor: 'pointer', textAlign: 'left',
      }}
      onMouseEnter={e => (e.currentTarget.style.background = '#F9FAFB')}
      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
    >
      {icon && <span style={{ color: active ? '#2563EB' : '#6B7280', width: 16, display: 'flex', alignItems: 'center', flexShrink: 0 }}>{icon}</span>}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: active ? '#2563EB' : '#111827' }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 1 }}>{sub}</div>}
      </div>
      {active && <Check style={{ width: 14, height: 14, color: '#2563EB', flexShrink: 0 }} />}
    </button>
  );
}

function DDivider() {
  return <div style={{ height: 1, background: '#F3F4F6', margin: '4px 0' }} />;
}

// ─── Main TopToolbar ────────────────────────────────────────────────────
export function TopToolbar({
  templateName, canUndo, canRedo, autoSaved = true,
  pageSize = 'A4',
  onUndo, onRedo, onExport, onTitleChange,
  onColorTheme, onPreview, onShare,
  onNewDocument, onDuplicateDocument,
  onPageSizeChange, onCustomSize, onAiSearch,
}: Props) {
  const [title, setTitle] = useState(templateName);
  const [editingTitle, setEditingTitle] = useState(false);
  const [openMenu, setOpenMenu] = useState<'file' | null>(null);
  const [aiSearch, setAiSearch] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const toggle = (menu: 'file') =>
    setOpenMenu(v => (v === menu ? null : menu));

  const commitTitle = () => {
    setEditingTitle(false);
    if (onTitleChange && title.trim()) onTitleChange(title.trim());
  };

  const handleAiKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && aiSearch.trim()) {
      onAiSearch?.(aiSearch.trim());
      setAiSearch('');
    }
  };

  return (
    <div
      style={{
        display: 'flex', alignItems: 'center',
        height: 52, width: '100%', flexShrink: 0,
        background: `linear-gradient(90deg, ${BRAND.bg} 0%, ${BRAND.bgMid} 50%, ${BRAND.bgLight} 100%)`,
        fontFamily: 'Inter, sans-serif',
        userSelect: 'none',
        boxShadow: '0 1px 0 rgba(0,0,0,0.15)',
        position: 'relative', zIndex: 50,
      }}
    >
      {/* ── LEFT ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 2, paddingLeft: 12, paddingRight: 8, flexShrink: 0 }}>
        {/* Logo */}
        <Link
          to="/templates"
          title="Back to templates"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: 32, height: 32, borderRadius: 8, marginRight: 4,
            textDecoration: 'none', flexShrink: 0,
            transition: 'background 0.12s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = BRAND.hover)}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >
          <div style={{ width: 24, height: 24, borderRadius: 6, background: 'linear-gradient(135deg, #fff 0%, #ccfbf1 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 20 20" style={{ width: 14, height: 14 }} fill="none">
              <rect x="2" y="2" width="7" height="9" rx="1.5" fill="#1a5f5f" />
              <rect x="11" y="2" width="7" height="5" rx="1.5" fill="#14b8a6" />
              <rect x="11" y="9" width="7" height="9" rx="1.5" fill="#1a5f5f" />
              <rect x="2" y="13" width="7" height="5" rx="1.5" fill="#14b8a6" />
            </svg>
          </div>
        </Link>

        {/* File */}
        <Dropdown
          open={openMenu === 'file'}
          onToggle={() => toggle('file')}
          trigger={
            <TBtn active={openMenu === 'file'}>
              File
            </TBtn>
          }
        >
          <DItem icon={<FilePlus size={14} />} label="New document" sub="Start from scratch" onClick={() => { onNewDocument?.(); setOpenMenu(null); }} />
          <DItem icon={<Copy size={14} />} label="Duplicate" sub="Copy this document" onClick={() => { onDuplicateDocument?.(); setOpenMenu(null); }} />
          <DDivider />
          <DItem icon={<Download size={14} />} label="Download" sub="PDF, PNG, JPG" onClick={() => { onExport(); setOpenMenu(null); }} />
        </Dropdown>

        <VDiv />

        {/* Undo / Redo */}
        <TBtn onClick={onUndo} disabled={!canUndo} title="Undo (Ctrl+Z)">
          <Undo2 size={15} />
        </TBtn>
        <TBtn onClick={onRedo} disabled={!canRedo} title="Redo (Ctrl+Y)">
          <Redo2 size={15} />
        </TBtn>

        {/* Autosave indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, paddingLeft: 4 }} title={autoSaved ? 'All changes saved' : 'Saving…'}>
          <Cloud size={13} style={{ color: BRAND.textMuted }} />
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: autoSaved ? '#34d399' : '#fbbf24', transition: 'background 0.3s' }} />
        </div>
      </div>

      {/* ── CENTER: AI search + Document title ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minWidth: 0, padding: '0 16px' }}>
        {/* AI search */}
        <div
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            width: '100%', maxWidth: 400, height: 28,
            background: 'rgba(255,255,255,0.1)',
            border: `1px solid ${BRAND.border}`,
            borderRadius: 20, padding: '0 12px',
            transition: 'background 0.12s',
            marginBottom: 3,
          }}
        >
          <Sparkles size={12} style={{ color: BRAND.textMuted, flexShrink: 0 }} />
          <input
            value={aiSearch}
            onChange={e => setAiSearch(e.target.value)}
            onKeyDown={handleAiKey}
            placeholder="Ask AI to improve your document…"
            style={{
              flex: 1, fontSize: 11, color: BRAND.text,
              background: 'transparent', border: 'none', outline: 'none',
              fontFamily: 'Inter, sans-serif',
            }}
          />
          <span
            style={{
              fontSize: '8px',
              fontWeight: 700,
              color: '#fef08a',
              background: 'rgba(253,224,71,0.15)',
              border: '1px solid rgba(253,224,71,0.3)',
              padding: '1px 5px',
              borderRadius: '4px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              flexShrink: 0,
            }}
          >
            Coming Soon
          </span>
        </div>

        {/* Document title */}
        {editingTitle ? (
          <input
            ref={inputRef}
            autoFocus
            value={title}
            onChange={e => setTitle(e.target.value)}
            onBlur={commitTitle}
            onKeyDown={e => { if (e.key === 'Enter') commitTitle(); if (e.key === 'Escape') setEditingTitle(false); }}
            style={{
              fontSize: 11, fontWeight: 500, color: '#fff', textAlign: 'center',
              background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: 4, padding: '1px 8px', outline: 'none',
              minWidth: 200, maxWidth: 340, fontFamily: 'Inter, sans-serif',
            }}
          />
        ) : (
          <button
            onClick={() => setEditingTitle(true)}
            title="Click to rename"
            style={{
              display: 'flex', alignItems: 'center', gap: 4,
              fontSize: 11, fontWeight: 500, color: BRAND.textMuted,
              background: 'transparent', border: 'none', cursor: 'pointer',
              maxWidth: 360, fontFamily: 'Inter, sans-serif',
              transition: 'color 0.12s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = BRAND.text)}
            onMouseLeave={e => (e.currentTarget.style.color = BRAND.textMuted)}
          >
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</span>
            <Pencil size={10} style={{ opacity: 0.5, flexShrink: 0 }} />
          </button>
        )}
      </div>

      {/* ── RIGHT: Actions ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, paddingRight: 14, flexShrink: 0 }}>
        {/* Theme */}
        <TBtn onClick={onColorTheme} title="Change color theme">
          <PaletteIcon size={14} />
          <span>Theme</span>
        </TBtn>

        {/* Preview */}
        <TBtn onClick={onPreview} title="Preview document">
          <Eye size={14} />
          <span>Preview</span>
        </TBtn>

        <VDiv />

        {/* User avatar */}
        <div
          style={{
            width: 30, height: 30, borderRadius: '50%',
            background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700, color: '#fff',
            border: `1.5px solid ${BRAND.border}`, cursor: 'pointer', flexShrink: 0,
          }}
          title="Account"
        >
          U
        </div>

        {/* Share */}
        <button
          onClick={onShare}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '5px 14px', borderRadius: 8,
            fontSize: 13, fontWeight: 600, color: '#fff',
            background: 'linear-gradient(135deg, #6D28D9, #7C3AED)',
            border: 'none', cursor: 'pointer',
            transition: 'opacity 0.12s',
            boxShadow: '0 1px 4px rgba(109,40,217,0.35)',
            fontFamily: 'Inter, sans-serif', flexShrink: 0,
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          <Share2 size={13} />
          Share
        </button>

        {/* Download */}
        <button
          onClick={onExport}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '5px 12px', borderRadius: 8,
            fontSize: 12, fontWeight: 600,
            color: BRAND.text,
            background: 'rgba(255,255,255,0.12)',
            border: `1px solid ${BRAND.border}`,
            cursor: 'pointer', fontFamily: 'Inter, sans-serif',
            transition: 'background 0.12s', flexShrink: 0,
          }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.2)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
        >
          <Download size={13} />
          Download
        </button>
      </div>
    </div>
  );
}
