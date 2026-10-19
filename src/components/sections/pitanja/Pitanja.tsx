import { useState } from "react";
import desnaStrelicaImg from "@/assets/pitanja/desna_strelica.png";
import levaStrelicaImg from "@/assets/pitanja/leva_strelica.png";
import naslovMaliImg from "@/assets/pitanja/naslov_mali.png";
import naslovVelikiImg from "@/assets/pitanja/naslov_veliki.png";
import "./Pitanja.scss";
import PitanjeBoca from "./PitanjeBoca";

const QUESTIONS: string[] = [
  "Koje TEHNOLOGIJE su dozvoljene za KORIŠĆENJE tokom hakatona?",
  "Da li postoje neka PRAVILA ILI OGRANIČENJA prilikom formiranja timova?",
  "Da li će takmičarima biti dodeljeni MENTORI tokom takmičenja?",
  "Kako se PRIJAVITI za učešće na HAKATONU?",
  "Da li je potrebno prethodno znanje iz ODREĐENE TEHNOLOGIJE?",
  "Kako se donosi odluka o POBEDNIKU takmičenja?",
];
const ANSWERS: string[] = [
  "Takmicari mogu koristiti tehnologije po izboru, internet i bilo koju dodatnu literaturu, koja im moze pomoci tokom takmicenja.",
  "Tim treba da ima tri ili četiri člana i svi učesnici moraju biti srednjoškolci iz Republike Srbije. Mogu biti različitih godišta i iz različitih škola.",
  "Svakom timu biće dodeljen stručni mentor koji će im pružati savete i sugestije, kako bi maksimalno iskoristili potencijal svojih ideja.",
  "Prijava se vrši putem sajta individualno ili timski gde će se od individualnih prijava naknadno formirati timovi. Nakon toga sledi onlajn IT test. Najbolje timove očekuju radionice, a domaći zadatak odlučuje o ulasku u finale.",
  "Za učešće je potrebno predznanje iz oblasti informacionih tehnologija, jer se u procesu selekcije testira znanje svakog člana tima pojedinačno.",
  "Svaki tim ima 10 minuta za prezentaciju svoje ideje i rešenja stručnom žiriju, nakon čega žiri postavlja dodatna pitanja u trajanju od 5 minuta. Nakon svih prezentacija, žiri proglašava pobednike takmičenja.",
];

const Pitanja = () => {
  const [activeBottleKey, setActiveBottleKey] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isMobileBroken, setIsMobileBroken] = useState<boolean>(false);

  const handlePrev = () => {
    setIsMobileBroken(false);
    setCurrentIndex((prev) => (prev - 1 + QUESTIONS.length) % QUESTIONS.length);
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
                  isBroken={activeBottleKey === key}
                  onClick={() => setActiveBottleKey(key)}
                  onMouseLeave={() => setActiveBottleKey(null)}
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
                  onClick={() => setActiveBottleKey(key)}
                  onMouseLeave={() => setActiveBottleKey(null)}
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
