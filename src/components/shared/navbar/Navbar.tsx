import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SECTION_ROUTES } from '@/routes/sectionRoutes';
import './Navbar.scss';

import logoImg from '@/assets/navbar/avion logo 1.png';
import burgerImg from '@/assets/navbar/burger meni.png';
import burgerInvertovanImg from '@/assets/navbar/burger meni-invertovan.png';
import closeImg from '@/assets/navbar/x burger.png';
import prijavaImg from '@/assets/naslovna/dugme-hero.png';

// Naslovna je logo, Prijava je dugme; ostale rute su linkovi u meniju.
const NAV_LINKS = SECTION_ROUTES.filter(
  ({ path }) => path !== '/' && path !== '/prijava',
);

// U dizajnu pise "Organizacioni tim", a u SECTION_ROUTES je kraci naziv.
const LABEL_OVERRIDES: Partial<Record<string, string>> = {
  tim: 'Organizacioni tim',
};

// Ispod ovoliko px od vrha header je uvek vidljiv.
const SHOW_ALWAYS_SCROLL_Y = 10;

const Navbar = () => {
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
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

  // Skrol na dole sakriva header, skrol na gore ga vraca.
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const scrollY = window.scrollY;

      if (scrollY < SHOW_ALWAYS_SCROLL_Y) {
        setIsHidden(false);
      } else if (scrollY !== lastScrollY) {
        setIsHidden(scrollY > lastScrollY);
      }

      lastScrollY = scrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  const navbarClassName = [
    'navbar',
    isHidden && !isMenuOpen && 'navbar--hidden',
    isMenuOpen && 'navbar--open',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <nav id="navbar" className={navbarClassName}>
      <div className="navbar-bar">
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
            <img src={burgerImg} alt="" className="navbar-burger-img" />
            <img
              src={burgerInvertovanImg}
              alt=""
              className={`navbar-burger-img navbar-burger-alarm ${isBurgerBlinking ? 'navbar-burger-alarm--on' : ''}`}
              onAnimationEnd={() => {
                setIsBurgerBlinking(false);
                setIsMenuOpen(true);
              }}
            />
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
