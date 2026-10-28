import { useCallback, useEffect, useRef, useState } from "react";
import "./Tim.scss";
import imePozadinaImg from "@/assets/tim/ime_pozadina.png";
import naslovMaliImg from "@/assets/tim/naslov_mali.png";
import naslovVelikiImg from "@/assets/tim/naslov_veliki.png";
import ramImg from "@/assets/tim/ram.png";
import coreKordinatorImg from "@/assets/tim/slike_tima/core_kordinator.jpg";
import coreTimImg from "@/assets/tim/slike_tima/core_tim.jpg";
import crKordinatorImg from "@/assets/tim/slike_tima/cr_kordinator.jpg";
import crTimImg from "@/assets/tim/slike_tima/cr_tim.jpg";
import dizajnKordinatorImg from "@/assets/tim/slike_tima/dizajn_kordinator.jpeg";
import dizajnTimImg from "@/assets/tim/slike_tima/dizajn_tim.jpg";
import hrKordinatorImg from "@/assets/tim/slike_tima/hr_kordinator.jpg";
import hrTimImg from "@/assets/tim/slike_tima/hr_tim.jpg";
import itKordinatorImg from "@/assets/tim/slike_tima/it_kordinator.jpg";
import itTimImg from "@/assets/tim/slike_tima/it_tim.jpg";
import logistikaKordinatorImg from "@/assets/tim/slike_tima/logistika_kordinator.jpg";
import logistikaTimImg from "@/assets/tim/slike_tima/logistika_tim.jpg";
import prKordinatorImg from "@/assets/tim/slike_tima/pr_kordinator.jpg";
import prTimImg from "@/assets/tim/slike_tima/pr_tim.jpg";
import strelicaDesnoImg from "@/assets/tim/strelica_desno.png";
import strelicaLevoImg from "@/assets/tim/strelica_levo.png";
import tvImg from "@/assets/tim/tv.png";

interface TeamInfo {
  name: string;
  coordinatorName: string;
  coordinatorImg: string;
  teamImg: string;
}

const TEAMS: TeamInfo[] = [
  {
    name: "TIM ZA ODNOSE SA KOMPANIJAMA",
    coordinatorName: "Strahinja Sokolović",
    coordinatorImg: crKordinatorImg,
    teamImg: crTimImg,
  },
  {
    name: "TIM ZA ODNOSE S JAVNOSCU",
    coordinatorName: "Milica Jovanović",
    coordinatorImg: prKordinatorImg,
    teamImg: prTimImg,
  },
  {
    name: "TIM ZA INFORMACIONE TEHNOLOGIJE",
    coordinatorName: "Nikola Petrović",
    coordinatorImg: itKordinatorImg,
    teamImg: itTimImg,
  },
  {
    name: "TIM ZA LJUDSKE RESURSE",
    coordinatorName: "Ana Marković",
    coordinatorImg: hrKordinatorImg,
    teamImg: hrTimImg,
  },
  {
    name: "CORE TIM",
    coordinatorName: "Luka Đorđević",
    coordinatorImg: coreKordinatorImg,
    teamImg: coreTimImg,
  },
  {
    name: "TIM ZA DIZAJN",
    coordinatorName: "Teodora Ilić",
    coordinatorImg: dizajnKordinatorImg,
    teamImg: dizajnTimImg,
  },
  {
    name: "TIM ZA LOGISTIKU",
    coordinatorName: "Stefan Nikolić",
    coordinatorImg: logistikaKordinatorImg,
    teamImg: logistikaTimImg,
  },
];

const TypewriterTeamName = ({ text }: { text: string }) => {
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
    }, 35);

    return () => window.clearInterval(intervalId);
  }, [text]);

  return (
    <>
      <span>{text.slice(0, visibleCount)}</span>
      <span className="tim-team-name-ghost">{text.slice(visibleCount)}</span>
    </>
  );
};

