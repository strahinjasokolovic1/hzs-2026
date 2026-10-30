// Mehurici iznad i oko boca (izdvojeni iz originalnih slika boca): sablon, polozaj i velicina
// u % slike boce, i ritam vrenja (svaki mehuric svojom brzinom i pocetkom).
// Napravljeno skriptom iz originala (boca.png, bocadva.png, boca3.png); ne menjati rucno.

import mehur1Img from '@/assets/prijava/mehur-1.png';
import mehur2Img from '@/assets/prijava/mehur-2.png';
import mehur3Img from '@/assets/prijava/mehur-3.png';
import mehur4Img from '@/assets/prijava/mehur-4.png';
import mehur5Img from '@/assets/prijava/mehur-5.png';
import mehur6Img from '@/assets/prijava/mehur-6.png';
import mehur7Img from '@/assets/prijava/mehur-7.png';
import mehur8Img from '@/assets/prijava/mehur-8.png';
import mehur9Img from '@/assets/prijava/mehur-9.png';
import mehur10Img from '@/assets/prijava/mehur-10.png';
import mehur11Img from '@/assets/prijava/mehur-11.png';
import mehur12Img from '@/assets/prijava/mehur-12.png';
import mehur13Img from '@/assets/prijava/mehur-13.png';
import mehur14Img from '@/assets/prijava/mehur-14.png';
import mehur15Img from '@/assets/prijava/mehur-15.png';
import mehur16Img from '@/assets/prijava/mehur-16.png';
import mehur17Img from '@/assets/prijava/mehur-17.png';
import mehur18Img from '@/assets/prijava/mehur-18.png';
import mehur19Img from '@/assets/prijava/mehur-19.png';
import mehur20Img from '@/assets/prijava/mehur-20.png';

export type FlaskBubble = {
  img: string;
  left: number;
  top: number;
  width: number;
  height: number;
  // trajanje i kasnjenje (s), i koliko piksela boce mehuric predje pre nego sto nestane
  duration: number;
  delay: number;
  rise: number;
};

export const FLASK_BUBBLE_FRAMES = {
  casa: 127,
  izliva: 147,
  pukla: 109,
};

