import fonLogo from '@/assets/partneri/fon-logo.png';
import godisnjiLabel from '@/assets/partneri/godisnji.svg';
import medijskiLabel from '@/assets/partneri/medijski.svg';
import rapsodyLogo from '@/assets/partneri/rapsody-logo.png';
import robniLabel from '@/assets/partneri/robni.svg';
import wargamingLogo from '@/assets/partneri/wargaming-logo.png';

export interface Partner {
  name: string;
  logo: string;
}

export interface PartnerCategory {
  id: 'robni' | 'godisnji' | 'medijski';
  title: string;
  label: string;
  partners: Partner[];
}

// Dok je lista prazna, na traci su prazni tankovi.
// Logo ide u src/assets/partneri/, npr. { name: 'Ime', logo: imeLogo }.
// Redosled na stranici: godisnji, robni, medijski.
export const PARTNER_CATEGORIES: PartnerCategory[] = [
  {
    id: 'godisnji',
    title: 'Godišnji',
    label: godisnjiLabel,
    partners: [
      { name: 'FON', logo: fonLogo },
      { name: 'Wargaming', logo: wargamingLogo },
      { name: 'Rapsody', logo: rapsodyLogo },
    ],
  },
  { id: 'robni', title: 'Robni', label: robniLabel, partners: [] },
  { id: 'medijski', title: 'Medijski', label: medijskiLabel, partners: [] },
];