const Tim = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlashingOut, setIsFlashingOut] = useState<boolean>(false);
  const flashTimeoutRef = useRef<number | null>(null);

  const switchToTeam = useCallback((nextIndex: number) => {
    if (flashTimeoutRef.current !== null) {
      window.clearTimeout(flashTimeoutRef.current);
    }
    setIsFlashingOut(true);
    flashTimeoutRef.current = window.setTimeout(() => {
      setCurrentIndex(nextIndex);
      setIsFlashingOut(false);
      flashTimeoutRef.current = null;
    }, 260);
  }, []);

  const handlePrev = () => {
    switchToTeam((currentIndex - 1 + TEAMS.length) % TEAMS.length);
  };

  const handleNext = () => {
    switchToTeam((currentIndex + 1) % TEAMS.length);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      switchToTeam((currentIndex + 1) % TEAMS.length);
    }, 15000);

    return () => window.clearInterval(timer);
  }, [currentIndex, switchToTeam]);

  useEffect(() => {
    return () => {
      if (flashTimeoutRef.current !== null) {
        window.clearTimeout(flashTimeoutRef.current);
      }
    };
  }, []);

  const currentTeam = TEAMS[currentIndex];

  return (
    <section id="tim" className="tim">
      <div className="tim-content">
        <div className="tim-header">
          <img
            className="tim-title-img tim-title-img--desktop"
            src={naslovVelikiImg}
            alt="Organizacioni tim"
            draggable={false}
          />
          <img
            className="tim-title-img tim-title-img--mobile"
            src={naslovMaliImg}
            alt="Organizacioni tim"
            draggable={false}
          />
          <p className="tim-team-name tim-team-name--desktop">
            <TypewriterTeamName
              key={`desktop-name-${currentIndex}`}
              text={currentTeam.name}
            />
          </p>
        </div>

        <div className="tim-stage">
          <div className="tim-coordinator-col">
            <div className="tim-tv-wrapper">
              <img
                key={`coord-photo-${currentIndex}`}
                className={`tim-coordinator-photo ${
                  isFlashingOut ? "tim-photo--flashing-out" : "tim-photo--settling"
                }`}
                src={currentTeam.coordinatorImg}
                alt={currentTeam.coordinatorName}
                draggable={false}
              />
              <img
                className="tim-tv-frame"
                src={tvImg}
                alt=""
                draggable={false}
              />
              <div className="tim-coordinator-badge">
                <img
                  className="tim-coordinator-badge-bg"
                  src={imePozadinaImg}
                  alt=""
                  draggable={false}
                />
                <span className="tim-coordinator-name">
                  {currentTeam.coordinatorName}
                </span>
              </div>
            </div>
            <p className="tim-coordinator-label">KOORDINATOR TIMA</p>
          </div>

          <div className="tim-group-col">
            <div className="tim-frame-wrapper">
              <div className="tim-group-viewport">
                <div
                  className="tim-group-track"
                  style={{
                    transform: `translateX(-${currentIndex * 100}%)`,
                  }}
                >
                  {TEAMS.map((team) => (
                    <img
                      key={team.name}
                      className="tim-group-photo"
                      src={team.teamImg}
                      alt={team.name}
                      draggable={false}
                    />
                  ))}
                </div>
              </div>
              <img
                className="tim-group-frame"
                src={ramImg}
                alt=""
                draggable={false}
              />
              <button
                type="button"
                className="tim-arrow-btn tim-arrow-btn--left"
                onClick={handlePrev}
                aria-label="Prethodni tim"
              >
                <img
                  className="tim-arrow-img"
                  src={strelicaLevoImg}
                  alt=""
                  draggable={false}
                />
              </button>
              <button
                type="button"
                className="tim-arrow-btn tim-arrow-btn--right"
                onClick={handleNext}
                aria-label="Sledeći tim"
              >
                <img
                  className="tim-arrow-img"
                  src={strelicaDesnoImg}
                  alt=""
                  draggable={false}
                />
              </button>
            </div>
            <p className="tim-team-name tim-team-name--mobile">
              <TypewriterTeamName
                key={`mobile-name-${currentIndex}`}
                text={currentTeam.name}
              />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tim;

