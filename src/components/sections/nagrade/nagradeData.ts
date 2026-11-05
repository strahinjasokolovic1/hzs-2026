import grob1Img from '@/assets/nagrade/grob1.png';
import grob2Img from '@/assets/nagrade/grob2.png';
import grob3Img from '@/assets/nagrade/grob3.png';
// Samo gornja ploca groba (bez postolja), da svetli samo ona.
import grob1PlocaImg from '@/assets/nagrade/grob1-ploca.png';
import grob2PlocaImg from '@/assets/nagrade/grob2-ploca.png';
import grob3PlocaImg from '@/assets/nagrade/grob3-ploca.png';
import grobActive1Img from '@/assets/nagrade/grob1-aktivan.png';
import grobActive2Img from '@/assets/nagrade/grob2-aktivan.png';
import grobActive3Img from '@/assets/nagrade/grob3-aktivan.png';

export type Prize = {
  place: 1 | 2 | 3;
  // Iznos koji se pojavi iznad groba kad se upali svetlo (iznosi sa hzs.fonis.rs).
  amount: string;
  image: string;
  plateImage: string;
  activeImage: string;
};

// Redosled je redosled na ostrvu, sleva nadesno: 2, 1, 3.
export const PRIZES: Prize[] = [
  { place: 2, amount: '50.000 din', image: grob2Img, plateImage: grob2PlocaImg, activeImage: grobActive2Img },
  { place: 1, amount: '70.000 din', image: grob1Img, plateImage: grob1PlocaImg, activeImage: grobActive1Img },
  { place: 3, amount: '30.000 din', image: grob3Img, plateImage: grob3PlocaImg, activeImage: grobActive3Img },
];
