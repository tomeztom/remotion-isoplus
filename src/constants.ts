export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const COLORS = {
  navy: '#141B2E',
  yellow: '#FDEB19',
  white: '#FFFFFF',
  teal: '#007B6E',
  gray: '#F0F2F4',
  black: '#000000',
};

// Scene start frames (at 30fps)
export const SCENES = {
  opener:            { start: 0,    duration: 150 }, // 0–5s
  werksbesichtigung: { start: 150,  duration: 300 }, // 5–15s
  underground:{ start: 150,  duration: 210 }, // 5–12s
  braut:      { start: 360,  duration: 150 }, // 12–17s
  colorWheel: { start: 510,  duration: 300 }, // 17–27s
  logoReveal: { start: 810,  duration: 210 }, // 27–34s
  oldSite:    { start: 1020, duration: 180 }, // 34–40s
  newSite3D:  { start: 1200, duration: 600 }, // 40–60s
  social:     { start: 1800, duration: 210 }, // 60–67s
  filmClip:   { start: 2010, duration: 390 }, // 67–80s (13s für Sekunde 14–27 des Videos)
  closer:     { start: 2400, duration: 150 }, // 80–85s
};

export const TOTAL_FRAMES = 2850; // 95s (inkl. Werksbesichtigung 300 Frames)
