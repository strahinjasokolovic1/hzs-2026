import { useEffect, useMemo, useState, type CSSProperties } from "react";
import "./PitanjeBoca.scss";
// Originalna bocica (128 x 128 piksela), bez tackica pene; tackice su zasebne (BOCA_PENA).
import bocaImg from "@/assets/pitanja/boca-bez-pene.png";
import razbijenaBocaImg from "@/assets/pitanja/razbijena_boca.png";
import { BOCA_PENA, BOCA_PIKSELA } from "./bocaPena";

interface PitanjeBocaProps {
  pitanje: string;
  odgovor: string;
  isBroken: boolean;
  onClick?: () => void;
}

// Mehurici: boca je sirine 63 "piksela"; tecnost ispod pene je kolone 9-49, redovi 33-53.
const BUBBLE_AREA_COLUMNS = 41;
const BUBBLE_COUNT = 10;

// Isti tekst pitanja daje uvek isti raspored mehurica (a razlicita pitanja razlicit).
const createBubbles = (seedText: string) => {
  let seed = 1;
  for (const char of seedText) seed = (seed * 31 + char.charCodeAt(0)) % 2147483647;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const bubbles = Array.from({ length: BUBBLE_COUNT }, () => {
    const duration = 2.5 + random() * 3;
    return {
      column: Math.floor(random() * BUBBLE_AREA_COLUMNS),
      height: random() < 0.6 ? 1 : 2,
      duration,
      // Negativno kasnjenje: mehurici su odmah rasporedjeni po celoj boci.
      delay: -random() * duration,
    };
  });

  return bubbles;
};

// Kucanje krece tek kad boca "pukne" (isto kasnjenje kao fade-in odgovora u SCSS-u).
const TYPEWRITER_START_DELAY = 250;
// Ista brzina kao tekst u O takmicenju: TYPE_CHARS slova na svakih TYPE_MS ms (~143 u sekundi).
const TYPE_MS = 21;
const TYPE_CHARS = 3;

const TypewriterAnswer = ({ text, active }: { text: string; active: boolean }) => {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    // Kad se boca zatvori, tekst ostaje da bi mogao glatko da izbledi.
    if (!active) return;

    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      setVisibleCount(0);
      intervalId = window.setInterval(() => {
        setVisibleCount((prev) => {
          if (prev >= text.length) {
            window.clearInterval(intervalId);
            return prev;
          }
          return Math.min(prev + TYPE_CHARS, text.length);
        });
      }, TYPE_MS);
    }, TYPEWRITER_START_DELAY);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [text, active]);

  return (
    <>
      <span>{text.slice(0, visibleCount)}</span>
      <span className="pitanje-boca-text-ghost">
        {text.slice(visibleCount)}
      </span>
    </>
  );
};

const PitanjeBoca = ({
  pitanje,
  odgovor,
  isBroken,
  onClick,
}: PitanjeBocaProps) => {
  const bubbles = useMemo(() => createBubbles(pitanje), [pitanje]);

  return (
    <div className={`pitanje-boca ${isBroken ? "pitanje-boca--broken" : ""}`}>
      <button
        type="button"
        className="pitanje-boca-hitbox"
        onClick={onClick}
        aria-label={isBroken ? odgovor : pitanje}
      />
      <img
        className="pitanje-boca-image"
        src={bocaImg}
        alt=""
        draggable={false}
      />
      <div className="pitanje-boca-bubbles" aria-hidden="true">
        <div className="pitanje-boca-bubbles-liquid">
          {bubbles.map((bubble, index) => (
            <span
              className="pitanje-boca-bubble"
              style={
                {
                  "--pitanje-boca-bubble-column": bubble.column,
                  "--pitanje-boca-bubble-height": bubble.height,
                  "--pitanje-boca-bubble-duration": `${bubble.duration.toFixed(2)}s`,
                  "--pitanje-boca-bubble-delay": `${bubble.delay.toFixed(2)}s`,
                } as CSSProperties
              }
              key={index}
            />
          ))}
        </div>
        {/* Vrenje: tackice pene iznad tecnosti se dizu, izblede i pojave ponovo, svaka svojim ritmom. */}
        <div
          className="pitanje-boca-foam"
          style={{ "--pitanje-boca-pikseli": BOCA_PIKSELA } as CSSProperties}
        >
          {BOCA_PENA.map((tackica, index) => (
            <span
              className="pitanje-boca-foam-drop"
              style={
                {
                  "--x": tackica.x,
                  "--y": tackica.y,
                  "--w": tackica.w,
                  "--h": tackica.h,
                  "--pitanje-boca-foam-rise": tackica.rise,
                  "--pitanje-boca-foam-duration": `${tackica.duration}s`,
                  "--pitanje-boca-foam-delay": `${tackica.delay}s`,
                } as CSSProperties
              }
              key={index}
            />
          ))}
        </div>
      </div>
      <img
        className="pitanje-boca-splash"
        src={razbijenaBocaImg}
        alt=""
        draggable={false}
      />
      <div className="pitanje-boca-texts">
        <p className="pitanje-boca-text pitanje-boca-text--question">
          {pitanje}
        </p>
        <p className="pitanje-boca-text pitanje-boca-text--answer">
          <TypewriterAnswer key={odgovor} text={odgovor} active={isBroken} />
        </p>
      </div>
    </div>
  );
};

export default PitanjeBoca;

