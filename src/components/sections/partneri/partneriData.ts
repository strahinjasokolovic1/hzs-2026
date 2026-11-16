import avalaZadrugaLogo from '@/assets/partneri/avala-zadruga-logo.png';
import beoCommunityLogo from '@/assets/partneri/beo-community-logo.png';
import boardGamePubLogo from '@/assets/partneri/board-game-pub-logo.png';
import drugaKragujevackaGimnazijaLogo from '@/assets/partneri/druga-kragujevacka-gimnazija-logo.png';
import etsParacinLogo from '@/assets/partneri/ets-paracin-logo.png';
import fonLogo from '@/assets/partneri/fon-logo.png';
import gimnazijaBajinaBastaLogo from '@/assets/partneri/gimnazija-bajina-basta-logo.png';
import gimnazijaObrenovacLogo from '@/assets/partneri/gimnazija-obrenovac-logo.png';
import godisnjiLabel from '@/assets/partneri/godisnji.svg';
import iHateQuizLogo from '@/assets/partneri/i-hate-quiz-logo.png';
import infostudLogo from '@/assets/partneri/infostud-logo.png';
import lupaVestiLogo from '@/assets/partneri/lupa-vesti-logo.png';
import marvoLogo from '@/assets/partneri/marvo-logo.png';
import medijskiLabel from '@/assets/partneri/medijski.svg';
import n2Logo from '@/assets/partneri/n2-logo.png';
import pabKvizLogo from '@/assets/partneri/pab-kviz-8x8-logo.png';
import parlamentDrugeKragujevackeLogo from '@/assets/partneri/parlament-druge-kragujevacke-logo.png';
import parlamentViGimnazijeLogo from '@/assets/partneri/parlament-vi-gimnazije-logo.png';
import petljaLogo from '@/assets/partneri/petlja-logo.svg';
import rapsodyLogo from '@/assets/partneri/rapsody-logo.png';
import robniLabel from '@/assets/partneri/robni.svg';
import techXLifestyleLogo from '@/assets/partneri/tech-x-lifestyle-logo.png';
import tragacZadrugaLogo from '@/assets/partneri/tragac-zadruga-logo.png';
import tvrdjavaGimnazijaLogo from '@/assets/partneri/tvrdjava-gimnazija-logo.png';
import wargamingLogo from '@/assets/partneri/wargaming-logo.png';

export interface Partner {
  name: string;
  logo: string;
  // Sajt partnera: tank vodi na njega, a pri prelasku misem pokaze se kartica sa linkom.
  url?: string;
  // Logo za karticu, ako se razlikuje od loga u tanku.
  previewLogo?: string;
}

export interface PartnerCategory {
  id: 'robni' | 'godisnji' | 'medijski';
  title: string;
  label: string;
  partners: Partner[];
}

// Dok je lista prazna, na traci su prazni tankovi.
// Logo ide u src/assets/partneri/, npr. { name: 'Ime', logo: imeLogo, url: 'https://...' }.
// Redosled na stranici: godisnji, robni, medijski.
export const PARTNER_CATEGORIES: PartnerCategory[] = [
  {
    id: 'godisnji',
    title: 'Godišnji',
    label: godisnjiLabel,
    partners: [
      { name: 'FON', logo: fonLogo, url: 'https://fon.bg.ac.rs' },
      { name: 'Wargaming', logo: wargamingLogo, url: 'https://wargaming.com' },
      { name: 'Rapsody', logo: rapsodyLogo, url: 'https://www.rapsodytravel.rs' },
    ],
  },
  { id: 'robni', title: 'Robni', label: robniLabel, partners: [] },
  {
    id: 'medijski',
    title: 'Medijski',
    label: medijskiLabel,
    // Logoi su kropovani tesno oko znaka, sa providnom pozadinom (plavi logoi sa belim slovima
    // zadrzavaju svoju plavu plocicu/krug).
    partners: [
      { name: 'Tech X Lifestyle', logo: techXLifestyleLogo, url: 'https://www.tech-lifestyle.com' },
      { name: 'Omladinska zadruga Avala', logo: avalaZadrugaLogo, url: 'https://ozavala.co.rs' },
      { name: 'I Hate Quiz', logo: iHateQuizLogo, url: 'https://www.ihatequiz.com' },
      { name: 'Board Game Pub', logo: boardGamePubLogo, url: 'https://www.instagram.com/3dboardgamepub/' },
      { name: 'Pab kviz 8x8', logo: pabKvizLogo, url: 'https://pabkviz8x8.com' },
      {
        name: 'Učenički parlament Šeste beogradske gimnazije',
        logo: parlamentViGimnazijeLogo,
        url: 'https://www.instagram.com/parlament_seste/',
      },
      { name: 'Druga kragujevačka gimnazija', logo: drugaKragujevackaGimnazijaLogo, url: 'https://drugagimnazija.edu.rs' },
      {
        name: 'Učenički parlament Druge kragujevačke gimnazije',
        logo: parlamentDrugeKragujevackeLogo,
        url: 'https://www.instagram.com/parlamentdkg/',
      },
      { name: 'Gimnazija u Obrenovcu', logo: gimnazijaObrenovacLogo, url: 'https://www.gimnazijauobrenovcu.edu.rs' },
      { name: 'Gimnazija „Josif Pančić” Bajina Bašta', logo: gimnazijaBajinaBastaLogo, url: 'https://gimnazijabb.edu.rs' },
      { name: 'Ekonomsko-trgovinska škola Paraćin', logo: etsParacinLogo, url: 'https://ekonomskaparacin.edu.rs' },
      { name: 'Infostud', logo: infostudLogo, url: 'https://www.infostud.com' },
      { name: 'Petlja', logo: petljaLogo, url: 'https://petlja.org' },
      { name: 'Marvo', logo: marvoLogo, url: 'https://marvo-tech.com' },
      { name: 'Privatna gimnazija Tvrđava', logo: tvrdjavaGimnazijaLogo, url: 'https://gimnazijatvrdjava.edu.rs' },
      { name: 'N2', logo: n2Logo, url: 'https://n2.rs' },
      { name: 'Studentsko-omladinska zadruga Tragač', logo: tragacZadrugaLogo, url: 'https://oztragac.com' },
      { name: 'Omladinska zadruga Beo Community', logo: beoCommunityLogo, url: 'https://beocommunity.rs' },
      { name: 'Lupa vesti', logo: lupaVestiLogo, url: 'https://www.instagram.com/lupa.vesti_0.0/' },
    ],
  },
];
