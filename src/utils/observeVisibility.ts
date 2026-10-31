// Javlja da li je element (otprilike) na ekranu, da animacije u JS-u ne rade dok se sekcija ne vidi.
// Bez IntersectionObserver-a (stari browseri) element se uvek racuna kao vidljiv.
export const observeVisibility = (element: Element, onChange: (isVisible: boolean) => void) => {
  if (!('IntersectionObserver' in window)) {
    onChange(true);
    return () => {};
  }
  const observer = new IntersectionObserver(([entry]) => onChange(entry.isIntersecting), { rootMargin: '0px' });
  observer.observe(element);
  return () => observer.disconnect();
};
