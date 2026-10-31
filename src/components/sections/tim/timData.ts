import koordinatorTimaKoordinatoraImg from '@/assets/tim/koordinator-tim-koordinatora.webp';
import timKoordinatoraImg from '@/assets/tim/tim-koordinatora.webp';
import koordinatorInformacioneTehnologijeImg from '@/assets/tim/koordinator-informacione-tehnologije.webp';
import timInformacioneTehnologijeImg from '@/assets/tim/tim-informacione-tehnologije.webp';
import koordinatorLjudskiResursiImg from '@/assets/tim/koordinator-ljudski-resursi.webp';
import timLjudskiResursiImg from '@/assets/tim/tim-ljudski-resursi.webp';
import koordinatorDizajnImg from '@/assets/tim/koordinator-dizajn.webp';
import timDizajnImg from '@/assets/tim/tim-dizajn.webp';
import koordinatorOdnosiSaKompanijamaImg from '@/assets/tim/koordinator-odnosi-sa-kompanijama.webp';
import timOdnosiSaKompanijamaImg from '@/assets/tim/tim-odnosi-sa-kompanijama.webp';
import koordinatorLogistikaImg from '@/assets/tim/koordinator-logistika.webp';
import timLogistikaImg from '@/assets/tim/tim-logistika.webp';
import koordinatorOdnosiSaJavnoscuImg from '@/assets/tim/koordinator-odnosi-sa-javnoscu.webp';
import timOdnosiSaJavnoscuImg from '@/assets/tim/tim-odnosi-sa-javnoscu.webp';

export interface OrgTeam {
  name: string;
  coordinator: string;
  // Natpis ispod imena koordinatora.
  coordinatorTitle: string;
  // Dok slika ne stigne (undefined), na TV-u / ramu je "nema signala" (sneg), bez placeholdera.
  coordinatorPhoto?: string;
  teamPhoto?: string;
}

// Slike koordinatora i timova su u src/assets/tim/; timovi bez slike za sada prikazuju sneg.
export const ORG_TEAMS: OrgTeam[] = [
  {
    name: 'Tim koordinatora',
    coordinator: 'Nikola Kostić',
    coordinatorTitle: 'Koordinator projekta',
    coordinatorPhoto: koordinatorTimaKoordinatoraImg,
    teamPhoto: timKoordinatoraImg,
  },
  {
    name: 'Tim za informacione tehnologije',
    coordinator: 'Strahinja Sokolović',
    coordinatorTitle: 'Koordinator tima',
    coordinatorPhoto: koordinatorInformacioneTehnologijeImg,
    teamPhoto: timInformacioneTehnologijeImg,
  },
  {
    name: 'Tim za odnose sa kompanijama',
    coordinator: 'Laura Ljutaj',
    coordinatorTitle: 'Koordinator tima',
    coordinatorPhoto: koordinatorOdnosiSaKompanijamaImg,
    teamPhoto: timOdnosiSaKompanijamaImg,
  },
  {
    name: 'Tim za dizajn',
    coordinator: 'Pavle Momčilović',
    coordinatorTitle: 'Koordinator tima',
    coordinatorPhoto: koordinatorDizajnImg,
    teamPhoto: timDizajnImg,
  },
  {
    name: 'Tim za logistiku',
    coordinator: 'Nikola Milenković',
    coordinatorTitle: 'Koordinator tima',
    coordinatorPhoto: koordinatorLogistikaImg,
    teamPhoto: timLogistikaImg,
  },
  {
    name: 'Tim za ljudske resurse',
    coordinator: 'Lazar Jocić',
    coordinatorTitle: 'Koordinator tima',
    coordinatorPhoto: koordinatorLjudskiResursiImg,
    teamPhoto: timLjudskiResursiImg,
  },
  {
    name: 'Tim za odnose sa javnošću',
    coordinator: 'Miloš Marić',
    coordinatorTitle: 'Koordinator tima',
    coordinatorPhoto: koordinatorOdnosiSaJavnoscuImg,
    teamPhoto: timOdnosiSaJavnoscuImg,
  },
];
