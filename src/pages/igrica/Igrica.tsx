// Igrica Whack-a-zomb (/#/igrica). Ucitava se tek kad se otvori ova ruta (lazy u App.tsx),
// pa ne usporava ostatak sajta. Igra crta na platnu; React samo daje kontejner.
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { mountGame } from '@/game/game';
import './Igrica.scss';

const Igrica = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const previousTitle = document.title;
    document.title = 'Whack-a-zomb | HZS';
    document.documentElement.classList.add('igrica-otvorena');
    window.scrollTo(0, 0);

    // Nazad: na pocetak sajta (naslovna).
    const unmount = mountGame(root, { onExit: () => navigate('/') });

    return () => {
      unmount();
      document.title = previousTitle;
      document.documentElement.classList.remove('igrica-otvorena');
    };
  }, [navigate]);

  return <main className="igrica" ref={rootRef} />;
};

export default Igrica;
