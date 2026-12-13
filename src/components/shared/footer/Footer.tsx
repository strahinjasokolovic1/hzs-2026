import { useState } from 'react';
import './Footer.scss';

import grobljeDesktopImg from '@/assets/footer/groblje-desktop.png';
import grobljeMobilniImg from '@/assets/footer/groblje-mobilni.png';
import lokacijaImg from '@/assets/footer/lokacija.svg';
import adresaDesktopImg from '@/assets/footer/adresa-desktop.svg';
import adresaMobilniImg from '@/assets/footer/adresa-mobilni.svg';
import fonisLogoImg from '@/assets/footer/fonis-logo.png';
import rukaImg from '@/assets/footer/ruka.png';
import kovcegImg from '@/assets/footer/kovceg.png';
import instagramImg from '@/assets/footer/instagram.svg';
import facebookImg from '@/assets/footer/facebook.svg';
import tiktokImg from '@/assets/footer/tiktok.svg';
import linkedinImg from '@/assets/footer/linkedin.svg';

const ADDRESS = 'Fakultet organizacionih nauka, Jove Ilića 154, Beograd';
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;
const FONIS_URL = 'https://www.fonis.rs';
// Treasure Hunt je posebna aplikacija, buildovana u public/treasure-hunt (vidi README u hzs-treasure-hunt).
const TREASURE_HUNT_URL = `${import.meta.env.BASE_URL}treasure-hunt/`;

// Linkovi sa FONIS Facebook stranice. Ako je link prazan, ikonica se prikazuje, ali nije klikabilna.
const SOCIALS = [
  { id: 'instagram', name: 'Instagram', icon: instagramImg, url: 'https://www.instagram.com/fonis_fon' },
  { id: 'facebook', name: 'Facebook', icon: facebookImg, url: 'https://www.facebook.com/fonis.rs' },
  { id: 'tiktok', name: 'TikTok', icon: tiktokImg, url: 'https://www.tiktok.com/@fonis_fon' },
  { id: 'linkedin', name: 'LinkedIn', icon: linkedinImg, url: 'https://www.linkedin.com/company/fonis' },
];

const Footer = () => {
  const [grabCount, setGrabCount] = useState<number>(0);
  // Easter egg: posle prvog klika na ruku u dlanu se pojavi kovceg, a klik na kovceg otvara Treasure Hunt.
  const [chestShown, setChestShown] = useState(false);

  return (
    <footer id="footer" className="footer">
      <div className="footer-canvas">
        {/* Ruka zombija je pre slike groblja: izlazi iz zemlje, a magla i zemlja je prekrivaju. Klik: zgrabi. */}
        <button type="button" className="footer-hand" onClick={() => {
            setGrabCount((prev) => prev + 1);
            setChestShown(true);
          }} aria-label="Ruka zombija">
          <span className={`footer-hand-grab ${grabCount > 0 ? 'footer-hand-grab--active' : ''}`} key={`grab-${grabCount}`}>
            <img className="footer-hand-img" src={rukaImg} alt="" draggable={false} />
          </span>
        </button>

        {/* Groblje (brda, krst, spomenici) i tamna zemlja na kojoj stoje adresa, logo i mreze */}
        <img className="footer-art footer-art--desktop" src={grobljeDesktopImg} alt="" draggable={false} />
        <img className="footer-art footer-art--mobile" src={grobljeMobilniImg} alt="" draggable={false} />

        {/* Kovceg u dlanu (iznad groblja); isti okvir kao ruka, klikabilan je samo kovceg sa natpisom. */}
        {chestShown && (
          <div className="footer-chest">
            <a className="footer-chest-link" href={TREASURE_HUNT_URL} aria-label="Treasure Hunt">
              <img className="footer-chest-img" src={kovcegImg} alt="" draggable={false} />
              <span className="footer-chest-label">Treasure Hunt</span>
            </a>
          </div>
        )}

        <a className="footer-location" href={MAPS_URL} target="_blank" rel="noreferrer" aria-label={`${ADDRESS} (mapa)`}>
          <img className="footer-location-pin" src={lokacijaImg} alt="" draggable={false} />
          <img className="footer-address footer-address--desktop" src={adresaDesktopImg} alt="" draggable={false} />
          <img className="footer-address footer-address--mobile" src={adresaMobilniImg} alt="" draggable={false} />
        </a>

        <a className="footer-logo" href={FONIS_URL} target="_blank" rel="noreferrer" aria-label="FONIS">
          <img src={fonisLogoImg} alt="" draggable={false} />
        </a>

        <ul className="footer-socials">
          {SOCIALS.map((social) => (
            <li className={`footer-social footer-social--${social.id}`} key={social.id}>
              {social.url ? (
                <a href={social.url} target="_blank" rel="noreferrer" aria-label={social.name}>
                  <img src={social.icon} alt="" draggable={false} />
                </a>
              ) : (
                <img src={social.icon} alt={social.name} draggable={false} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
