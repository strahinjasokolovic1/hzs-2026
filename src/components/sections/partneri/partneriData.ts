import godisnjiLabel from '@/assets/partneri/godisnji.svg';
import medijskiLabel from '@/assets/partneri/medijski.svg';
import robniLabel from '@/assets/partneri/robni.svg';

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

// Partneri jos nisu poznati: dok su liste prazne, na traci su prazni tankovi.
// Logo ide u src/assets/partneri/, npr. { name: 'Ime', logo: imeLogo }.
// Redosled na stranici: godisnji, robni, medijski.
export const PARTNER_CATEGORIES: PartnerCategory[] = [
  { id: 'godisnji', title: 'Godišnji', label: godisnjiLabel, partners: [] },
  { id: 'robni', title: 'Robni', label: robniLabel, partners: [] },
  { id: 'medijski', title: 'Medijski', label: medijskiLabel, partners: [] },
];
