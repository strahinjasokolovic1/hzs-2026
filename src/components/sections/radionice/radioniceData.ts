import predavacPlaceholder from '@/assets/radionice/predavac-placeholder.png';

export interface Workshop {
  title: string;
  lecturer: string;
  topic: string;
  description: string;
  photo: string;
}

const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor';

// Placeholder podaci iz Figme: zameniti pravim radionicama, predavacima i slikama (src/assets/radionice/).
// Redosled odredjuje boju kapsule i plocice (1 zelena, 2 magenta, 3 ljubicasta, 4 tamno zelena).
export const WORKSHOPS: Workshop[] = [
  { title: 'Radionica 1', lecturer: 'Lazar Jocić', topic: 'UI/UX dizajn', description: LOREM, photo: predavacPlaceholder },
  { title: 'Radionica 2', lecturer: 'Ime Prezime', topic: 'Tema radionice', description: LOREM, photo: predavacPlaceholder },
  { title: 'Radionica 3', lecturer: 'Ime Prezime', topic: 'Tema radionice', description: LOREM, photo: predavacPlaceholder },
  { title: 'Radionica 4', lecturer: 'Ime Prezime', topic: 'Tema radionice', description: LOREM, photo: predavacPlaceholder },
];
