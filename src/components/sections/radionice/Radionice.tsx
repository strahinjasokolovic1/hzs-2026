import { useEffect, useEffectEvent, useRef, useState, type CSSProperties } from 'react';
import kapsula1Img from '@/assets/radionice/kapsula-1.png';
import kapsula1NapuklaImg from '@/assets/radionice/kapsula-1-napukla.png';
import kapsula2Img from '@/assets/radionice/kapsula-2.png';
import kapsula2NapuklaImg from '@/assets/radionice/kapsula-2-napukla.png';
import kapsula3Img from '@/assets/radionice/kapsula-3.png';
import kapsula3NapuklaImg from '@/assets/radionice/kapsula-3-napukla.png';
import kapsula4Img from '@/assets/radionice/kapsula-4.png';
import kapsula4NapuklaImg from '@/assets/radionice/kapsula-4-napukla.png';
import naslovImg from '@/assets/radionice/naslov.png';
import plocica1Img from '@/assets/radionice/plocica-1.png';
import plocica2Img from '@/assets/radionice/plocica-2.png';
import plocica3Img from '@/assets/radionice/plocica-3.png';
import plocica4Img from '@/assets/radionice/plocica-4.png';
import prozorDesktopImg from '@/assets/radionice/prozor-desktop.png';
import prozorMobilniImg from '@/assets/radionice/prozor-mobilni.png';
import zatvoriImg from '@/assets/radionice/zatvori.png';
import './Radionice.scss';
import { WORKSHOPS } from './radioniceData';

// Slike po redosledu radionica (boja kapsule i plocice).
const CAPSULES = [kapsula1Img, kapsula2Img, kapsula3Img, kapsula4Img];
const CRACKED_CAPSULES = [kapsula1NapuklaImg, kapsula2NapuklaImg, kapsula3NapuklaImg, kapsula4NapuklaImg];
const PLAQUES = [plocica1Img, plocica2Img, plocica3Img, plocica4Img];

// Tok klika: kapsula se trese (150 ms), napukne i prsnu kapljice (250 ms), pa se otvori prozor.
const BREAK_MS = 420;

const createRandom = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

const random = createRandom(77);

// Mehurici u tecnosti kapsule: tecnost je kolone 9-29, redovi 3-15 mreze kapsule (36 x 18 piksela).
const BUBBLES = Array.from({ length: 5 }, () => {
  const duration = 1.6 + random() * 1.6;
  return { column: Math.floor(random() * 21), duration, delay: -random() * duration };
});

// Kapljice koje prsnu iz kapsule kad pukne (pravac u pikselima kapsule).
const DROPS = Array.from({ length: 10 }, (_, index) => {
  const angle = (index / 10) * Math.PI * 2 + random() * 0.4;
  const distance = 9 + random() * 7;
  return { x: Math.round(Math.cos(angle) * distance), y: Math.round(Math.sin(angle) * distance * 0.6) };
});

type Phase = 'idle' | 'breaking' | 'open';