export const FLASK_BUBBLES: Record<'casa' | 'izliva' | 'pukla', FlaskBubble[]> = {
  casa: [
    { img: mehur1Img, left: 41.73, top: 0.0, width: 0.787, height: 1.299, duration: 2.41, delay: -1.35, rise: 6 },
    { img: mehur1Img, left: 77.17, top: 0.0, width: 0.787, height: 1.299, duration: 2.41, delay: -2.06, rise: 4 },
    { img: mehur2Img, left: 36.22, top: 3.9, width: 5.512, height: 9.091, duration: 1.93, delay: -0.99, rise: 10 },
    { img: mehur1Img, left: 71.65, top: 3.9, width: 0.787, height: 1.299, duration: 2.71, delay: -0.5, rise: 6 },
    { img: mehur1Img, left: 33.07, top: 5.19, width: 0.787, height: 1.299, duration: 2.15, delay: -0.19, rise: 3 },
    { img: mehur1Img, left: 43.31, top: 5.19, width: 0.787, height: 1.299, duration: 2.67, delay: -1.06, rise: 6 },
    { img: mehur3Img, left: 73.23, top: 5.19, width: 5.512, height: 9.091, duration: 2.78, delay: -1.71, rise: 6 },
    { img: mehur1Img, left: 80.31, top: 5.19, width: 0.787, height: 1.299, duration: 2.72, delay: -2.26, rise: 3 },
    { img: mehur4Img, left: 46.46, top: 11.69, width: 5.512, height: 9.091, duration: 1.71, delay: -0.33, rise: 6 },
    { img: mehur5Img, left: 61.42, top: 12.99, width: 5.512, height: 9.091, duration: 2.68, delay: -2.09, rise: 7 },
    { img: mehur1Img, left: 22.05, top: 14.29, width: 0.787, height: 1.299, duration: 2.39, delay: -2.01, rise: 7 },
    { img: mehur6Img, left: 24.41, top: 14.29, width: 5.512, height: 9.091, duration: 2.02, delay: -0.59, rise: 5 },
    { img: mehur1Img, left: 37.01, top: 14.29, width: 0.787, height: 1.299, duration: 2.79, delay: -1.28, rise: 5 },
    { img: mehur1Img, left: 71.65, top: 14.29, width: 0.787, height: 1.299, duration: 2.33, delay: -1.28, rise: 3 },
    { img: mehur1Img, left: 53.54, top: 15.58, width: 0.787, height: 1.299, duration: 2.87, delay: -0.9, rise: 4 },
    { img: mehur1Img, left: 79.53, top: 15.58, width: 0.787, height: 1.299, duration: 2.52, delay: -0.07, rise: 7 },
    { img: mehur1Img, left: 34.65, top: 16.88, width: 0.787, height: 1.299, duration: 2.98, delay: -1.19, rise: 5 },
    { img: mehur1Img, left: 43.31, top: 16.88, width: 0.787, height: 1.299, duration: 2.3, delay: -2.2, rise: 3 },
    { img: mehur1Img, left: 59.06, top: 16.88, width: 0.787, height: 1.299, duration: 1.98, delay: -1.84, rise: 3 },
    { img: mehur1Img, left: 75.59, top: 16.88, width: 0.787, height: 1.299, duration: 2.45, delay: -2.4, rise: 6 },
    { img: mehur1Img, left: 20.47, top: 18.18, width: 0.787, height: 1.299, duration: 2.36, delay: -1.34, rise: 4 },
    { img: mehur1Img, left: 66.93, top: 20.78, width: 0.787, height: 1.299, duration: 3.0, delay: -0.81, rise: 3 },
    { img: mehur1Img, left: 32.28, top: 22.08, width: 0.787, height: 1.299, duration: 2.16, delay: -0.03, rise: 6 },
    { img: mehur1Img, left: 46.46, top: 22.08, width: 0.787, height: 1.299, duration: 2.96, delay: -0.35, rise: 4 },
    { img: mehur1Img, left: 61.42, top: 23.38, width: 0.787, height: 1.299, duration: 2.87, delay: -0.03, rise: 6 },
  ],
  izliva: [
    { img: mehur1Img, left: 15.65, top: 0.0, width: 0.68, height: 1.333, duration: 3.03, delay: -0.54, rise: 7 },
    { img: mehur1Img, left: 8.84, top: 1.33, width: 0.68, height: 1.333, duration: 1.94, delay: -0.99, rise: 4 },
    { img: mehur1Img, left: 21.77, top: 4.0, width: 0.68, height: 1.333, duration: 2.35, delay: -0.9, rise: 6 },
    { img: mehur7Img, left: 10.88, top: 6.67, width: 4.082, height: 8.0, duration: 2.36, delay: -0.5, rise: 7 },
    { img: mehur1Img, left: 4.08, top: 8.0, width: 0.68, height: 1.333, duration: 3.16, delay: -3.08, rise: 7 },
    { img: mehur1Img, left: 18.37, top: 9.33, width: 0.68, height: 1.333, duration: 2.15, delay: -1.9, rise: 4 },
    { img: mehur8Img, left: 19.05, top: 13.33, width: 4.082, height: 8.0, duration: 1.94, delay: -1.93, rise: 9 },
    { img: mehur1Img, left: 6.12, top: 14.67, width: 0.68, height: 1.333, duration: 2.76, delay: -0.28, rise: 4 },
    { img: mehur1Img, left: 2.04, top: 16.0, width: 0.68, height: 1.333, duration: 1.98, delay: -0.51, rise: 7 },
    { img: mehur1Img, left: 10.88, top: 20.0, width: 0.68, height: 1.333, duration: 2.19, delay: -0.65, rise: 3 },
    { img: mehur1Img, left: 16.33, top: 20.0, width: 0.68, height: 1.333, duration: 1.73, delay: -0.36, rise: 4 },
    { img: mehur9Img, left: 4.76, top: 21.33, width: 2.721, height: 5.333, duration: 1.63, delay: -0.6, rise: 9 },
    { img: mehur1Img, left: 1.36, top: 26.67, width: 0.68, height: 1.333, duration: 2.42, delay: -2.32, rise: 6 },
    { img: mehur10Img, left: 12.24, top: 26.67, width: 4.082, height: 8.0, duration: 3.1, delay: -0.42, rise: 8 },
    { img: mehur1Img, left: 7.48, top: 32.0, width: 0.68, height: 1.333, duration: 1.93, delay: -0.3, rise: 4 },
    { img: mehur11Img, left: 3.4, top: 38.67, width: 4.082, height: 8.0, duration: 3.07, delay: -0.77, rise: 6 },
    { img: mehur1Img, left: 10.88, top: 38.67, width: 0.68, height: 1.333, duration: 1.89, delay: -1.19, rise: 7 },
    { img: mehur1Img, left: 0.0, top: 40.0, width: 0.68, height: 1.333, duration: 1.95, delay: -1.85, rise: 6 },
    { img: mehur1Img, left: 0.0, top: 50.67, width: 0.68, height: 1.333, duration: 2.69, delay: -1.13, rise: 3 },
    { img: mehur1Img, left: 4.76, top: 53.33, width: 0.68, height: 1.333, duration: 1.8, delay: -0.92, rise: 5 },
  ],
  pukla: [
    { img: mehur12Img, left: 22.02, top: 60.98, width: 0.917, height: 1.22, duration: 2.03, delay: -1.43, rise: 5 },
    { img: mehur13Img, left: 18.35, top: 67.07, width: 4.587, height: 6.098, duration: 2.36, delay: -2.14, rise: 8 },
    { img: mehur12Img, left: 25.69, top: 68.29, width: 0.917, height: 1.22, duration: 2.13, delay: -0.37, rise: 3 },
    { img: mehur12Img, left: 13.76, top: 71.95, width: 0.917, height: 1.22, duration: 1.83, delay: -0.88, rise: 7 },
    { img: mehur12Img, left: 42.2, top: 73.17, width: 0.917, height: 1.22, duration: 2.71, delay: -0.76, rise: 4 },
    { img: mehur12Img, left: 49.54, top: 75.61, width: 0.917, height: 1.22, duration: 2.95, delay: -0.2, rise: 6 },
    { img: mehur14Img, left: 75.23, top: 75.61, width: 4.587, height: 6.098, duration: 2.4, delay: -0.15, rise: 6 },
    { img: mehur15Img, left: 26.61, top: 76.83, width: 4.587, height: 6.098, duration: 2.11, delay: -1.12, rise: 6 },
    { img: mehur16Img, left: 59.63, top: 76.83, width: 4.587, height: 6.098, duration: 1.77, delay: -0.24, rise: 8 },
    { img: mehur12Img, left: 17.43, top: 79.27, width: 0.917, height: 1.22, duration: 3.36, delay: -2.21, rise: 7 },
    { img: mehur12Img, left: 69.72, top: 79.27, width: 0.917, height: 1.22, duration: 2.65, delay: -0.37, rise: 3 },
    { img: mehur12Img, left: 35.78, top: 80.49, width: 0.917, height: 1.22, duration: 3.26, delay: -1.55, rise: 5 },
    { img: mehur12Img, left: 85.32, top: 80.49, width: 0.917, height: 1.22, duration: 2.86, delay: -2.75, rise: 3 },
    { img: mehur17Img, left: 44.04, top: 81.71, width: 4.587, height: 6.098, duration: 2.68, delay: -0.2, rise: 5 },
    { img: mehur12Img, left: 94.5, top: 84.15, width: 0.917, height: 1.22, duration: 2.91, delay: -0.93, rise: 3 },
    { img: mehur12Img, left: 54.13, top: 86.59, width: 0.917, height: 1.22, duration: 1.74, delay: -0.95, rise: 3 },
    { img: mehur18Img, left: 66.06, top: 86.59, width: 4.587, height: 6.098, duration: 3.22, delay: -2.37, rise: 10 },
    { img: mehur19Img, left: 86.24, top: 86.59, width: 4.587, height: 6.098, duration: 1.83, delay: -1.76, rise: 7 },
    { img: mehur12Img, left: 28.44, top: 87.8, width: 0.917, height: 1.22, duration: 2.23, delay: -1.53, rise: 3 },
    { img: mehur12Img, left: 44.04, top: 91.46, width: 0.917, height: 1.22, duration: 3.17, delay: -1.32, rise: 3 },
    { img: mehur20Img, left: 55.05, top: 92.68, width: 4.587, height: 6.098, duration: 3.15, delay: -1.8, rise: 9 },
    { img: mehur12Img, left: 78.9, top: 92.68, width: 0.917, height: 1.22, duration: 2.79, delay: -1.06, rise: 3 },
    { img: mehur12Img, left: 67.89, top: 98.78, width: 0.917, height: 1.22, duration: 2.7, delay: -0.22, rise: 3 },
  ],
};
