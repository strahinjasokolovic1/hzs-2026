import grob1Img from '@/assets/nagrade/grob1 3.png';
import grob2Img from '@/assets/nagrade/grob2 3.png';
import grob3Img from '@/assets/nagrade/grob3 3.png';
import grobActive1Img from '@/assets/nagrade/grobActive1.png';
import grobActive2Img from '@/assets/nagrade/grobActive2.png';
import grobActive3Img from '@/assets/nagrade/grobActive3.png';

export type Prize = {
  place: 1 | 2 | 3;
  // Iznos koji se pojavi iznad groba kad se upali svetlo (iznosi sa hzs.fonis.rs).
  amount: string;
  image: string;
  activeImage: string;
};

// Redosled je redosled na ostrvu, sleva nadesno: 2, 1, 3.
export const PRIZES: Prize[] = [
  { place: 2, amount: '50.000 din', image: grob2Img, activeImage: grobActive2Img },
  { place: 1, amount: '70.000 din', image: grob1Img, activeImage: grobActive1Img },
  { place: 3, amount: '30.000 din', image: grob3Img, activeImage: grobActive3Img },
];
