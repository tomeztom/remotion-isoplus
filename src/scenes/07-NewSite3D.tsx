import { useCurrentFrame, interpolate, spring, useVideoConfig, Easing, staticFile, Video } from 'remotion';
import { COLORS } from '../constants';

// Switch to true once scroll-video-website.mp4 is generated
const USE_SCROLL_VIDEO = true;

export const NewSite3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Desktop enters from below, tilts into perspective
  const desktopY   = spring({ frame, fps, config: { damping: 20, stiffness: 70 }, from: 300, to: 0 });
  const desktopRot = spring({ frame, fps, config: { damping: 22, stiffness: 55 }, from: 25, to: -6 });
  const desktopOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });

  // Mobile floats in from top-right later
  const mobileY = spring({ frame: frame - 40, fps, config: { damping: 16, stiffness: 80 }, from: -250, to: 0 });
  const mobileOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  // Scroll inside desktop (only used when USE_SCROLL_VIDEO = false)
  const scrollY = interpolate(frame, [80, 420], [0, -1400], {
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Label fades in
  const labelOpacity = interpolate(frame, [60, 100], [0, 1], { extrapolateRight: 'clamp' });
  const labelY       = interpolate(frame, [60, 100], [20, 0], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });

  // Background parallax
  const bgX = interpolate(frame, [0, 450], [0, -60], { extrapolateRight: 'clamp' });

  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: COLORS.navy,
      position: 'relative',
      overflow: 'hidden',
      perspective: 2400,
      perspectiveOrigin: '50% 45%',
    }}>
      {/* Dot grid background */}
      <div style={{
        position: 'absolute',
        inset: -100,
        transform: `translateX(${bgX}px)`,
        backgroundImage: `radial-gradient(circle, rgba(253,235,25,0.07) 1px, transparent 1px)`,
        backgroundSize: '64px 64px',
      }} />

      {/* Gradient vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(ellipse 120% 100% at 50% 50%, transparent 40%, ${COLORS.navy} 100%)`,
        pointerEvents: 'none',
        zIndex: 10,
      }} />

      {/* ── DESKTOP MOCKUP ── fills most of the stage */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: `
          translate(-50%, -47%)
          translateY(${desktopY}px)
          rotateY(${desktopRot}deg)
          rotateX(3deg)
        `,
        opacity: desktopOpacity,
        transformStyle: 'preserve-3d',
        zIndex: 2,
      }}>
        {/* Monitor bezel */}
        <div style={{
          width: 1560,
          background: 'linear-gradient(160deg, #1e2d42 0%, #0d1520 100%)',
          borderRadius: 16,
          padding: '14px 14px 0',
          boxShadow: `
            0 60px 160px rgba(0,0,0,0.9),
            0 0 0 1px rgba(255,255,255,0.06),
            inset 0 1px 0 rgba(255,255,255,0.08)
          `,
        }}>
          {/* Browser chrome */}
          <div style={{
            background: '#131e2d',
            borderRadius: '10px 10px 0 0',
            padding: '10px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            borderBottom: '1px solid rgba(255,255,255,0.05)',
          }}>
            <div style={{ display: 'flex', gap: 7 }}>
              <div style={{ width: 13, height: 13, borderRadius: '50%', background: '#ff5f57' }} />
              <div style={{ width: 13, height: 13, borderRadius: '50%', background: '#ffbd2e' }} />
              <div style={{ width: 13, height: 13, borderRadius: '50%', background: '#28c840' }} />
            </div>
            <div style={{
              flex: 1,
              marginLeft: 12,
              background: '#1e2d42',
              borderRadius: 7,
              padding: '5px 14px',
              fontSize: 12,
              color: 'rgba(255,255,255,0.35)',
              fontFamily: 'monospace',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}>
              <span style={{ color: COLORS.teal, fontSize: 11 }}>🔒</span>
              isoplus.de
            </div>
          </div>

          {/* Screen content */}
          <div style={{
            width: '100%',
            height: 820,
            overflow: 'hidden',
            borderRadius: '0 0 6px 6px',
            position: 'relative',
            background: '#fff',
          }}>
            {USE_SCROLL_VIDEO ? (
              <Video
                src={staticFile('scroll-video-final.mp4')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                volume={0}
                playbackRate={0.8}
              />
            ) : (
              <img
                src={staticFile('homepage-new.png')}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  transform: `translateY(${scrollY}px)`,
                  willChange: 'transform',
                }}
              />
            )}
          </div>
        </div>

        {/* Stand */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 240, height: 28, background: '#0d1520', borderRadius: '0 0 10px 10px' }} />
          <div style={{ width: 400, height: 10, background: '#09111e', borderRadius: 6, marginTop: 2 }} />
        </div>
      </div>

      {/* ── MOBILE MOCKUP ── overlaid top-right */}
      <div style={{
        position: 'absolute',
        right: 80,
        top: 60,
        opacity: mobileOpacity,
        transform: `translateY(${mobileY}px) rotateY(-18deg) rotateZ(-2deg)`,
        transformStyle: 'preserve-3d',
        zIndex: 5,
      }}>
        <div style={{
          width: 240,
          background: 'linear-gradient(160deg, #1e2d42, #0d1520)',
          borderRadius: 40,
          padding: '18px 10px 24px',
          boxShadow: `
            0 40px 100px rgba(0,0,0,0.8),
            0 0 0 1px rgba(255,255,255,0.07),
            inset 0 1px 0 rgba(255,255,255,0.06)
          `,
        }}>
          {/* Dynamic island */}
          <div style={{
            width: 80,
            height: 16,
            background: '#000',
            borderRadius: 12,
            margin: '0 auto 12px',
          }} />
          <div style={{
            width: '100%',
            height: 420,
            overflow: 'hidden',
            borderRadius: 24,
            background: '#fff',
          }}>
            <img
              src={staticFile('iphone-mockup.png')}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      </div>

      {/* ── LABEL bottom-left ── */}
      <div style={{
        position: 'absolute',
        bottom: 60,
        left: 80,
        opacity: labelOpacity,
        transform: `translateY(${labelY}px)`,
        zIndex: 6,
      }}>
        <div style={{
          fontSize: 13,
          letterSpacing: '6px',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.45)',
          fontFamily: 'sans-serif',
          fontWeight: 500,
        }}>
          isoplus.de
        </div>
        <div style={{
          fontSize: 72,
          fontWeight: 900,
          fontFamily: 'sans-serif',
          color: COLORS.yellow,
          letterSpacing: '-2px',
          textTransform: 'uppercase',
          lineHeight: 1,
        }}>
          Nachher.
        </div>
        <div style={{
          fontSize: 16,
          color: 'rgba(255,255,255,0.35)',
          fontFamily: 'sans-serif',
          letterSpacing: '3px',
          textTransform: 'uppercase',
        }}>
          Website Relaunch
        </div>
      </div>

      {/* Yellow side stripe */}
      <div style={{
        position: 'absolute',
        left: 0,
        top: '50%',
        transform: 'translateY(-50%)',
        width: 5,
        height: `${interpolate(frame, [0, 60], [0, 55], { extrapolateRight: 'clamp' })}%`,
        background: COLORS.yellow,
        borderRadius: '0 3px 3px 0',
        zIndex: 6,
      }} />
    </div>
  );
};
