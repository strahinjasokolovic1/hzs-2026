import { useState, type CSSProperties } from 'react';
import desnaStrelicaImg from '@/assets/tim/desna_strelica.png';
import imePozadinaImg from '@/assets/tim/ime_pozadina.png';
import koordinatorTimaImg from '@/assets/tim/koordinator-tima.svg';
import levaStrelicaImg from '@/assets/tim/leva_strelica.png';
import naslovMaliImg from '@/assets/tim/naslov_mali-bez-kapljica.png';
import naslovVelikiImg from '@/assets/tim/naslov_veliki-bez-kapljica.png';
// Ram iz Figme, prosiren po sirini (ponovljen ravan deo), da otvor bude 3:2 kao fotografije timova.
import ramImg from '@/assets/tim/ram-siri.png';
import tvImg from '@/assets/tim/tv.png';
import './Tim.scss';
import { ORG_TEAMS } from './timData';

// Kapljice ispod slova naslova (u % slike naslova), svaka svojim ritmom. Naslovi su bez odvojenih
// statičnih kapljica (-bez-kapljica.png), jer se kapljice sada otkidaju i padaju.
const TITLE_DROPS_DESKTOP = [
  { left: 10.42, top: 87.5, duration: 5.2, delay: 2.2 },
  { left: 19.44, top: 75.0, duration: 6.4, delay: 0.4 },
  { left: 28.47, top: 75.0, duration: 4.6, delay: 4.1 },
  { left: 38.19, top: 81.25, duration: 7, delay: 1.2 },
  { left: 45.83, top: 68.75, duration: 5.8, delay: 3.8 },
  { left: 54.86, top: 75.0, duration: 4.9, delay: 2.9 },
  { left: 64.58, top: 75.0, duration: 6.7, delay: 0.9 },
  { left: 70.14, top: 68.75, duration: 5.5, delay: 5 },
  { left: 81.94, top: 75.0, duration: 6.1, delay: 0.1 },
  { left: 90.28, top: 81.25, duration: 4.4, delay: 1.7 },
];

const TITLE_DROPS_MOBILE = [
  { left: 8.6, top: 47.15, duration: 5.2, delay: 5 },
  { left: 21.44, top: 40.65, duration: 6.4, delay: 0.1 },
  { left: 37.23, top: 40.65, duration: 4.6, delay: 1.7 },
  { left: 48.09, top: 43.9, duration: 7, delay: 3.4 },
  { left: 61.91, top: 43.9, duration: 5.8, delay: 2.2 },
  { left: 77.71, top: 40.65, duration: 4.9, delay: 0.4 },
  { left: 93.5, top: 37.4, duration: 6.7, delay: 4.1 },
  { left: 42.17, top: 93.5, duration: 5.5, delay: 1.2 },
  { left: 49.08, top: 90.24, duration: 6.1, delay: 3.8 },
  { left: 55.99, top: 90.24, duration: 4.4, delay: 2.9 },
  { left: 60.92, top: 93.5, duration: 5.9, delay: 0.9 },
];

const Tim = () => {
  const [teamIndex, setTeamIndex] = useState<number>(0);
  // Broj promena tima: menja key elemenata, pa se animacija treperenja pokrene iznova.
  const [changeCount, setChangeCount] = useState<number>(0);
  const team = ORG_TEAMS[teamIndex];
  const flickerClass = changeCount > 0 ? 'tim-flicker' : '';

  const showTeam = (step: number) => {
    setTeamIndex((prev) => (prev + step + ORG_TEAMS.length) % ORG_TEAMS.length);
    setChangeCount((prev) => prev + 1);
  };

  return (
    <section id="tim" className="tim">
      <div className="tim-canvas">
        <img className="tim-title tim-title--desktop" src={naslovVelikiImg} alt="Organizacioni tim" draggable={false} />
        <img className="tim-title tim-title--mobile" src={naslovMaliImg} alt="Organizacioni tim" draggable={false} />
        <span className="tim-title tim-title--desktop tim-title-drops tim-title-drops--desktop" aria-hidden="true">
          {TITLE_DROPS_DESKTOP.map((drop, index) => (
            <span
              className="tim-title-drop"
              key={index}
              style={{ left: `${drop.left}%`, top: `${drop.top}%`, '--tim-drop-duration': `${drop.duration}s`, '--tim-drop-delay': `${drop.delay}s` } as CSSProperties}
            />
          ))}
        </span>
        <span className="tim-title tim-title--mobile tim-title-drops tim-title-drops--mobile" aria-hidden="true">
          {TITLE_DROPS_MOBILE.map((drop, index) => (
            <span
              className="tim-title-drop"
              key={index}
              style={{ left: `${drop.left}%`, top: `${drop.top}%`, '--tim-drop-duration': `${drop.duration}s`, '--tim-drop-delay': `${drop.delay}s` } as CSSProperties}
            />
          ))}
        </span>

        <p className={`tim-team-name ${flickerClass}`} key={`team-name-${changeCount}`} aria-live="polite">
          {team.name}
        </p>

        {/* Slike su iza TV-a i rama; okviri imaju providan "ekran" i seku sliku. */}
        {team.coordinatorPhoto ? (
          <img className="tim-coordinator-photo" src={team.coordinatorPhoto} alt={team.coordinator} draggable={false} />
        ) : (
          <span className="tim-no-signal tim-static--tv" aria-hidden="true" />
        )}
        {/* TV "sneg" pri promeni tima: ispod okvira, preko slike. */}
        {changeCount > 0 && (
          <span className="tim-static tim-static--tv" key={`tv-static-${changeCount}`} aria-hidden="true" />
        )}
        <img className="tim-tv" src={tvImg} alt="" draggable={false} />
        <img className="tim-name-bg" src={imePozadinaImg} alt="" draggable={false} />
        <p className={`tim-coordinator-name ${flickerClass}`} key={`coordinator-name-${changeCount}`}>
          {team.coordinator}
        </p>
        <img className="tim-coordinator-label" src={koordinatorTimaImg} alt="Koordinator tima" draggable={false} />

        {team.teamPhoto ? (
          <img className="tim-team-photo" src={team.teamPhoto} alt={team.name} draggable={false} />
        ) : (
          <span className="tim-no-signal tim-static--frame" aria-hidden="true" />
        )}
        {changeCount > 0 && (
          <span className="tim-static tim-static--frame" key={`frame-static-${changeCount}`} aria-hidden="true" />
        )}
        <img className="tim-frame" src={ramImg} alt="" draggable={false} />

        <button type="button" className="tim-arrow tim-arrow--left" onClick={() => showTeam(-1)} aria-label="Prethodni tim">
          <img className="tim-arrow-img" src={levaStrelicaImg} alt="" draggable={false} />
        </button>
        <button type="button" className="tim-arrow tim-arrow--right" onClick={() => showTeam(1)} aria-label="Sledeći tim">
          <img className="tim-arrow-img" src={desnaStrelicaImg} alt="" draggable={false} />
        </button>
      </div>
    </section>
  );
};

export default Tim;
