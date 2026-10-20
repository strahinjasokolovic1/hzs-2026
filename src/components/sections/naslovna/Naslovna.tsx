import { Link } from 'react-router-dom';
import './Naslovna.scss';

import naslovImg from '@/assets/naslovna/naslov-hero.png';
import naslovGlowImg from '@/assets/naslovna/tekst.png';
import zombiImg from '@/assets/naslovna/zombi-hero.png';
import dugmeImg from '@/assets/naslovna/dugme-hero.png';
import zgradeDesktopImg from '@/assets/naslovna/zgrade-desktop-hero.png';
import zgradeTelefonImg from '@/assets/naslovna/zgrade_telefon 1.png';

// Isti uslov kao mobile raspored u Naslovna.scss ($mobile i uspravan $tablet).
const MOBILE_LAYOUT_MEDIA =
  '(max-width: 768px), (min-width: 769px) and (max-width: 1024px) and (orientation: portrait)';

const Naslovna = () => {
  return (
    <section id="naslovna" className="naslovna">
      <div className="naslovna__content">
        {/* tekst.png je isti naslov sa belom pozadinom iza slova: kratko blinka i ostaje na hover. */}
        <h1 className="naslovna__title">
          <img
            src={naslovImg}
            alt="Hakaton za srednjoškolce 9.0"
            className="naslovna__title-img"
          />
          <img
            src={naslovGlowImg}
            alt=""
            aria-hidden="true"
            className="naslovna__title-img naslovna__title-img--glow"
          />
        </h1>

        <img src={zombiImg} alt="" className="naslovna__zombi" />

        <Link to="/prijava" className="naslovna__prijava">
          <img src={dugmeImg} alt="Prijava" className="naslovna__prijava-img" />
        </Link>
      </div>

      <picture className="naslovna__zgrade">
        <source media={MOBILE_LAYOUT_MEDIA} srcSet={zgradeTelefonImg} />
        <img src={zgradeDesktopImg} alt="" className="naslovna__zgrade-img" />
      </picture>
    </section>
  );
};

export default Naslovna;
