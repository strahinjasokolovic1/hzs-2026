import predavacPlaceholder from '@/assets/radionice/predavac-placeholder.png';

export interface Workshop {
  title: string;
  lecturer: string;
  topic: string;
  description: string;
  photo: string;
}

// Teme, predavaci i opisi sa hzs.fonis.rs. Slike su jos placeholder (src/assets/radionice/).
// Redosled odredjuje boju kapsule i plocice (1 zelena, 2 magenta, 3 ljubicasta, 4 tamno zelena).
export const WORKSHOPS: Workshop[] = [
  {
    title: 'Radionica 1',
    lecturer: 'Miloš Mitrović',
    topic: 'Front-end',
    description:
      'Miloš je student druge godine na Fakultetu organizacionih nauka. Programiranjem i front-endom počeo je da se bavi još u srednjoj školi. Trenutno ga interesuje mašinsko učenje i analiza podataka.',
    photo: predavacPlaceholder,
  },
  {
    title: 'Radionica 2',
    lecturer: 'Predrag Stojković',
    topic: 'Back-end',
    description:
      'Predrag je softverski inženjer u kompaniji Blinking i obožava da razgovara na temu razvoja aplikacija. Alumni je član FONIS-a i bivši član upravnog odbora. Uživa u tome da drži radionice i učestvuje u procesu razmene znanja.',
    photo: predavacPlaceholder,
  },
  {
    title: 'Radionica 3',
    lecturer: 'Miloš Jolović',
    topic: 'Git',
    description:
      'Miloš Jolović je saradnik na Katedri za elektronsko poslovanje FON-a i doktorand na istom smeru. Programiranjem se aktivno bavi od 2020. godine, a posebno je usmeren na web razvoj i data science.',
    photo: predavacPlaceholder,
  },
  {
    title: 'Radionica 4',
    lecturer: 'Lazar Cvetković',
    topic: 'Soft skills',
    description:
      'Lazar je završio osnovne i master studije na FON-u, a sada radi kao junior softverski inženjer u Nordeusu. Osnivač je startapa Artemi, koji je osvojio prvo mesto na startap takmičenju u Austriji, predstavljajući Univerzitet u Beogradu.',
    photo: predavacPlaceholder,
  },
];
