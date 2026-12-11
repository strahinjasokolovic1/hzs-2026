import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import kapsula1Img from '@/assets/radionice/kapsula-1-osnova.png';
import kapsula1MrljeImg from '@/assets/radionice/kapsula-1-mrlje.png';
import kapsula1NapuklaImg from '@/assets/radionice/kapsula-1-napukla.png';
import kapsula2Img from '@/assets/radionice/kapsula-2-osnova.png';
import kapsula2MrljeImg from '@/assets/radionice/kapsula-2-mrlje.png';
import kapsula2NapuklaImg from '@/assets/radionice/kapsula-2-napukla.png';
import kapsula3Img from '@/assets/radionice/kapsula-3-osnova.png';
import kapsula3MrljeImg from '@/assets/radionice/kapsula-3-mrlje.png';
import kapsula3NapuklaImg from '@/assets/radionice/kapsula-3-napukla.png';
import kapsula4Img from '@/assets/radionice/kapsula-4-osnova.png';
import kapsula4MrljeImg from '@/assets/radionice/kapsula-4-mrlje.png';
import kapsula4NapuklaImg from '@/assets/radionice/kapsula-4-napukla.png';
import naslovImg from '@/assets/radionice/naslov.png';
import plocica1Img from '@/assets/radionice/plocica-1.png';
import plocica2Img from '@/assets/radionice/plocica-2.png';
import plocica3Img from '@/assets/radionice/plocica-3.png';
import plocica4Img from '@/assets/radionice/plocica-4.png';
import prozorDesktop1Img from '@/assets/radionice/prozor-desktop-1.png';
import prozorDesktop2Img from '@/assets/radionice/prozor-desktop-2.png';
import prozorDesktop3Img from '@/assets/radionice/prozor-desktop-3.png';
import prozorDesktop4Img from '@/assets/radionice/prozor-desktop-4.png';
import prozorMobilni1Img from '@/assets/radionice/prozor-mobilni-1.png';
import prozorMobilni2Img from '@/assets/radionice/prozor-mobilni-2.png';
import prozorMobilni3Img from '@/assets/radionice/prozor-mobilni-3.png';
import prozorMobilni4Img from '@/assets/radionice/prozor-mobilni-4.png';
import zatvoriImg from '@/assets/radionice/zatvori.png';
import './Radionice.scss';
import { WORKSHOPS } from './radioniceData';

// Kapljice ispod slova naslova (u % slike naslova 770 x 150), svaka svojim ritmom.
const TITLE_DROPS = [
  { left: 0.0, top: 100.0, duration: 5.2, delay: 0.4 },
  { left: 14.29, top: 93.33, duration: 6.4, delay: 4.1 },
  { left: 27.27, top: 100.0, duration: 4.6, delay: 1.2 },
  { left: 45.45, top: 100.0, duration: 7, delay: 3.8 },
  { left: 57.14, top: 100.0, duration: 5.8, delay: 2.9 },
  { left: 70.13, top: 100.0, duration: 4.9, delay: 0.9 },
  { left: 83.12, top: 80.0, duration: 6.7, delay: 5 },
  { left: 98.7, top: 80.0, duration: 5.5, delay: 0.1 },
];

// Slike po redosledu radionica (boja kapsule i plocice).
// Kapsula je osnova (tecnost bez mrlja) + sloj svetlih mrlja koji pluta kroz tecnost.
const CAPSULES = [kapsula1Img, kapsula2Img, kapsula3Img, kapsula4Img];
const CAPSULE_SPECKS = [kapsula1MrljeImg, kapsula2MrljeImg, kapsula3MrljeImg, kapsula4MrljeImg];
const CRACKED_CAPSULES = [kapsula1NapuklaImg, kapsula2NapuklaImg, kapsula3NapuklaImg, kapsula4NapuklaImg];
const PLAQUES = [plocica1Img, plocica2Img, plocica3Img, plocica4Img];
// Okvir prozora je iste boje kao kapsula.
const FRAMES_DESKTOP = [prozorDesktop1Img, prozorDesktop2Img, prozorDesktop3Img, prozorDesktop4Img];
const FRAMES_MOBILE = [prozorMobilni1Img, prozorMobilni2Img, prozorMobilni3Img, prozorMobilni4Img];

