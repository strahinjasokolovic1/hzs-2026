import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import burgerBackground from '@/assets/navbar/burger-background.png';
import burgerIcon from '@/assets/navbar/burger-icon.png';
import closeIcon from '@/assets/navbar/close-icon.png';
import logoPlane from '@/assets/navbar/logo-plane.png';
import signupButton from '@/assets/navbar/signup-button.png';
import { SECTION_ROUTES } from '@/routes/sectionRoutes';
import { useHideOnScroll } from './useHideOnScroll';
import './Navbar.scss';

const HOME_PATH = '/';
const SIGNUP_PATH = '/prijava';

const LABEL_OVERRIDES: Record<string, string> = {
  '/tim': 'Organizacioni tim',
};

const NAV_LINKS = SECTION_ROUTES.filter(
  ({ path }) => path !== HOME_PATH && path !== SIGNUP_PATH,
);

const getLabel = (path: string, label: string) =>
  LABEL_OVERRIDES[path] ?? label;

const Navbar = () => {
  const hidden = useHideOnScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <nav
      id="navbar"
      className={`navbar${hidden && !menuOpen ? ' navbar-hidden' : ''}`}
      aria-label="Glavna navigacija"
    >
      <div className="navbar-content">
        <Link to={HOME_PATH} className="navbar-logo" aria-label="HZS 9.0">
          <img src={logoPlane} alt="" />
        </Link>

        <ul className="navbar-links">
          {NAV_LINKS.map(({ path, label }) => (
            <li key={path}>
              <Link to={path} className="navbar-link">
                {getLabel(path, label)}
              </Link>
            </li>
          ))}
        </ul>

        <Link to={SIGNUP_PATH} className="navbar-signup">
          <img src={signupButton} alt="Prijava" />
        </Link>
      </div>

      <button
        type="button"
        className="navbar-burger"
        aria-label="Otvori meni"
        aria-expanded={menuOpen}
        aria-controls="navbar-menu"
        onClick={() => setMenuOpen(true)}
      >
        <img className="navbar-burger-background" src={burgerBackground} alt="" />
        <img className="navbar-burger-icon" src={burgerIcon} alt="" />
      </button>

      {menuOpen && (
        <div id="navbar-menu" className="navbar-menu">
          <Link
            to={HOME_PATH}
            className="navbar-menu-logo"
            aria-label="HZS 9.0"
            onClick={closeMenu}
          >
            <img src={logoPlane} alt="" />
          </Link>

          <button
            type="button"
            className="navbar-menu-close"
            aria-label="Zatvori meni"
            onClick={closeMenu}
          >
            <img src={closeIcon} alt="" />
          </button>

          <ul className="navbar-menu-links">
            {NAV_LINKS.map(({ path, label }) => (
              <li key={path}>
                <Link
                  to={path}
                  className="navbar-menu-link"
                  onClick={closeMenu}
                >
                  {getLabel(path, label)}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to={SIGNUP_PATH}
            className="navbar-menu-signup"
            onClick={closeMenu}
          >
            <img src={signupButton} alt="Prijava" />
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
