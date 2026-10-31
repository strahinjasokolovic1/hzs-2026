import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type CSSProperties } from "react";
import desnaStrelicaImg from "@/assets/pitanja/desna_strelica.png";
import levaStrelicaImg from "@/assets/pitanja/leva_strelica.png";
import naslovMaliImg from "@/assets/pitanja/naslov_mali.png";
import naslovVelikiImg from "@/assets/pitanja/naslov_veliki.png";
import "./Pitanja.scss";
import { observeVisibility } from "@/utils/observeVisibility";
import PitanjeBoca from "./PitanjeBoca";

// Kapljice ispod slova naslova (u % slike naslova), svaka svojim ritmom.
const TITLE_DROPS_DESKTOP = [
  { left: 29.86, top: 81.08, duration: 5.2, delay: 2.2 },
  { left: 37.05, top: 75.14, duration: 6.4, delay: 0.4 },
  { left: 44.24, top: 75.14, duration: 4.6, delay: 4.1 },
  { left: 48.23, top: 68.65, duration: 7, delay: 1.2 },
  { left: 57.01, top: 75.14, duration: 5.8, delay: 3.8 },
  { left: 62.6, top: 68.65, duration: 4.9, delay: 2.9 },
  { left: 68.99, top: 81.08, duration: 6.7, delay: 0.9 },
];

const TITLE_DROPS_MOBILE = [
  { left: 30.42, top: 81.44, duration: 5.2, delay: 5 },
  { left: 37.47, top: 75.26, duration: 6.4, delay: 0.1 },
  { left: 44.52, top: 75.26, duration: 4.6, delay: 1.7 },
  { left: 48.43, top: 69.07, duration: 7, delay: 3.4 },
  { left: 57.05, top: 75.26, duration: 5.8, delay: 2.2 },
  { left: 62.53, top: 69.07, duration: 4.9, delay: 0.4 },
  { left: 68.79, top: 81.44, duration: 6.7, delay: 4.1 },
];

const QUESTIONS: string[] = [
  "Koje TEHNOLOGIJE su dozvoljene za KORIŠĆENJE tokom hakatona?",
  "Da li postoje neka PRAVILA ILI OGRANIČENJA prilikom formiranja timova?",
  "Da li će takmičarima biti dodeljeni MENTORI tokom takmičenja?",
  "Kako se PRIJAVITI za učešće na HAKATONU?",
  "Da li je potrebno prethodno znanje iz ODREĐENE TEHNOLOGIJE?",
  "Kako se donosi odluka o POBEDNIKU takmičenja?",
];
const ANSWERS: string[] = [
  "Takmičari mogu koristiti tehnologije po izboru, internet i bilo koju dodatnu literaturu koja im može pomoći tokom takmičenja.",
  "Tim treba da ima tri ili četiri člana i svi učesnici moraju biti srednjoškolci iz Republike Srbije. Mogu biti različitih godišta i iz različitih škola.",
  "Svakom timu biće dodeljen stručni mentor koji će im pružati savete i sugestije, kako bi maksimalno iskoristili potencijal svojih ideja.",
  "Prijava se vrši putem sajta individualno ili timski gde će se od individualnih prijava naknadno formirati timovi. Nakon toga sledi onlajn IT test. Najbolje timove očekuju radionice, a domaći zadatak odlučuje o ulasku u finale.",
  "Za učešće je potrebno predznanje iz oblasti informacionih tehnologija, jer se u procesu selekcije testira znanje svakog člana tima pojedinačno.",
  "Svaki tim ima 10 minuta za prezentaciju svoje ideje i rešenja stručnom žiriju, nakon čega žiri postavlja dodatna pitanja u trajanju od 5 minuta. Nakon svih prezentacija, žiri proglašava pobednike takmičenja.",
];

// Traka se sama pomera: pola trake (jedan krug pitanja) za ovoliko sekundi.
const MARQUEE_LOOP_SECONDS = 28;
// Koliko piksela mis mora da se pomeri da bi se racunalo kao prevlacenje, a ne klik.
const DRAG_THRESHOLD = 5;

// Prelaz izmedju pitanja na telefonu: stara boca odlazi u smeru strelice, nova dolazi sa druge strane.
interface MobileSlide {
  from: number;
  dir: 1 | -1;
  id: number;
}

