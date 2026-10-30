import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import dusa1Img from '@/assets/pravilnik/dusa-1.png';
import dusa2Img from '@/assets/pravilnik/dusa-2.png';
import dusa3Img from '@/assets/pravilnik/dusa-3.png';
import naslovImg from '@/assets/pravilnik/naslov.png';
import rukaImg from '@/assets/pravilnik/ruka.png';
import spomenikImg from '@/assets/pravilnik/spomenik.png';
import strelicaDesnaImg from '@/assets/pravilnik/strelica-desna.png';
import strelicaLevaImg from '@/assets/pravilnik/strelica-leva.png';
import './Pravilnik.scss';
import PravilnikPauk from './PravilnikPauk';
import { RULE_PAGES } from './pravilnikData';
import { useSoulDrag } from './useSoulDrag';

// Kapljice ispod slova naslova (u % slike naslova 651 x 152), svaka svojim ritmom.
const TITLE_DROPS = [
  { left: 0.77, top: 92.76, duration: 5.2, delay: 0.4 },
  { left: 13.06, top: 79.61, duration: 6.4, delay: 4.1 },
  { left: 29.95, top: 79.61, duration: 4.6, delay: 1.2 },
  { left: 43.78, top: 73.03, duration: 7, delay: 3.8 },
  { left: 57.6, top: 73.03, duration: 5.8, delay: 2.9 },
  { left: 65.28, top: 79.61, duration: 4.9, delay: 0.9 },
  { left: 83.72, top: 73.03, duration: 6.7, delay: 5 },
  { left: 96.01, top: 92.76, duration: 5.5, delay: 0.1 },
];

// Duse (zelene mrlje) iz Figme; pozicija i velicina su u Pravilnik.scss (.pravilnik-dusa--<n>).
// Na telefonu se vide samo duse 4 i 5.
const SOULS = [dusa1Img, dusa2Img, dusa2Img, dusa1Img, dusa3Img];

// Strane duze od ovoliko znakova imaju malo sitniji tekst (vidi .pravilnik-text-body--long).
const LONG_PAGE_CHARS = 450;

// Raspadanje teksta pri promeni strane: tekst prekriju kamene "kocke" (mreza 11 x 15),
// pa se otkriju nasumicnim redom. Tekst se zameni kad su sve kocke na mestu.
const DUST_COLUMNS = 11;
const DUST_ROWS = 15;
const DUST_SWAP_MS = 200;
// Posle ovoliko ms su sve kocke nestale, pa se mreza uklanja iz DOM-a.
const DUST_DONE_MS = 420;

const createRandom = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

const random = createRandom(404);
const DUST_CELLS = Array.from({ length: DUST_COLUMNS * DUST_ROWS }, () => ({
  // Kocka se pojavi u prvih 180 ms, a nestane izmedju 220 i 380 ms.
  cover: Math.round(20 + random() * 160),
  uncover: Math.round(220 + random() * 160),
  dark: random() < 0.3,
}));

