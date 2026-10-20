import { useState } from 'react';
import desnaStrelicaImg from '@/assets/tim/desna_strelica.png';
import imePozadinaImg from '@/assets/tim/ime_pozadina.png';
import koordinatorTimaImg from '@/assets/tim/koordinator-tima.svg';
import levaStrelicaImg from '@/assets/tim/leva_strelica.png';
import naslovMaliImg from '@/assets/tim/naslov_mali.png';
import naslovVelikiImg from '@/assets/tim/naslov_veliki.png';
import ramImg from '@/assets/tim/ram.png';
import tvImg from '@/assets/tim/tv.png';
import './Tim.scss';
import { ORG_TEAMS } from './timData';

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

        <p className={`tim-team-name ${flickerClass}`} key={`team-name-${changeCount}`} aria-live="polite">
          {team.name}
        </p>

        {/* Slike su iza TV-a i rama; okviri imaju providan "ekran" i seku sliku. */}
        <img className="tim-coordinator-photo" src={team.coordinatorPhoto} alt={team.coordinator} draggable={false} />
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

        <img className="tim-team-photo" src={team.teamPhoto} alt={team.name} draggable={false} />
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
