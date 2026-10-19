import { useState } from 'react';
import desnaStrelicaImg from '@/assets/pitanja/desna_strelica.png';
import levaStrelicaImg from '@/assets/pitanja/leva_strelica.png';
import naslovMaliImg from '@/assets/pitanja/naslov_mali.png';
import naslovVelikiImg from '@/assets/pitanja/naslov_veliki.png';
import './Pitanja.scss';
import PitanjeBoca from './PitanjeBoca';

const QUESTIONS: string[] = ['1', '2', '3', '4', '5', '6', '7'];
const ANSWERS: string[] = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];

const Pitanja = () => {
  const [hoveredBottleKey, setHoveredBottleKey] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isMobileBroken, setIsMobileBroken] = useState<boolean>(false);

  const handlePrev = () => {
    setIsMobileBroken(false);
    setCurrentIndex(
      (prev) => (prev - 1 + QUESTIONS.length) % QUESTIONS.length,
    );
  };

  const handleNext = () => {
    setIsMobileBroken(false);
    setCurrentIndex((prev) => (prev + 1) % QUESTIONS.length);
  };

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
      </div>

      <div className="pitanja-marquee-container">
        <div className="pitanja-marquee-track">
          {QUESTIONS.map((item, index) => {
            const key = `orig-${index}`;
            return (
              <div className="pitanja-marquee-item" key={key}>
                <PitanjeBoca
                  pitanje={item}
                  odgovor={ANSWERS[index]}
                  isBroken={hoveredBottleKey === key}
                  onMouseEnter={() => setHoveredBottleKey(key)}
                  onMouseLeave={() => setHoveredBottleKey(null)}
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
                  isBroken={hoveredBottleKey === key}
                  onMouseEnter={() => setHoveredBottleKey(key)}
                  onMouseLeave={() => setHoveredBottleKey(null)}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="pitanja-mobile-slider">
        <div className="pitanja-mobile-bottle">
          <PitanjeBoca
            pitanje={QUESTIONS[currentIndex]}
            odgovor={ANSWERS[currentIndex]}
            isBroken={isMobileBroken}
            onClick={() => setIsMobileBroken(true)}
          />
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




