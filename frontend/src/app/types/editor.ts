export type ElementType = 'rect' | 'text' | 'image' | 'line';

export interface CanvasElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  locked?: boolean;
  visible?: boolean;     // layer visibility
  group?: string;        // group ID for grouped elements

  // Rect / Shape
  fill?: string;
  borderRadius?: number;
  opacity?: number;
  borderWidth?: number;
  borderColor?: string;

  // Text
  content?: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: string;
  fontStyle?: string;
  textDecoration?: string;
  color?: string;
  backgroundColor?: string; // text background
  textAlign?: 'left' | 'center' | 'right';
  lineHeight?: number;
  letterSpacing?: number;

  // Line
  stroke?: string;
  strokeWidth?: number;

  // Image
  src?: string;
  objectFit?: 'contain' | 'cover' | 'fill';
  isPlaceholder?: boolean;
  imageShape?: 'square' | 'rounded' | 'circle';
}

export type PageSize = 'A4' | 'US Letter' | 'Legal' | 'A3' | 'A5' | 'Half Page';

export const PAGE_SIZES: Record<PageSize, { w: number; h: number; label: string }> = {
  'A4':        { w: 794,  h: 1123, label: 'A4 (210 × 297 mm)' },
  'US Letter': { w: 816,  h: 1056, label: 'US Letter (8.5 × 11 in)' },
  'Legal':     { w: 816,  h: 1344, label: 'Legal (8.5 × 14 in)' },
  'A3':        { w: 1123, h: 1587, label: 'A3 (297 × 420 mm)' },
  'A5':        { w: 559,  h: 794,  label: 'A5 (148 × 210 mm)' },
  'Half Page': { w: 612,  h: 792,  label: 'Half Page (5.5 × 8.5 in)' },
};

export interface Template {
  id: string;
  name: string;
  category: 'Letter' | 'Document';
  style: string[];
  description: string;
  accentColor: string;
  pageSize?: PageSize;
  elements: CanvasElement[];
  sector?: 'healthcare' | 'it' | 'Education & Research' | 'Finance & FinTech' | 'Manufacturing & Industrial' | 'Energy & Environment' | 'Agriculture & Food Systems' | 'Retail & Consumer Goods' | 'Telecommunications & Networking' | 'Transportation & Logistics' | 'Construction & Real Estate' | 'Business & Professional Services' | 'Government & Public Sector' | 'Hospitality & Tourism';
  domain?: string;
  jobRole?: string;
  level?: string;
}

export type ResizeHandle =
  | 'nw' | 'n' | 'ne'
  | 'w'           | 'e'
  | 'sw' | 's' | 'se';

export interface SnapGuide {
  type: 'v' | 'h';
  pos: number;
}