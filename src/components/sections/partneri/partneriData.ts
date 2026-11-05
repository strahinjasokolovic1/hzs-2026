import fonLogo from '@/assets/partneri/fon-logo.png';
import godisnjiLabel from '@/assets/partneri/godisnji.svg';
import medijskiLabel from '@/assets/partneri/medijski.svg';
import rapsodyLogo from '@/assets/partneri/rapsody-logo.png';
import robniLabel from '@/assets/partneri/robni.svg';
import wargamingLogo from '@/assets/partneri/wargaming-logo.png';

export interface Partner {
  name: string;
  logo: string;
  // Sajt partnera: tank vodi na njega, a pri prelasku misem pokaze se kartica sa linkom.
  url?: string;
  // Logo za karticu, ako se razlikuje od loga u tanku.
  previewLogo?: string;
}

export interface PartnerCategory {
  id: 'robni' | 'godisnji' | 'medijski';
  title: string;
  label: string;
  partners: Partner[];
}

// Dok je lista prazna, na traci su prazni tankovi.
// Logo ide u src/assets/partneri/, npr. { name: 'Ime', logo: imeLogo, url: 'https://...' }.
// Redosled na stranici: godisnji, robni, medijski.
export const PARTNER_CATEGORIES: PartnerCategory[] = [
  {
    id: 'godisnji',
    title: 'Godišnji',
    label: godisnjiLabel,
    partners: [
      { name: 'FON', logo: fonLogo, url: 'https://fon.bg.ac.rs' },
      { name: 'Wargaming', logo: wargamingLogo, url: 'https://wargaming.com' },
      { name: 'Rapsody', logo: rapsodyLogo, url: 'https://www.rapsodytravel.rs' },
    ],
  },
  { id: 'robni', title: 'Robni', label: robniLabel, partners: [] },
  { id: 'medijski', title: 'Medijski', label: medijskiLabel, partners: [] },
];
