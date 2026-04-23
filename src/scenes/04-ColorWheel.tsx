import { useCurrentFrame, interpolate, spring, useVideoConfig, Easing } from 'remotion';
import { COLORS } from '../constants';

const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
};

const arcPath = (cx: number, cy: number, r: number, startDeg: number, endDeg: number) => {
  const s = polarToCartesian(cx, cy, r, startDeg);
  const e = polarToCartesian(cx, cy, r, endDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y} Z`;
};

interface Segment {
  color: string;
  label: string;
  start: number;
  end: number;
  delay: number;
}

const segments: Segment[] = [
  { color: COLORS.navy,  label: 'Dark Black',  start: 0,   end: 175, delay: 0  },
  { color: COLORS.yellow,label: 'Yellow',       start: 175, end: 330, delay: 18 },
  { color: '#FFFFFF',    label: 'White',        start: 330, end: 352, delay: 36 },
  { color: COLORS.teal,  label: 'Green Accent', start: 352, end: 360, delay: 50 },
];

export const ColorWheel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = 540, cy = 540, r = 420;

  const titleOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [0, 30], [20, 0], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });

  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: '#F5F5F0',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Left: color wheel SVG */}
      <div style={{ width: 1080, height: 1080, flexShrink: 0, position: 'relative' }}>
        <svg viewBox="0 0 1080 1080" width={1080} height={1080}>
          {segments.map((seg, i) => {
            const progress = spring({
              frame: frame - seg.delay,
              fps,
              config: { damping: 20, stiffness: 80 },
              from: 0,
              to: 1,
            });
            const currentEnd = seg.start + (seg.end - seg.start) * progress;
            return (
              <path
                key={i}
                d={arcPath(cx, cy, r, seg.start, currentEnd)}
                fill={seg.color}
                stroke="#F5F5F0"
                strokeWidth={4}
              />
            );
          })}
          {/* Inner circle cutout – Freiraum zwischen Wheel und Bildmarke */}
          <circle cx={cx} cy={cy} r={190} fill="#F5F5F0" />

          {/* ── Bildmarke CD-konform: dunkel → gelb → dunkel ──
               Proportionen 1:1 aus Logo-SVG: 63.3 / 58.9 / 31.7
               Skaliert auf r=175 als Außenradius: ×2.764              */}
          {(() => {
            const markOpacity = interpolate(frame, [75, 108], [0, 1], { extrapolateRight: 'clamp' });
            return (
              <g opacity={markOpacity}>
                {/* 1. Äußerer dunkler Kreis */}
                <circle cx={cx} cy={cy} r={175} fill={COLORS.navy} />
                {/* 2. Gelber Ring */}
                <circle cx={cx} cy={cy} r={163} fill={COLORS.yellow} />
                {/* 3. Innerer dunkler Kreis */}
                <circle cx={cx} cy={cy} r={88} fill={COLORS.navy} />
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Right: labels */}
      <div style={{
        flex: 1,
        padding: '0 80px 0 40px',
        display: 'flex',
        flexDirection: 'column',
        gap: 40,
      }}>
        <div style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          marginBottom: 20,
        }}>
          <div style={{
            fontSize: 14,
            letterSpacing: '4px',
            textTransform: 'uppercase',
            color: 'rgba(20,27,46,0.4)',
            fontFamily: 'sans-serif',
            marginBottom: 12,
          }}>
            Corporate Design
          </div>
          <div style={{
            fontSize: 64,
            fontWeight: 900,
            fontFamily: 'sans-serif',
            color: COLORS.navy,
            lineHeight: 1.0,
            letterSpacing: '-1px',
            textTransform: 'uppercase',
          }}>
            Farbe.<br />Schrift.<br />Haltung.
          </div>
        </div>

        {segments.map((seg, i) => {
          const labelOpacity = interpolate(
            frame,
            [seg.delay + 40, seg.delay + 70],
            [0, 1],
            { extrapolateRight: 'clamp' }
          );
          const labelX = interpolate(
            frame,
            [seg.delay + 40, seg.delay + 70],
            [30, 0],
            { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
          );

          return (
            <div key={i} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              opacity: labelOpacity,
              transform: `translateX(${labelX}px)`,
            }}>
              <div style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: seg.color,
                flexShrink: 0,
                border: seg.color === '#FFFFFF' ? '2px solid rgba(0,0,0,0.15)' : 'none',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              }} />
              <div>
                <div style={{
                  fontSize: 22,
                  fontWeight: 700,
                  fontFamily: 'sans-serif',
                  color: COLORS.navy,
                }}>
                  {seg.label}
                </div>
                <div style={{
                  fontSize: 14,
                  color: 'rgba(20,27,46,0.45)',
                  fontFamily: 'sans-serif',
                  letterSpacing: '1px',
                }}>
                  {seg.color === COLORS.navy ? 'Primary · Surfaces' :
                   seg.color === COLORS.yellow ? 'Primary · Every medium' :
                   seg.color === COLORS.teal ? 'Accent only' : 'Primary · Complement'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
