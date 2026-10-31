export interface Workshop {
  title: string;
  lecturer: string;
  topic: string;
  description: string;
  // Bez slike se prikazuje pixel silueta "nepoznat predavac" (src/assets/radionice/predavac-nepoznat.png).
  photo?: string;
}

const ANNOUNCED_SOON = 'Ime predavača i tema radionice biće uskoro objavljeni.';

// Predavaci i teme jos nisu poznati. Kad budu: popuniti lecturer, topic, description i photo
// (slika u src/assets/radionice/, uvezena ovde).
// Redosled odredjuje boju kapsule i plocice (1 zelena, 2 magenta, 3 ljubicasta, 4 tamno zelena).
export const WORKSHOPS: Workshop[] = [
  { title: 'Radionica 1', lecturer: 'Predavač', topic: 'uskoro', description: ANNOUNCED_SOON },
  { title: 'Radionica 2', lecturer: 'Predavač', topic: 'uskoro', description: ANNOUNCED_SOON },
  { title: 'Radionica 3', lecturer: 'Predavač', topic: 'uskoro', description: ANNOUNCED_SOON },
  { title: 'Radionica 4', lecturer: 'Predavač', topic: 'uskoro', description: ANNOUNCED_SOON },
];
