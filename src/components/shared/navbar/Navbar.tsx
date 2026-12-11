import { useEffect, useState, type CSSProperties } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SECTION_ROUTES } from '@/routes/sectionRoutes';
import { IGRICA_PATH, loadIgrica } from '@/routes/igrica';
import './Navbar.scss';

import logoImg from '@/assets/navbar/avion logo 1.png';
// Burger je rastavljen na osnovu (dugme i krug) i znak radijacije, da znak moze da se vrti.
import burgerOsnovaImg from '@/assets/navbar/burger meni-osnova.png';
import burgerZnakImg from '@/assets/navbar/burger meni-znak.png';
import burgerInvertovanOsnovaImg from '@/assets/navbar/burger meni-invertovan-osnova.png';
import burgerInvertovanZnakImg from '@/assets/navbar/burger meni-invertovan-znak.png';
import closeImg from '@/assets/navbar/x burger.png';
import prijavaImg from '@/assets/naslovna/dugme-hero.png';

// Naslovna je logo, Prijava je dugme; ostale rute su linkovi u meniju.
// Na kraju je i igrica (posebna stranica, nije sekcija).
const NAV_LINKS: ReadonlyArray<{ path: string; sectionId: string; label: string }> = [
  ...SECTION_ROUTES.filter(({ path }) => path !== '/' && path !== '/prijava'),
  { path: IGRICA_PATH, sectionId: 'igrica', label: 'Igrica' },
];

// Kod igrice se preuzme vec kad se mis zadrzi na linku (ili prst dodirne), pa se otvori odmah.
const prefetchFor = (path: string) => (path === IGRICA_PATH ? loadIgrica : undefined);

// U dizajnu pise "Organizacioni tim", a u SECTION_ROUTES je kraci naziv.
const LABEL_OVERRIDES: Partial<Record<string, string>> = {
  tim: 'Organizacioni tim',
};

// Kapljice koje se otkidaju sa donje ivice trake (desktop), u % sirine ekrana, svaka svojim ritmom.
const BAR_DROPS = [
  { left: 3.5, duration: 5.4, delay: 1.1 },
  { left: 10.2, duration: 6.8, delay: 3.9 },
  { left: 18.7, duration: 4.9, delay: 0.3 },
  { left: 25.1, duration: 7.2, delay: 5.2 },
  { left: 33.6, duration: 5.9, delay: 2.4 },
  { left: 41.3, duration: 6.3, delay: 4.6 },
  { left: 48.9, duration: 5.1, delay: 1.8 },
  { left: 56.4, duration: 7.5, delay: 0.7 },
  { left: 63.8, duration: 5.6, delay: 3.3 },
  { left: 71.2, duration: 6.6, delay: 5.8 },
  { left: 78.5, duration: 4.7, delay: 2.9 },
  { left: 85.9, duration: 6.1, delay: 0.1 },
  { left: 92.4, duration: 5.3, delay: 4.2 },
  { left: 97.6, duration: 7, delay: 2 },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Burger prvo zatreperi invertovanim bojama, kao upozorenje, pa se meni otvori (meni bi ga inace odmah prekrio).
  const [isBurgerBlinking, setIsBurgerBlinking] = useState(false);

  const handleBurgerClick = () => {
    if (isBurgerBlinking) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsMenuOpen(true);
      return;
    }
    setIsBurgerBlinking(true);
  };

  // Dok je meni otvoren stranica ispod se ne skroluje, a Escape ga zatvara.
  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  // Main skroluje do sekcije samo kad se ruta promeni, pa klik na trenutnu rutu skroluje ovde.
  const handleLinkClick = (path: string, sectionId: string) => {
    setIsMenuOpen(false);

    if (path === pathname) {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <nav id="navbar" className={`navbar ${isMenuOpen ? 'navbar--open' : ''}`}>
      <div className="navbar-bar">
        <span className="navbar-drops" aria-hidden="true">
          {BAR_DROPS.map((drop, index) => (
            <span
              className="navbar-drop"
              key={index}
              style={{ left: `${drop.left}%`, '--navbar-drop-duration': `${drop.duration}s`, '--navbar-drop-delay': `${drop.delay}s` } as CSSProperties}
            />
          ))}
        </span>

        <div className="navbar-content">
          <Link
            to="/"
            className="navbar-logo"
            onClick={() => handleLinkClick('/', 'naslovna')}
          >
            <img src={logoImg} alt="HZS naslovna" className="navbar-logo-img" />
          </Link>

          <ul className="navbar-links">
            {NAV_LINKS.map(({ path, sectionId, label }) => (
              <li key={path}>
                <Link
                  to={path}
                  className="navbar-link"
                  onClick={() => handleLinkClick(path, sectionId)}
                  onPointerEnter={prefetchFor(path)}
                  onFocus={prefetchFor(path)}
                >
                  {LABEL_OVERRIDES[sectionId] ?? label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/prijava"
            className="navbar-prijava"
            onClick={() => setIsMenuOpen(false)}
          >
            <img src={prijavaImg} alt="Prijava" className="navbar-prijava-img" />
          </Link>

          <button
            type="button"
            className="navbar-burger"
            aria-label="Otvori meni"
            aria-expanded={isMenuOpen}
            aria-controls="navbar-menu"
            onClick={handleBurgerClick}
          >
            <img src={burgerOsnovaImg} alt="" className="navbar-burger-img" />
            <img src={burgerZnakImg} alt="" className="navbar-burger-img navbar-burger-znak" />
            <span
              className={`navbar-burger-alarm ${isBurgerBlinking ? 'navbar-burger-alarm--on' : ''}`}
              onAnimationEnd={(event) => {
                // Znak unutra se vrti beskonacno; ovde stize samo kraj treptanja.
                if (event.target !== event.currentTarget) return;
                setIsBurgerBlinking(false);
                setIsMenuOpen(true);
              }}
            >
              <img src={burgerInvertovanOsnovaImg} alt="" className="navbar-burger-img" />
              <img src={burgerInvertovanZnakImg} alt="" className="navbar-burger-img navbar-burger-znak" />
            </span>
          </button>
        </div>
      </div>

      <div
        id="navbar-menu"
        className="navbar-menu"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        <div className="navbar-menu-content">
          <Link
            to="/"
            className="navbar-menu-logo"
            onClick={() => handleLinkClick('/', 'naslovna')}
          >
            <img src={logoImg} alt="HZS naslovna" className="navbar-logo-img" />
          </Link>

          <button
            type="button"
            className="navbar-close"
            aria-label="Zatvori meni"
            onClick={() => setIsMenuOpen(false)}
          >
            <img src={closeImg} alt="" className="navbar-close-img" />
          </button>

          <ul className="navbar-menu-links">
            {NAV_LINKS.map(({ path, sectionId, label }) => (
              <li key={path}>
                <Link
                  to={path}
                  className="navbar-menu-link"
                  onClick={() => handleLinkClick(path, sectionId)}
                  onPointerEnter={prefetchFor(path)}
                  onFocus={prefetchFor(path)}
                >
                  {LABEL_OVERRIDES[sectionId] ?? label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/prijava"
            className="navbar-menu-prijava"
            onClick={() => setIsMenuOpen(false)}
          >
            <img src={prijavaImg} alt="Prijava" className="navbar-prijava-img" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
