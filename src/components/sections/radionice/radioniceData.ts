export interface Workshop {
  title: string;
}

// Predavaci i teme jos nisu poznati: u prozoru se vidi samo naziv radionice, silueta
// (src/assets/radionice/predavac-nepoznat.png) i "Uskoro".
// Redosled odredjuje boju kapsule i plocice (1 zelena, 2 magenta, 3 ljubicasta, 4 tamno zelena).
export const WORKSHOPS: Workshop[] = [
  { title: 'Backend' },
  { title: 'Frontend' },
  { title: 'Git' },
  { title: 'Soft skills' },
];
