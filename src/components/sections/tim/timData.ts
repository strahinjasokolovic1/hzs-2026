import koordinatorTimaKoordinatoraImg from '@/assets/tim/koordinator-tim-koordinatora.jpg';
import timKoordinatoraImg from '@/assets/tim/tim-koordinatora.jpg';
import koordinatorInformacioneTehnologijeImg from '@/assets/tim/koordinator-informacione-tehnologije.jpg';
import timInformacioneTehnologijeImg from '@/assets/tim/tim-informacione-tehnologije.jpg';
import koordinatorLjudskiResursiImg from '@/assets/tim/koordinator-ljudski-resursi.jpg';
import timLjudskiResursiImg from '@/assets/tim/tim-ljudski-resursi.jpg';
import koordinatorDizajnImg from '@/assets/tim/koordinator-dizajn.jpg';
import timDizajnImg from '@/assets/tim/tim-dizajn.jpg';
import koordinatorOdnosiSaKompanijamaImg from '@/assets/tim/koordinator-odnosi-sa-kompanijama.jpg';
import timOdnosiSaKompanijamaImg from '@/assets/tim/tim-odnosi-sa-kompanijama.jpg';

export interface OrgTeam {
  name: string;
  coordinator: string;
  // Dok slika ne stigne (undefined), na TV-u / ramu je "nema signala" (sneg), bez placeholdera.
  coordinatorPhoto?: string;
  teamPhoto?: string;
}

// Slike koordinatora i timova su u src/assets/tim/; timovi bez slike za sada prikazuju sneg.
export const ORG_TEAMS: OrgTeam[] = [
  {
    name: 'Tim koordinatora',
    coordinator: 'Nikola Kostić',
    coordinatorPhoto: koordinatorTimaKoordinatoraImg,
    teamPhoto: timKoordinatoraImg,
  },
  {
    name: 'Tim za informacione tehnologije',
    coordinator: 'Strahinja Sokolović',
    coordinatorPhoto: koordinatorInformacioneTehnologijeImg,
    teamPhoto: timInformacioneTehnologijeImg,
  },
  {
    name: 'Tim za odnose sa kompanijama',
    coordinator: 'Laura Ljutaj',
    coordinatorPhoto: koordinatorOdnosiSaKompanijamaImg,
    teamPhoto: timOdnosiSaKompanijamaImg,
  },
  {
    name: 'Tim za dizajn',
    coordinator: 'Pavle Momčilović',
    coordinatorPhoto: koordinatorDizajnImg,
    teamPhoto: timDizajnImg,
  },
  {
    name: 'Tim za logistiku',
    coordinator: 'Nikola Milenković',
  },
  {
    name: 'Tim za ljudske resurse',
    coordinator: 'Lazar Jocić',
    coordinatorPhoto: koordinatorLjudskiResursiImg,
    teamPhoto: timLjudskiResursiImg,
  },
  {
    name: 'Tim za odnose sa javnošću',
    coordinator: 'Miloš Marić',
  },
];
