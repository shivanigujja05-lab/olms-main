import type { SnapGuide } from '../../types/editor';

interface Props {
  guides: SnapGuide[];
  canvasW: number;
  canvasH: number;
}

export function SnapGuides({ guides, canvasW, canvasH }: Props) {
  if (guides.length === 0) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9990,
        overflow: 'hidden',
      }}
    >
      {guides.map((g, i) =>
        g.type === 'v' ? (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: g.pos,
              top: 0,
              width: 1,
              height: canvasH,
              backgroundColor: '#2563EB',
              opacity: 0.7,
            }}
          />
        ) : (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: g.pos,
              left: 0,
              height: 1,
              width: canvasW,
              backgroundColor: '#2563EB',
              opacity: 0.7,
            }}
          />
        )
      )}
    </div>
  );
}