// Tok klika: kapsula se trese (150 ms), napukne i prsnu kapljice (250 ms), pa se otvori prozor.
const BREAK_MS = 420;
// Zatvaranje: sadrzaj nestane, pa se prozor uvuce nazad u kapsulu.
const CLOSE_MS = 290;

const createRandom = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

const random = createRandom(77);

// "Nesto zeli napolje": na svakih 3-5 s jedna nasumicna cela kapsula se kratko trgne.
const NUDGE_MIN_MS = 3000;
const NUDGE_EXTRA_MS = 2000;

// Kapljice koje prsnu iz kapsule kad pukne (pravac u pikselima kapsule).
const DROPS = Array.from({ length: 10 }, (_, index) => {
  const angle = (index / 10) * Math.PI * 2 + random() * 0.4;
  const distance = 9 + random() * 7;
  return { x: Math.round(Math.cos(angle) * distance), y: Math.round(Math.sin(angle) * distance * 0.6) };
});

type Phase = 'idle' | 'breaking' | 'open' | 'closing';

const Radionice = () => {
  const [phase, setPhase] = useState<Phase>('idle');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [visited, setVisited] = useState<boolean[]>(() => WORKSHOPS.map(() => false));
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  // Da li je sekcija u ekranu (trzaj kapsula radi samo tada).
  const [isInView, setIsInView] = useState<boolean>(false);
  // Kapsula koja se trenutno trgne; count menja key, pa se animacija ponovi.
  const [nudge, setNudge] = useState<{ index: number; count: number }>({ index: -1, count: 0 });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => setIsInView(entries.some((entry) => entry.isIntersecting)));
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Nikad dve odjednom ni ista dvaput zaredom; ne dok se kapsula lomi ili je prozor otvoren.
  useEffect(() => {
    if (!isInView || phase !== 'idle') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const candidates = WORKSHOPS.map((_, i) => i).filter((i) => !visited[i] && i !== nudge.index);
    if (candidates.length === 0) return;
    const timeoutId = window.setTimeout(() => {
      const index = candidates[Math.floor(Math.random() * candidates.length)];
      setNudge((prev) => ({ index, count: prev.count + 1 }));
    }, NUDGE_MIN_MS + Math.random() * NUDGE_EXTRA_MS);
    return () => window.clearTimeout(timeoutId);
  }, [isInView, phase, visited, nudge]);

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
    if (phase !== 'open') return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) finishClosing();
    else setPhase('closing');
  };

  // Posle animacije zatvaranja prozor nestaje i kapsule se vracaju.
  const finishClosing = () => {
    const index = activeIndex;
    setPhase('idle');
    setActiveIndex(null);
    // Kad su sve kapsule pukle, pri izlasku iz poslednje se sve vrate u normalu.
    setVisited((prev) => (prev.every(Boolean) ? prev.map(() => false) : prev));
    // Fokus se vraca na radionicu koja je bila otvorena.
    if (index !== null) window.setTimeout(() => itemRefs.current[index]?.focus(), 0);
  };

  const onClosed = useEffectEvent(finishClosing);

  useEffect(() => {
    if (phase !== 'closing') return;
    const timeoutId = window.setTimeout(onClosed, CLOSE_MS);
    return () => window.clearTimeout(timeoutId);
  }, [phase]);

  const onEscape = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === 'Escape') closeWorkshop();
  });

  // Prozor izlazi iz kapsule koja je pukla: tacka iz koje se rasklapa je centar te kapsule.
  useLayoutEffect(() => {
    const modal = modalRef.current;
    const item = activeIndex !== null ? itemRefs.current[activeIndex] : null;
    if (phase !== 'open' || !modal || !item) return;
    const capsule = (item.querySelector('.radionice-capsule') ?? item).getBoundingClientRect();
    const parent = (modal.offsetParent ?? modal).getBoundingClientRect();
    const x = capsule.left + capsule.width / 2 - parent.left - modal.offsetLeft;
    const y = capsule.top + capsule.height / 2 - parent.top - modal.offsetTop;
    modal.style.transformOrigin = `${x}px ${y}px`;
  }, [phase, activeIndex]);

  // Otvoren prozor: stranica se pomeri da prozor bude na sredini ekrana (ako je visi od ekrana,
  // vrh prozora je na vrhu), fokus na X, a Esc zatvara.
  useEffect(() => {
    if (phase !== 'open') return;
    const modal = modalRef.current;
    if (modal) {
      // offsetTop/offsetHeight ne zavise od animacije otvaranja (transform).
      let top = 0;
      for (let el: HTMLElement | null = modal; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
      const offset = Math.max(0, (window.innerHeight - modal.offsetHeight) / 2);
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: Math.max(0, top - offset), behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    closeRef.current?.focus({ preventScroll: true });
    document.addEventListener('keydown', onEscape);
    return () => document.removeEventListener('keydown', onEscape);
  }, [phase]);

  const active = activeIndex !== null ? WORKSHOPS[activeIndex] : null;
  const isModalShown = phase === 'open' || phase === 'closing';

  // Dok je prozor otvoren stranica se i dalje skroluje (prozor je deo stranice, ne fiksan sloj).
  useEffect(() => {
    if (!isModalShown) return;
    const root = document.documentElement;
    // Navbar sakriva burger dugme dok je prozor otvoren (vidi Navbar.scss).
    root.dataset.radioniceModal = 'open';
    return () => {
      delete root.dataset.radioniceModal;
    };
  }, [isModalShown]);

  return (
    <section id="radionice" className={`radionice ${activeIndex !== null ? 'radionice--open' : ''}`} ref={sectionRef}>
      <div className="radionice-canvas">
        <img className="radionice-title" src={naslovImg} alt="Radionice" draggable={false} />
        <span className="radionice-title radionice-title-drops" aria-hidden="true">
          {TITLE_DROPS.map((drop, index) => (
            <span
              className="radionice-title-drop"
              key={index}
              style={{ left: `${drop.left}%`, top: `${drop.top}%`, '--radionice-drop-duration': `${drop.duration}s`, '--radionice-drop-delay': `${drop.delay}s` } as CSSProperties}
            />
          ))}
        </span>

        <ul className={`radionice-grid ${isModalShown ? 'radionice-grid--hidden' : ''}`} inert={isModalShown}>
          {WORKSHOPS.map((workshop, index) => {
            const isBreaking = phase === 'breaking' && activeIndex === index;
            const isNudged = !isBreaking && nudge.index === index;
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
                    className={`radionice-capsule ${isBreaking ? 'radionice-capsule--shake' : ''} ${isNudged ? 'radionice-capsule--nudge' : ''} ${visited[index] ? 'radionice-capsule--visited' : ''}`}
                    key={`capsule-${index}-${isBreaking}-${isNudged ? nudge.count : 0}`}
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
                    {/* Svetle mrlje plutaju kroz tecnost (ispod napukle kapsule). */}
                    <span className="radionice-liquid" aria-hidden="true">
                      <span className="radionice-liquid-specks" style={{ backgroundImage: `url(${CAPSULE_SPECKS[index]})` }} />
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

        {isModalShown && active && (
          <>
            {/* Klik van prozora zatvara radionicu. */}
            <div className="radionice-backdrop" onClick={closeWorkshop} aria-hidden="true" />
            <div
              className={`radionice-modal radionice-modal--${(activeIndex ?? 0) + 1} ${phase === 'closing' ? 'radionice-modal--closing' : ''}`}
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="radionice-modal-title"
            >
              <img className="radionice-modal-frame radionice-modal-frame--desktop" src={FRAMES_DESKTOP[activeIndex ?? 0]} alt="" draggable={false} />
              <img className="radionice-modal-frame radionice-modal-frame--mobile" src={FRAMES_MOBILE[activeIndex ?? 0]} alt="" draggable={false} />

              <h3 className="radionice-modal-title" id="radionice-modal-title">
                {active.title}
              </h3>
              <span className="radionice-modal-photo">
                <img src={active.photo} alt={active.lecturer} draggable={false} />
              </span>
              <p className="radionice-modal-lecturer">
                <span>{active.lecturer}</span>
                <span>Predavač</span>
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
