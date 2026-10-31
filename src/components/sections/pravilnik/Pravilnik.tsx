import { lazy, Suspense, useRef, useState, type CSSProperties } from 'react';
import dusa1Img from '@/assets/pravilnik/dusa-1.png';
import dusa2Img from '@/assets/pravilnik/dusa-2.png';
import dusa3Img from '@/assets/pravilnik/dusa-3.png';
// Dugme kao Prijava na heroju (uglovi iz dugme-hero.png, bez natpisa), sire i nize; tekst ide preko.
import dugmeImg from '@/assets/pravilnik/dugme-siroko.png';
import logoGravuraImg from '@/assets/pravilnik/logo-gravura.png';
import naslovImg from '@/assets/pravilnik/naslov.png';
import rukaImg from '@/assets/pravilnik/ruka.png';
import spomenikImg from '@/assets/pravilnik/spomenik.png';
import './Pravilnik.scss';
import PravilnikPauk from './PravilnikPauk';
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

// Ceo pravilnik je PDF u public/; dugme na spomeniku ga otvara u pregledu na sajtu.
// Bez PDF-a (null) na spomeniku pise "Pravilnik uskoro" (bez linka).
const PRAVILNIK_PDF_URL: string | null = '/pravilnik.pdf';

// Pregled (react-pdf + pdf.js) se ucitava tek kad zatreba, da ne uvecava pocetno ucitavanje sajta.
// Kad se mis/prst priblizi dugmetu, kod i PDF krenu da se ucitavaju unapred, pa se pregled otvori brze.
// Dok PDF-a nema (null), pregled se uopste ne pakuje u build (nema pdf.js ni workera u dist/).
const loadPravilnikPdf = () => (PRAVILNIK_PDF_URL ? import('./PravilnikPdf') : Promise.reject(new Error('Nema pravilnika')));
const PravilnikPdf = lazy(loadPravilnikPdf);
let isPdfPrefetched = false;
const prefetchPdf = (url: string) => {
  if (isPdfPrefetched) return;
  isPdfPrefetched = true;
  void loadPravilnikPdf();
  void fetch(url).catch(() => {});
};

const Pravilnik = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  // Duse mogu da se prevuku bilo gde unutar platna (i dalje lebde).
  const souls = useSoulDrag(SOULS.length, canvasRef);
  const [grabCount, setGrabCount] = useState<number>(0);
  const [isPdfOpen, setIsPdfOpen] = useState<boolean>(false);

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

        {/* Pauk visi sa naslova; klik na njega je Spider-Man easter egg (pusti temu). */}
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

        <div className="pravilnik-stone">
          <img className="pravilnik-stone-img" src={spomenikImg} alt="" draggable={false} />
          {/* Logo uklesan u sredinu kamena (u sivoj boji kamena), ispod njega dugme za PDF. */}
          <img className="pravilnik-stone-logo" src={logoGravuraImg} alt="" draggable={false} />
          {PRAVILNIK_PDF_URL ? (
            // Link ostaje pravi (otvara PDF u novom tabu na srednji klik / bez JS), a obican klik otvara pregled.
            <a
              className="pravilnik-stone-link"
              href={PRAVILNIK_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              onPointerEnter={() => prefetchPdf(PRAVILNIK_PDF_URL)}
              onFocus={() => prefetchPdf(PRAVILNIK_PDF_URL)}
              onTouchStart={() => prefetchPdf(PRAVILNIK_PDF_URL)}
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                setIsPdfOpen(true);
              }}
            >
              <img className="pravilnik-stone-link-img" src={dugmeImg} alt="" draggable={false} />
              <span className="pravilnik-stone-link-text">Preuzmi pravilnik</span>
            </a>
          ) : (
            <span className="pravilnik-stone-link pravilnik-stone-link--soon">Pravilnik uskoro</span>
          )}
        </div>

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

      {isPdfOpen && PRAVILNIK_PDF_URL && (
        <Suspense fallback={null}>
          <PravilnikPdf url={PRAVILNIK_PDF_URL} onClose={() => setIsPdfOpen(false)} />
        </Suspense>
      )}
    </section>
  );
};

export default Pravilnik;
