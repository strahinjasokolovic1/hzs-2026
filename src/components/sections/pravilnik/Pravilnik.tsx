import { useEffect, useState, type CSSProperties } from 'react';
import dusa1Img from '@/assets/pravilnik/dusa-1.png';
import dusa2Img from '@/assets/pravilnik/dusa-2.png';
import dusa3Img from '@/assets/pravilnik/dusa-3.png';
import naslovImg from '@/assets/pravilnik/naslov.png';
import rukaImg from '@/assets/pravilnik/ruka.png';
import spomenikImg from '@/assets/pravilnik/spomenik.png';
import strelicaDesnaImg from '@/assets/pravilnik/strelica-desna.png';
import strelicaLevaImg from '@/assets/pravilnik/strelica-leva.png';
import './Pravilnik.scss';
import { RULE_PAGES } from './pravilnikData';

// Duse (zelene mrlje) iz Figme; pozicija i velicina su u Pravilnik.scss (.pravilnik-dusa--<n>).
// Na telefonu se vide samo duse 4 i 5.
const SOULS = [dusa1Img, dusa2Img, dusa2Img, dusa1Img, dusa3Img];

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
    <section id="pravilnik" className="pravilnik">
      <span className="pravilnik-fog pravilnik-fog--back" aria-hidden="true" />

      <div className="pravilnik-canvas">
        <img className="pravilnik-title" src={naslovImg} alt="Pravilnik" draggable={false} />

        {SOULS.map((soul, index) => (
          <span className={`pravilnik-dusa pravilnik-dusa--${index + 1}`} key={index} aria-hidden="true">
            <img className="pravilnik-dusa-img" src={soul} alt="" draggable={false} />
          </span>
        ))}

        <div
          className={`pravilnik-stone ${changeCount > 0 ? 'pravilnik-stone--shake' : ''}`}
          key={`stone-${changeCount}`}
        >
          <img className="pravilnik-stone-img" src={spomenikImg} alt="" draggable={false} />

          <div className="pravilnik-text" aria-live="polite">
            <h3 className="pravilnik-text-title">{page.title}</h3>
            <p className="pravilnik-text-body">{page.text}</p>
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
