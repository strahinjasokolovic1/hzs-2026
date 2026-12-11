import predavacBackend from '@/assets/radionice/predavac-backend.webp';
import predavacFrontend from '@/assets/radionice/predavac-frontend.webp';
import predavacGit from '@/assets/radionice/predavac-git.webp';
import predavacSoftSkills from '@/assets/radionice/predavac-soft-skills.webp';

export interface Workshop {
  title: string;
  lecturer: string;
  description: string;
  photo: string;
}

// Slike su isecene na slot u okviru prozora (192 x 172, sacuvane 2x).
// Redosled odredjuje boju kapsule i plocice (1 zelena, 2 magenta, 3 ljubicasta, 4 tamno zelena).
export const WORKSHOPS: Workshop[] = [
  {
    title: 'Backend',
    lecturer: 'Luka Mrdak',
    description:
      'Luka je softverski inženjer sa višegodišnjim iskustvom sa razvojem backend i infrastrukture skalabilnih aplikacija koja se oslanjaju na cloud platforme. Oblasti u kojima je radio su backendi za igre, konkretno TopEleven, igra sa oko milion igrača svakog dana, kao i softveri za video konferencije i medicinske analize.',
    photo: predavacBackend,
  },
  {
    title: 'Frontend',
    lecturer: 'Marko Nenadović',
    description:
      'Student treće godine na FON-u, freelance web developer i dizajner sa izraženom strašću prema radu sa savremenim IT tehnologijama. Kroz samostalne projekte i klijentski rad spaja funkcionalan kod i čist, moderan dizajn u celovita digitalna rešenja. Voli da uči nove alate, rešava konkretne tehničke izazove i prati trendove koji oblikuju IT industriju.',
    photo: predavacFrontend,
  },
  {
    title: 'Git',
    lecturer: 'Vuk Stanišić',
    description:
      'Vuk je Full-Stack developer u Raiffeisen banci i pasionirani mentor. Veruje u nesebično deljenje znanja, od tehničkih veština do soft skills-a, sa mladim developerima. Uživa u konstruktivnim diskusijama o novim tehnologijama i pravcu razvoja IT industrije. Kao redovan član tima za gostovanja na fakultetima i govornik na konferencijama, sa entuzijazmom inspiriše buduće kolege.',
    photo: predavacGit,
  },
  {
    title: 'Soft skills',
    lecturer: 'Ognjen Milićević',
    description:
      'Ognjen radi na Nordeusovoj novoj akcionoj fudbalskoj igri – Top Goal. Kao product manager, radi sa timom kako bi pronašli najvažnije korisničke probleme, a potom i najbolja rešenja u kontekstu tehnološki složenog proizvoda. U njegovom svakodnevnom poslu, prezentovanje ima ključnu ulogu i vrlo rado deli svoja iskustva sa drugima.',
    photo: predavacSoftSkills,
  },
];