const Radionice = () => {
  const [phase, setPhase] = useState<Phase>('idle');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [visited, setVisited] = useState<boolean[]>(() => WORKSHOPS.map(() => false));
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Kapsula puca, pa se otvara prozor.
  useEffect(() => {
    if (phase !== 'breaking') return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeoutId = window.setTimeout(() => setPhase('open'), reduceMotion ? 0 : BREAK_MS);
    return () => window.clearTimeout(timeoutId);
  }, [phase]);


  const openWorkshop = (index: number) => {
    if (phase !== 'idle') return;
    setActiveIndex(index);
    setVisited((prev) => prev.map((value, i) => value || i === index));
    setPhase('breaking');
  };

  const closeWorkshop = () => {
    const index = activeIndex;
    setPhase('idle');
    setActiveIndex(null);
    // Kad su sve kapsule pukle, pri izlasku iz poslednje se sve vrate u normalu.
    setVisited((prev) => (prev.every(Boolean) ? prev.map(() => false) : prev));
    // Fokus se vraca na radionicu koja je bila otvorena.
    if (index !== null) window.setTimeout(() => itemRefs.current[index]?.focus(), 0);
  };

  const onEscape = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === 'Escape') closeWorkshop();
  });

  // Otvoren prozor: fokus na X, a Esc zatvara.
  useEffect(() => {
    if (phase !== 'open') return;
    closeRef.current?.focus();
    document.addEventListener('keydown', onEscape);
    return () => document.removeEventListener('keydown', onEscape);
  }, [phase]);

  const active = activeIndex !== null ? WORKSHOPS[activeIndex] : null;

  return (
    <section id="radionice" className={`radionice ${activeIndex !== null ? 'radionice--open' : ''}`}>
      <div className="radionice-canvas">
        <img className="radionice-title" src={naslovImg} alt="Radionice" draggable={false} />

        <ul className={`radionice-grid ${phase === 'open' ? 'radionice-grid--hidden' : ''}`} inert={phase === 'open'}>
          {WORKSHOPS.map((workshop, index) => {
            const isBreaking = phase === 'breaking' && activeIndex === index;
            return (
              <li className={`radionice-item radionice-item--${index + 1}`} key={workshop.title}>
                <button
                  type="button"
                  className="radionice-item-button"
                  ref={(element) => {
                    itemRefs.current[index] = element;
                  }}
                  onClick={() => openWorkshop(index)}
                  aria-label={workshop.title}
                >
                  <span
                    className={`radionice-capsule ${isBreaking ? 'radionice-capsule--shake' : ''}`}
                    key={`capsule-${index}-${isBreaking}`}
                  >
                    <img className="radionice-capsule-img" src={CAPSULES[index]} alt="" draggable={false} />
                    {visited[index] && (
                      <img
                        className={`radionice-capsule-img radionice-capsule-cracked ${isBreaking ? 'radionice-capsule-cracked--breaking' : ''}`}
                        src={CRACKED_CAPSULES[index]}
                        alt=""
                        draggable={false}
                      />
                    )}
                    <span className="radionice-bubbles" aria-hidden="true">
                      {BUBBLES.map((bubble, bubbleIndex) => (
                        <span
                          className="radionice-bubble"
                          style={
                            {
                              '--radionice-bubble-column': bubble.column,
                              '--radionice-bubble-duration': `${bubble.duration.toFixed(2)}s`,
                              '--radionice-bubble-delay': `${(bubble.delay - index * 0.37).toFixed(2)}s`,
                            } as CSSProperties
                          }
                          key={bubbleIndex}
                        />
                      ))}
                    </span>
                    {isBreaking && (
                      <span className="radionice-drops" aria-hidden="true">
                        {DROPS.map((drop, dropIndex) => (
                          <span
                            className="radionice-drop"
                            style={{ '--radionice-drop-x': drop.x, '--radionice-drop-y': drop.y } as CSSProperties}
                            key={dropIndex}
                          />
                        ))}
                      </span>
                    )}
                  </span>

                  <span className="radionice-plaque">
                    <img className="radionice-plaque-img" src={PLAQUES[index]} alt="" draggable={false} />
                    <span className="radionice-plaque-label">{workshop.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {phase === 'open' && active && (
          <>
            {/* Klik van prozora zatvara radionicu. */}
            <div className="radionice-backdrop" onClick={closeWorkshop} aria-hidden="true" />
            <div
              className="radionice-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="radionice-modal-title"
            >
              <img className="radionice-modal-frame radionice-modal-frame--desktop" src={prozorDesktopImg} alt="" draggable={false} />
              <img className="radionice-modal-frame radionice-modal-frame--mobile" src={prozorMobilniImg} alt="" draggable={false} />

              <h3 className="radionice-modal-title" id="radionice-modal-title">
                {active.title}
              </h3>
              <span className="radionice-modal-photo">
                <img src={active.photo} alt={active.lecturer} draggable={false} />
              </span>
              <p className="radionice-modal-lecturer">
                <span>{active.lecturer}</span>
                <span>{active.topic}</span>
              </p>
              <p className="radionice-modal-description">{active.description}</p>

              <button type="button" className="radionice-modal-close" ref={closeRef} onClick={closeWorkshop} aria-label="Zatvori">
                <img src={zatvoriImg} alt="" draggable={false} />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Radionice;
