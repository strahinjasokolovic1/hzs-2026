// Prozori na zgradama (izdvojeni iz slika zgrada): polozaj i velicina u pikselima slike,
// i ritam treptanja (svaki prozor svojim ritmom). Napravljeno skriptom; ne menjati rucno.

export type HeroWindow = { x: number; y: number; w: number; h: number; duration: number; delay: number };

export const HERO_WINDOWS_DESKTOP = {
  width: 5760,
  windows: [
    { x: 16, y: 336, w: 48, h: 112, duration: 46.6, delay: -32.14 },
    { x: 160, y: 560, w: 48, h: 112, duration: 65.4, delay: -31.33 },
    { x: 256, y: 896, w: 48, h: 112, duration: 48.64, delay: -38.55 },
    { x: 336, y: 240, w: 48, h: 112, duration: 72.31, delay: -37.06 },
    { x: 512, y: 1280, w: 80, h: 208, duration: 60.2, delay: -14.21 },
    { x: 528, y: 256, w: 48, h: 112, duration: 40.13, delay: -14.89 },
    { x: 608, y: 784, w: 48, h: 112, duration: 63.41, delay: -4.39 },
    { x: 2240, y: 896, w: 48, h: 112, duration: 71.75, delay: -16.66 },
    { x: 2272, y: 1248, w: 48, h: 112, duration: 49.31, delay: -2.09 },
    { x: 2384, y: 1040, w: 48, h: 112, duration: 79.9, delay: -59.02 },
    { x: 2576, y: 880, w: 48, h: 112, duration: 75.0, delay: -46.19 },
    { x: 2736, y: 928, w: 48, h: 112, duration: 41.36, delay: -13.6 },
    { x: 2736, y: 1280, w: 48, h: 112, duration: 59.9, delay: -6.94 },
    { x: 2896, y: 1328, w: 48, h: 112, duration: 78.08, delay: -28.77 },
    { x: 3072, y: 1168, w: 48, h: 112, duration: 46.19, delay: -37.76 },
  ] as HeroWindow[],
};

export const HERO_WINDOWS_TELEFON = {
  width: 1560,
  windows: [
    { x: 8, y: 168, w: 24, h: 56, duration: 45.0, delay: -41.76 },
    { x: 80, y: 280, w: 24, h: 56, duration: 58.13, delay: -32.09 },
    { x: 128, y: 448, w: 24, h: 56, duration: 53.72, delay: -26.04 },
    { x: 168, y: 120, w: 24, h: 56, duration: 47.48, delay: -1.76 },
    { x: 256, y: 640, w: 40, h: 104, duration: 74.64, delay: -17.53 },
    { x: 264, y: 128, w: 24, h: 56, duration: 71.21, delay: -14.85 },
    { x: 304, y: 392, w: 24, h: 56, duration: 78.75, delay: -70.4 },
    { x: 1120, y: 448, w: 24, h: 56, duration: 70.19, delay: -53.54 },
    { x: 1136, y: 624, w: 24, h: 56, duration: 63.23, delay: -46.14 },
    { x: 1192, y: 520, w: 24, h: 56, duration: 44.9, delay: -21.39 },
    { x: 1288, y: 440, w: 24, h: 56, duration: 73.08, delay: -14.69 },
    { x: 1368, y: 464, w: 24, h: 56, duration: 76.93, delay: -68.28 },
    { x: 1368, y: 640, w: 24, h: 56, duration: 56.38, delay: -20.59 },
    { x: 1448, y: 664, w: 24, h: 56, duration: 58.05, delay: -22.39 },
  ] as HeroWindow[],
};
