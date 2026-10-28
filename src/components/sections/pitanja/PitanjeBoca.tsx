import { useEffect, useState } from "react";
import "./PitanjeBoca.scss";
import bocaImg from "@/assets/pitanja/boca.png";
import razbijenaBocaImg from "@/assets/pitanja/razbijena_boca.png";

interface PitanjeBocaProps {
  pitanje: string;
  odgovor: string;
  isBroken: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const TypewriterAnswer = ({ text }: { text: string }) => {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= text.length) {
          window.clearInterval(intervalId);
          return prev;
        }
        return prev + 1;
      });
    }, 22);

    return () => window.clearInterval(intervalId);
  }, [text]);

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
  onMouseEnter,
  onMouseLeave,
}: PitanjeBocaProps) => {
  return (
    <div className={`pitanje-boca ${isBroken ? "pitanje-boca--broken" : ""}`}>
      <button
        type="button"
        className="pitanje-boca-hitbox"
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        aria-label={isBroken ? odgovor : pitanje}
      />
      <img
        className="pitanje-boca-image"
        src={bocaImg}
        alt=""
        draggable={false}
      />
      {isBroken && (
        <img
          className="pitanje-boca-splash"
          src={razbijenaBocaImg}
          alt=""
          draggable={false}
        />
      )}
      <p className="pitanje-boca-text">
        {isBroken ? <TypewriterAnswer key={odgovor} text={odgovor} /> : pitanje}
      </p>
    </div>
  );
};

export default PitanjeBoca;

