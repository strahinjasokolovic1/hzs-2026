import koordinatorPlaceholder from '@/assets/tim/koordinator-placeholder.png';
import timPlaceholder from '@/assets/tim/tim-placeholder.png';

export interface OrgTeam {
  name: string;
  coordinator: string;
  coordinatorPhoto: string;
  teamPhoto: string;
}

// Slike su jos placeholderi iz Figme: zameniti pravim slikama koordinatora i timova (u src/assets/tim/).
export const ORG_TEAMS: OrgTeam[] = [
  {
    name: 'Tim koordinatora',
    coordinator: 'Nikola Kostić',
    coordinatorPhoto: koordinatorPlaceholder,
    teamPhoto: timPlaceholder,
  },
  {
    name: 'Tim za informacione tehnologije',
    coordinator: 'Strahinja Sokolović',
    coordinatorPhoto: koordinatorPlaceholder,
    teamPhoto: timPlaceholder,
  },
  {
    name: 'Tim za odnose sa kompanijama',
    coordinator: 'Laura Ljutaj',
    coordinatorPhoto: koordinatorPlaceholder,
    teamPhoto: timPlaceholder,
  },
  {
    name: 'Tim za dizajn',
    coordinator: 'Pavle Momčilović',
    coordinatorPhoto: koordinatorPlaceholder,
    teamPhoto: timPlaceholder,
  },
  {
    name: 'Tim za logistiku',
    coordinator: 'Nikola Milenković',
    coordinatorPhoto: koordinatorPlaceholder,
    teamPhoto: timPlaceholder,
  },
  {
    name: 'Tim za ljudske resurse',
    coordinator: 'Lazar Jocić',
    coordinatorPhoto: koordinatorPlaceholder,
    teamPhoto: timPlaceholder,
  },
  {
    name: 'Tim za odnose sa javnošću',
    coordinator: 'Miloš Marić',
    coordinatorPhoto: koordinatorPlaceholder,
    teamPhoto: timPlaceholder,
  },
];
