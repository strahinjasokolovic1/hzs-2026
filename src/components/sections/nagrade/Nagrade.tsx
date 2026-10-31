import { useState, type CSSProperties } from 'react';
import naslovImg from '@/assets/nagrade/nagrade naslov.png';
import ostrvoImg from '@/assets/nagrade/ostrvo nagrade.png';
import svecaImg from '@/assets/nagrade/sveca animacija - Copy1 2.png';
import ugasenaSvecaImg from '@/assets/nagrade/ugasena sveca.png';
import './Nagrade.scss';
import { PRIZES } from './nagradeData';

// Kapljice ispod slova naslova (u % slike naslova), svaka svojim ritmom. Naslov je nacrtan u
// mrezi 48 x 11 piksela, a kapljica krece tacno ispod donjeg piksela jedne od curki.
const TITLE_DROPS = [
  { left: 2.083, top: 100, duration: 5.2, delay: 2.2 },
  { left: 10.417, top: 90.91, duration: 6.4, delay: 0.4 },
  { left: 16.667, top: 100, duration: 4.6, delay: 4.1 },
  { left: 25, top: 81.82, duration: 7, delay: 1.2 },
  { left: 39.583, top: 90.91, duration: 5.8, delay: 3.8 },
  { left: 54.167, top: 100, duration: 4.9, delay: 2.9 },
  { left: 60.417, top: 100, duration: 6.7, delay: 0.9 },
  { left: 75, top: 100, duration: 5.5, delay: 5 },
  { left: 81.25, top: 81.82, duration: 6.1, delay: 0.1 },
  { left: 95.833, top: 100, duration: 4.4, delay: 1.7 },
];

// Sveca stoji izmedju dva groba i gori kad je upaljen bar jedan od njih.
const CANDLES = [
  { side: 'left', places: [2, 1] },
  { side: 'right', places: [1, 3] },
] as const;

const Nagrade = () => {
  // Svaka nagrada se pali i gasi zasebno, vise njih moze da bude upaljeno istovremeno.
  const [activePlaces, setActivePlaces] = useState<number[]>([]);

  const togglePrize = (place: number) => {
    setActivePlaces((prev) => (prev.includes(place) ? prev.filter((p) => p !== place) : [...prev, place]));
  };

  return (
    <section id="nagrade" className="nagrade">
      <div className="nagrade-canvas">
        <span className="nagrade-title-wrap">
          <img className="nagrade-title" src={naslovImg} alt="Nagrade" draggable={false} />
          <span className="nagrade-title-drops" aria-hidden="true">
            {TITLE_DROPS.map((drop, index) => (
              <span
                className="nagrade-title-drop"
                key={index}
                style={{ left: `${drop.left}%`, top: `${drop.top}%`, '--nagrade-drop-duration': `${drop.duration}s`, '--nagrade-drop-delay': `${drop.delay}s` } as CSSProperties}
              />
            ))}
          </span>
        </span>

        <div className="nagrade-stage">
          <img className="nagrade-island" src={ostrvoImg} alt="" draggable={false} />

          {PRIZES.map((prize) => {
            const isActive = activePlaces.includes(prize.place);
            // Valuta ("din") je sitnija od iznosa, da tri iznosa stanu jedan pored drugog.
            const unitStart = prize.amount.lastIndexOf(' ');
            const value = unitStart > 0 ? prize.amount.slice(0, unitStart) : prize.amount;
            const unit = unitStart > 0 ? prize.amount.slice(unitStart + 1) : '';
            return (
              <button
                type="button"
                className={`nagrade-grave nagrade-grave--${prize.place} ${isActive ? 'nagrade-grave--active' : ''}`}
                aria-pressed={isActive}
                onClick={() => togglePrize(prize.place)}
                key={prize.place}
              >
                <img className="nagrade-grave-img" src={prize.image} alt="" draggable={false} />
                <img className="nagrade-grave-img nagrade-grave-plate" src={prize.plateImage} alt="" draggable={false} />
                <img className="nagrade-grave-light" src={prize.activeImage} alt="" draggable={false} />
                <span className="nagrade-sr-only">{prize.place}. mesto</span>
                <span className="nagrade-amount">
                  {value}
                  {unit && <span className="nagrade-amount-unit"> {unit}</span>}
                </span>
              </button>
            );
          })}

          {CANDLES.map((candle) => {
            const isLit = candle.places.some((place) => activePlaces.includes(place));
            return (
              <span
                className={`nagrade-candle nagrade-candle--${candle.side} ${isLit ? 'nagrade-candle--lit' : ''}`}
                aria-hidden="true"
                key={candle.side}
              >
                <img className="nagrade-candle-off" src={ugasenaSvecaImg} alt="" draggable={false} />
                <img className="nagrade-candle-body" src={svecaImg} alt="" draggable={false} />
                <img className="nagrade-candle-flame" src={svecaImg} alt="" draggable={false} />
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Nagrade;