interface MarqueeDrag {
  pointerId: number;
  startX: number;
  startOffset: number;
  moved: boolean;
}

const Pitanja = () => {
  const [activeBottleKey, setActiveBottleKey] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isMobileBroken, setIsMobileBroken] = useState<boolean>(false);
  const [mobileSlide, setMobileSlide] = useState<MobileSlide | null>(null);
  // Broj promena pitanja: key nove boce, da se animacija dolaska pokrene i za isto pitanje.
  const [changeCount, setChangeCount] = useState<number>(0);

  // Klik na bocu je otvara; klik na vec otvorenu bocu je zatvara (klik na drugu otvara nju).
  const toggleBottle = (key: string) => {
    setActiveBottleKey((prev) => (prev === key ? null : key));
  };
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef<number>(0);
  const dragRef = useRef<MarqueeDrag | null>(null);
  const suppressClickRef = useRef<boolean>(false);
  const isPausedRef = useRef<boolean>(false);

  // Dok je neka boca otvorena, traka stoji (ali moze da se prevlaci).
  useEffect(() => {
    isPausedRef.current = activeBottleKey !== null;
  }, [activeBottleKey]);

  // Klik bilo gde van boce zatvara otvoreno pitanje (pa traka nastavlja).
  // Klik na drugu bocu otvara nju; klik posle prevlacenja se ovde ne vidi (zaustavljen u handleClickCapture).
  useEffect(() => {
    if (activeBottleKey === null && !isMobileBroken) return;

    const handleDocumentClick = (event: globalThis.MouseEvent) => {
      if (event.target instanceof Element && event.target.closest(".pitanje-boca-hitbox")) return;
      setActiveBottleKey(null);
      setIsMobileBroken(false);
    };

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, [activeBottleKey, isMobileBroken]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;
    let lastTime = performance.now();
    // Traka sadrzi pitanja dva puta, pa je pola trake jedan pun krug. Sirina se cita samo kad se
    // promeni (ResizeObserver), ne u svakom frejmu.
    let loopWidth = 0;
    // Dok traka nije na ekranu (ili je sakrivena, na telefonu), petlja ne radi nista.
    let isVisible = true;
    const measure = () => {
      loopWidth = trackRef.current ? trackRef.current.scrollWidth / 2 : 0;
    };
    measure();
    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(measure) : null;
    if (trackRef.current) resizeObserver?.observe(trackRef.current);
    const stopObserving = trackRef.current
      ? observeVisibility(trackRef.current, (visible) => {
          isVisible = visible;
        })
      : () => {};

    const tick = (now: number) => {
      const track = trackRef.current;
      if (track && isVisible) {
        const isAutoScrolling = !reduceMotion && !dragRef.current && !isPausedRef.current;
        if (isAutoScrolling && loopWidth > 0) {
          offsetRef.current -= (loopWidth / MARQUEE_LOOP_SECONDS) * ((now - lastTime) / 1000);
        }
        if (loopWidth > 0) {
          offsetRef.current = (((offsetRef.current % loopWidth) + loopWidth) % loopWidth) - loopWidth;
        }
        track.style.transform = `translateX(${offsetRef.current}px)`;
      }
      lastTime = now;
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      stopObserving();
    };
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: offsetRef.current,
      moved: false,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(deltaX) > DRAG_THRESHOLD) {
      drag.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
    }
    if (drag.moved) {
      offsetRef.current = drag.startOffset + deltaX;
    }
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (drag.moved) {
      // Klik koji sledi odmah posle prevlacenja ne sme da otvori bocu.
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }
    dragRef.current = null;
    setIsDragging(false);
  };

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    suppressClickRef.current = false;
    event.stopPropagation();
    event.preventDefault();
  };

  const changeQuestion = (dir: 1 | -1) => {
    setIsMobileBroken(false);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMobileSlide(reduceMotion ? null : { from: currentIndex, dir, id: Date.now() });
    setCurrentIndex((currentIndex + dir + QUESTIONS.length) % QUESTIONS.length);
    setChangeCount((prev) => prev + 1);
  };

  const handlePrev = () => changeQuestion(-1);
  const handleNext = () => changeQuestion(1);

  const slideSide = mobileSlide ? (mobileSlide.dir === 1 ? "next" : "prev") : null;

  return (
    <section id="pitanja" className="pitanja">
      <div className="pitanja-title-container">
        <img
          className="pitanja-title-img pitanja-title-img--desktop"
          src={naslovVelikiImg}
          alt="Pitanja"
          draggable={false}
        />
        <img
          className="pitanja-title-img pitanja-title-img--mobile"
          src={naslovMaliImg}
          alt="Pitanja"
          draggable={false}
        />
        <span className="pitanja-title-drops pitanja-title-drops--desktop" aria-hidden="true">
          {TITLE_DROPS_DESKTOP.map((drop, index) => (
            <span
              className="pitanja-title-drop"
              key={index}
              style={{ left: `${drop.left}%`, top: `${drop.top}%`, "--pitanja-drop-duration": `${drop.duration}s`, "--pitanja-drop-delay": `${drop.delay}s` } as CSSProperties}
            />
          ))}
        </span>
        <span className="pitanja-title-drops pitanja-title-drops--mobile" aria-hidden="true">
          {TITLE_DROPS_MOBILE.map((drop, index) => (
            <span
              className="pitanja-title-drop"
              key={index}
              style={{ left: `${drop.left}%`, top: `${drop.top}%`, "--pitanja-drop-duration": `${drop.duration}s`, "--pitanja-drop-delay": `${drop.delay}s` } as CSSProperties}
            />
          ))}
        </span>
      </div>

      <div
        className={`pitanja-marquee-container ${isDragging ? "pitanja-marquee-container--dragging" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onClickCapture={handleClickCapture}
      >
        <div className="pitanja-marquee-track" ref={trackRef}>
          {QUESTIONS.map((item, index) => {
            const key = `orig-${index}`;
            return (
              <div className="pitanja-marquee-item" key={key}>
                <PitanjeBoca
                  pitanje={item}
                  odgovor={ANSWERS[index]}
                  isBroken={activeBottleKey === key}
                  onClick={() => toggleBottle(key)}
                />
              </div>
            );
          })}

          {QUESTIONS.map((item, index) => {
            const key = `dup-${index}`;
            return (
              <div className="pitanja-marquee-item" key={key}>
                <PitanjeBoca
                  pitanje={item}
                  odgovor={ANSWERS[index]}
                  isBroken={activeBottleKey === key}
                  onClick={() => toggleBottle(key)}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="pitanja-mobile-slider">
        <div className="pitanja-mobile-bottle">
          <div
            className={`pitanja-mobile-card ${slideSide ? `pitanja-mobile-card--in-${slideSide}` : ""}`}
            key={`in-${changeCount}`}
            onAnimationEnd={(event) => {
              // Prelaz je gotov kad nova boca sleti (stara je do tada vec otisla).
              if (event.target === event.currentTarget && event.animationName === "pitanja-card-in") {
                setMobileSlide(null);
              }
            }}
          >
            <PitanjeBoca
              pitanje={QUESTIONS[currentIndex]}
              odgovor={ANSWERS[currentIndex]}
              isBroken={isMobileBroken}
              onClick={() => setIsMobileBroken((prev) => !prev)}
            />
          </div>
          {mobileSlide && (
            <div
              className={`pitanja-mobile-card pitanja-mobile-card--out pitanja-mobile-card--out-${slideSide}`}
              key={`out-${mobileSlide.id}`}
              aria-hidden="true"
              inert
            >
              <PitanjeBoca
                pitanje={QUESTIONS[mobileSlide.from]}
                odgovor={ANSWERS[mobileSlide.from]}
                isBroken={false}
                onClick={() => {}}
              />
            </div>
          )}
        </div>
        <div className="pitanja-mobile-arrows">
          <button
            type="button"
            className="pitanja-arrow-btn"
            onClick={handlePrev}
            aria-label="Prethodno pitanje"
          >
            <img
              className="pitanja-arrow-img pitanja-arrow-img--left"
              src={levaStrelicaImg}
              alt=""
              draggable={false}
            />
          </button>
          <button
            type="button"
            className="pitanja-arrow-img-btn pitanja-arrow-btn"
            onClick={handleNext}
            aria-label="Sledeće pitanje"
          >
            <img
              className="pitanja-arrow-img pitanja-arrow-img--right"
              src={desnaStrelicaImg}
              alt=""
              draggable={false}
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Pitanja;
