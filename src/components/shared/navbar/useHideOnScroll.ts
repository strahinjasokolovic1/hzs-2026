import { useEffect, useState } from 'react';

const SCROLL_THRESHOLD = 8;
const ALWAYS_VISIBLE_OFFSET = 10;

export const useHideOnScroll = () => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let animationFrame = 0;

    const update = () => {
      animationFrame = 0;
      const currentScrollY = window.scrollY;

      if (currentScrollY <= ALWAYS_VISIBLE_OFFSET) {
        setHidden(false);
        lastScrollY = currentScrollY;
        return;
      }

      if (Math.abs(currentScrollY - lastScrollY) < SCROLL_THRESHOLD) {
        return;
      }

      setHidden(currentScrollY > lastScrollY);
      lastScrollY = currentScrollY;
    };

    const handleScroll = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return hidden;
};
