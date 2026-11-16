import { useState, type CSSProperties } from 'react';
import './Naslovna.scss';
import { HERO_WINDOWS_DESKTOP, HERO_WINDOWS_TELEFON } from './heroWindows';

import naslovImg from '@/assets/naslovna/naslov-hero.png';
import naslovGlowImg from '@/assets/naslovna/tekst.png';
import zombiImg from '@/assets/naslovna/zombi-hero.png';
import zombiOciImg from '@/assets/naslovna/zombi-oci-zatvorene.png';
import dugmeImg from '@/assets/naslovna/dugme-hero.png';
import zgradeDesktopImg from '@/assets/naslovna/zgrade-desktop-hero.png';
import zgradeTelefonImg from '@/assets/naslovna/zgrade_telefon 1.png';

// Isti uslov kao mobile raspored u Naslovna.scss ($mobile i uspravan $tablet).
const MOBILE_LAYOUT_MEDIA =
  '(max-width: 768px), (min-width: 769px) and (max-width: 1024px) and (orientation: portrait)';

const Naslovna = () => {
  // Broj tapova na naslov: novi key pokrece treptaj ispocetka i kad se tapne vise puta zaredom.
  const [titleTaps, setTitleTaps] = useState<number>(0);
  const [isTitleTapped, setIsTitleTapped] = useState<boolean>(false);

  const handleTitleTap = () => {
    setTitleTaps((prev) => prev + 1);
    setIsTitleTapped(true);
  };

  return (
    <section id="naslovna" className="naslovna">
      <div className="naslovna__content">
        {/* tekst.png je isti naslov sa belom pozadinom iza slova: povremeno kratko blinka (bez hovera),
            a na tap (klik) trepne odmah. */}
        <h1 className="naslovna__title" onClick={handleTitleTap}>
          <img
            src={naslovImg}
            alt="Hakaton za srednjoškolce 9.0"
            className="naslovna__title-img"
          />
          <img
            src={naslovGlowImg}
            alt=""
            aria-hidden="true"
            className={`naslovna__title-img naslovna__title-img--glow ${isTitleTapped ? 'naslovna__title-img--tap' : ''}`}
            key={titleTaps}
            onAnimationEnd={(event) => {
              if (event.animationName === 'naslovna-blink-tap') setIsTitleTapped(false);
            }}
          />
        </h1>

        {/* Zombi miruje; preko njega zombi povremeno trepne (slojevi iz zombi-slojevi.ase). */}
        <span className="naslovna__zombi" aria-hidden="true">
          <img src={zombiImg} alt="" className="naslovna__zombi-img" draggable={false} />
          <img src={zombiOciImg} alt="" className="naslovna__zombi-sloj naslovna__zombi-sloj--oci" draggable={false} />
        </span>

        {/* Dugme zatreperi belo zajedno sa naslovom (isti key, pa i na tap naslova krece ispocetka). */}
        {/* Prijave su zatvorene: dugme ostaje, ali ne vodi nigde. */}
        <span className="naslovna__prijava" aria-disabled="true">
          <img
            src={dugmeImg}
            alt="Prijava"
            className={`naslovna__prijava-img ${isTitleTapped ? 'naslovna__prijava-img--tap' : ''}`}
            key={titleTaps}
          />
        </span>
      </div>

      <div className="naslovna__zgrade">
        <picture>
          <source media={MOBILE_LAYOUT_MEDIA} srcSet={zgradeTelefonImg} />
          <img src={zgradeDesktopImg} alt="" className="naslovna__zgrade-img" />
        </picture>

        {/* Prozori povremeno trepnu (ugase se na trenutak), svaki svojim ritmom. */}
        {[
          { set: HERO_WINDOWS_DESKTOP, variant: 'desktop' },
          { set: HERO_WINDOWS_TELEFON, variant: 'telefon' },
        ].map(({ set, variant }) => (
          <div
            className={`naslovna__prozori naslovna__prozori--${variant}`}
            key={variant}
            aria-hidden="true"
            style={{ '--naslovna-prozori-sirina': set.width } as CSSProperties}
          >
            {set.windows.map((prozor, index) => (
              <span
                className="naslovna__prozor"
                key={index}
                style={
                  {
                    '--x': prozor.x,
                    '--y': prozor.y,
                    '--w': prozor.w,
                    '--h': prozor.h,
                    '--naslovna-prozor-trajanje': `${prozor.duration}s`,
                    '--naslovna-prozor-kasnjenje': `${prozor.delay}s`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Naslovna;