const Pravilnik = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  // Duse mogu da se prevuku bilo gde unutar platna (i dalje lebde).
  const souls = useSoulDrag(SOULS.length, canvasRef);
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [shownPageIndex, setShownPageIndex] = useState<number>(0);
  // Broj promena strane: menja key, pa se tresenje i raspadanje pokrenu iznova.
  const [changeCount, setChangeCount] = useState<number>(0);
  const [grabCount, setGrabCount] = useState<number>(0);
  const [isDusting, setIsDusting] = useState<boolean>(false);

  useEffect(() => {
    if (changeCount === 0) return;
    const swapId = window.setTimeout(() => setShownPageIndex(pageIndex), DUST_SWAP_MS);
    const doneId = window.setTimeout(() => setIsDusting(false), DUST_DONE_MS);
    return () => {
      window.clearTimeout(swapId);
      window.clearTimeout(doneId);
    };
  }, [pageIndex, changeCount]);

  const showPage = (step: number) => {
    setPageIndex((prev) => (prev + step + RULE_PAGES.length) % RULE_PAGES.length);
    setChangeCount((prev) => prev + 1);
    setIsDusting(true);
  };

  const page = RULE_PAGES[shownPageIndex];

  return (
    <section id="pravilnik" className="pravilnik" ref={sectionRef}>
      <span className="pravilnik-fog pravilnik-fog--back" aria-hidden="true" />

      <div className="pravilnik-canvas" ref={canvasRef}>
        <img className="pravilnik-title" src={naslovImg} alt="Pravilnik" draggable={false} />
        <span className="pravilnik-title pravilnik-title-drops" aria-hidden="true">
          {TITLE_DROPS.map((drop, index) => (
            <span
              className="pravilnik-title-drop"
              key={index}
              style={{ left: `${drop.left}%`, top: `${drop.top}%`, '--pravilnik-drop-duration': `${drop.duration}s`, '--pravilnik-drop-delay': `${drop.delay}s` } as CSSProperties}
            />
          ))}
        </span>

        {/* Pauk visi sa naslova i nudi pravilnik (PDF) u oblacicu. */}
        <PravilnikPauk sectionRef={sectionRef} />

        {SOULS.map((soul, index) => (
          <span
            className={`pravilnik-dusa pravilnik-dusa--${index + 1} ${souls.draggingIndex === index ? 'pravilnik-dusa--dragging' : ''}`}
            style={
              {
                '--pravilnik-drag-x': souls.offsets[index].x,
                '--pravilnik-drag-y': souls.offsets[index].y,
              } as CSSProperties
            }
            key={index}
            aria-hidden="true"
            {...souls.handlers(index)}
          >
            <span className="pravilnik-dusa-float">
              <img className="pravilnik-dusa-img" src={soul} alt="" draggable={false} />
            </span>
          </span>
        ))}

        <div
          className={`pravilnik-stone ${changeCount > 0 ? 'pravilnik-stone--shake' : ''}`}
          key={`stone-${changeCount}`}
        >
          <img className="pravilnik-stone-img" src={spomenikImg} alt="" draggable={false} />

          <div className={`pravilnik-text ${page.length > 1 ? 'pravilnik-text--multi' : ''}`} aria-live="polite">
            {/* Na jednoj strani moze biti vise kratkih clanova, jedan ispod drugog. */}
            {page.map((article, index) => (
              <Fragment key={article.title}>
                <h3 className={`pravilnik-text-title ${index > 0 ? 'pravilnik-text-title--next' : ''}`}>{article.title}</h3>
                <p className={`pravilnik-text-body ${article.text.length > LONG_PAGE_CHARS ? 'pravilnik-text-body--long' : ''}`}>
                  {article.text}
                </p>
              </Fragment>
            ))}
            {isDusting && (
              <div className="pravilnik-dust" aria-hidden="true">
                {DUST_CELLS.map((cell, index) => (
                  <span
                    className={`pravilnik-dust-cell ${cell.dark ? 'pravilnik-dust-cell--dark' : ''}`}
                    style={
                      {
                        '--pravilnik-dust-cover': `${cell.cover}ms`,
                        '--pravilnik-dust-uncover': `${cell.uncover}ms`,
                      } as CSSProperties
                    }
                    key={index}
                  />
                ))}
              </div>
            )}
          </div>

          <p className="pravilnik-page-number">
            {pageIndex + 1} / {RULE_PAGES.length}
          </p>
        </div>

        <button type="button" className="pravilnik-arrow pravilnik-arrow--left" onClick={() => showPage(-1)} aria-label="Prethodna strana">
          <img className="pravilnik-arrow-img" src={strelicaLevaImg} alt="" draggable={false} />
        </button>
        <button type="button" className="pravilnik-arrow pravilnik-arrow--right" onClick={() => showPage(1)} aria-label="Sledeća strana">
          <img className="pravilnik-arrow-img" src={strelicaDesnaImg} alt="" draggable={false} />
        </button>

        <button
          type="button"
          className="pravilnik-hand"
          onClick={() => setGrabCount((prev) => prev + 1)}
          aria-label="Ruka zombija"
        >
          <span
            className={`pravilnik-hand-grab ${grabCount > 0 ? 'pravilnik-hand-grab--active' : ''}`}
            key={`grab-${grabCount}`}
          >
            <img className="pravilnik-hand-img" src={rukaImg} alt="" draggable={false} />
          </span>
        </button>
      </div>

      <span className="pravilnik-fog pravilnik-fog--front" aria-hidden="true" />
    </section>
  );
};

export default Pravilnik;
