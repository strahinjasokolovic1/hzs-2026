import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './OTakmicenju.scss';

// Naslov bez odvojenih kapljica (one se sada otkidaju i padaju, vidi DROPS).
import naslovImg from '@/assets/o-takmicenju/otakm-naslov-bez-kapljica.png';
// Okvir je rastavljen na osnovu i slojeve (sluz, tackice), da sluz moze da svetli, a tackice da trepere.
// Sve zajedno izgleda isto kao originalni desktop.png / mobile.png.
import desktopOsnovaImg from '@/assets/o-takmicenju/desktop-osnova.png';
import desktopSluzImg from '@/assets/o-takmicenju/desktop-sluz.png';
import desktopTackiceAImg from '@/assets/o-takmicenju/desktop-tackice-a.png';
import desktopTackiceBImg from '@/assets/o-takmicenju/desktop-tackice-b.png';
import mobileOsnovaImg from '@/assets/o-takmicenju/mobile-osnova.png';
import mobileSluzImg from '@/assets/o-takmicenju/mobile-sluz.png';
import mobileTackiceAImg from '@/assets/o-takmicenju/mobile-tackice-a.png';
import mobileTackiceBImg from '@/assets/o-takmicenju/mobile-tackice-b.png';

// Tekst je podeljen na delove; kljucne reci svetle kao neon. Opis je skracen sa hzs.fonis.rs.
const TEXT_PARTS: { text: string; keyword?: boolean }[] = [
  {
    text:
      'FONIS organizuje Hakaton za srednjoškolce na Fakultetu organizacionih nauka – jedinstveno takmičenje za ' +
      'sve srednjoškolce iz Srbije koji žele da se oprobaju u programiranju i timskom radu. Timovi od tri do ' +
      'četiri člana imaju ',
  },
  { text: '24 sata', keyword: true },
  {
    text:
      ' da osmisle i izrade softversko rešenje na temu koju saznaju na početku takmičenja. Tehnologije biraju ' +
      'sami, a tokom celog hakatona tu su im ',
  },
  { text: 'mentori', keyword: true },
  {
    text:
      ' koji pomažu i odgovaraju na pitanja. Na kraju stručni žiri ocenjuje projekte i bira tri najbolja tima, ' +
      'čiji članovi osvajaju ',
  },
  { text: 'vredne nagrade', keyword: true },
  { text: '. Dve nedelje pred hakaton održavaju se ' },
  { text: 'pripremne radionice', keyword: true },
  {
    text:
      ' iz front-end i back-end razvoja, Git-a i prezentacionih veština, koje su ujedno i deo selekcije. ' +
      'Detaljnije informacije nalaze se u pravilniku.',
  },
];
const FULL_TEXT = TEXT_PARTS.map((part) => part.text).join('');
// Indeks prvog slova svakog dela u celom tekstu.
const PART_STARTS = TEXT_PARTS.map((_, index) => TEXT_PARTS.slice(0, index).reduce((sum, part) => sum + part.text.length, 0));
// Kucanje: na svakih TYPE_MS ms se dodaje TYPE_CHARS slova (~110 slova u sekundi; u browseru je ceo
// tekst otkucan za ~7-9 s, jer se kratki tajmeri malo razvuku).
const TYPE_MS = 18;
const TYPE_CHARS = 2;

// Kapljice sluzi ispod slova naslova. Mreza naslova: pixel je 18.6 px slike (1650 x 912),
// pocetak mreze je (55, 337); kapljica se otkida iz reda 12, ispod donjeg reda slova.
const TITLE_GRID = { x: 55, y: 337, px: 18.6, width: 1650, height: 912 };
const DROPS = [
  { column: 0, duration: 5.2, delay: 0.4 },
  { column: 5, duration: 6.4, delay: 2.9 },
  { column: 17, duration: 4.6, delay: 1.7 },
  { column: 24, duration: 7, delay: 4.1 },
  { column: 33, duration: 5.8, delay: 0.9 },
  { column: 39, duration: 4.9, delay: 3.4 },
  { column: 49, duration: 6.7, delay: 1.2 },
  { column: 57, duration: 5.5, delay: 5 },
  { column: 66, duration: 6.1, delay: 2.2 },
  { column: 71, duration: 4.4, delay: 3.8 },
].map((drop) => ({
  ...drop,
  left: ((TITLE_GRID.x + drop.column * TITLE_GRID.px) / TITLE_GRID.width) * 100,
  top: ((TITLE_GRID.y + 12 * TITLE_GRID.px) / TITLE_GRID.height) * 100,
}));

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const OTakmicenju = () => {
  const sectionRef = useRef<HTMLElement>(null);
  // Koliko slova je otkucano. Bez animacija (ili bez observera) tekst je ceo odmah.
  const [typedCount, setTypedCount] = useState<number>(() =>
    prefersReducedMotion() || !('IntersectionObserver' in window) ? FULL_TEXT.length : 0,
  );
  const [isTyping, setIsTyping] = useState(false);
  const isDone = typedCount >= FULL_TEXT.length;

  // Kucanje krece jednom, kad sekcija prvi put udje u ekran.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || isDone || isTyping) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setIsTyping(true);
      },
      { threshold: 0.35 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [isDone, isTyping]);

  useEffect(() => {
    if (!isTyping) return;
    const intervalId = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev + TYPE_CHARS >= FULL_TEXT.length) window.clearInterval(intervalId);
        return Math.min(prev + TYPE_CHARS, FULL_TEXT.length);
      });
    }, TYPE_MS);
    return () => window.clearInterval(intervalId);
  }, [isTyping]);

  // Ceo tekst je uvek u DOM-u (neotkucani deo je nevidljiv), pa se redovi lome isto od pocetka
  // i nista se ne pomera dok se kuca. Kursor je bez sirine, da ne menja prelom.
  const cursor = (
    <span
      className={`o-takmicenju__cursor ${isDone ? 'o-takmicenju__cursor--done' : ''} ${isTyping || isDone ? '' : 'o-takmicenju__cursor--waiting'}`}
      key="cursor"
    />
  );
  const parts = TEXT_PARTS.map((part, index) => {
    const start = PART_STARTS[index];
    const end = start + part.text.length;
    const typed = Math.max(0, Math.min(part.text.length, typedCount - start));
    // Na kraju kursor ostaje iza poslednjeg slova jos par treptaja.
    const hasCursor = (typedCount >= start && typedCount < end) || (isDone && index === TEXT_PARTS.length - 1);
    const content = (
      <>
        {part.text.slice(0, typed)}
        {hasCursor && cursor}
        {typed < part.text.length && <span className="o-takmicenju__untyped">{part.text.slice(typed)}</span>}
      </>
    );
    return part.keyword ? (
      <span className={`o-takmicenju__keyword o-takmicenju__keyword--${index}`} key={index}>
        {content}
      </span>
    ) : (
      <span key={index}>{content}</span>
    );
  });

  return (
    <section id="o-takmicenju" className="o-takmicenju" ref={sectionRef}>
      <div className="o-takmicenju__container">
        {/* Naslov sa kapljicama sluzi koje se otkidaju ispod slova */}
        <div className="o-takmicenju__title">
          <img src={naslovImg} alt="O Takmičenju" className="o-takmicenju__title-img" />
          {DROPS.map((drop) => (
            <span
              className="o-takmicenju__drop"
              key={drop.column}
              aria-hidden="true"
              style={
                {
                  left: `${drop.left}%`,
                  top: `${drop.top}%`,
                  animationDuration: `${drop.duration}s`,
                  animationDelay: `${drop.delay}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {/* Kontejner koji drži sliku okvira i tekst tačno preko nje */}
        <div className="o-takmicenju__frame-container">
          <img src={desktopOsnovaImg} alt="" className="o-takmicenju__frame o-takmicenju__frame--desktop" />
          <img src={mobileOsnovaImg} alt="" className="o-takmicenju__frame o-takmicenju__frame--mobile" />
          <img src={desktopSluzImg} alt="" className="o-takmicenju__layer o-takmicenju__layer--slime o-takmicenju__frame--desktop" />
          <img src={mobileSluzImg} alt="" className="o-takmicenju__layer o-takmicenju__layer--slime o-takmicenju__frame--mobile" />
          <img src={desktopTackiceAImg} alt="" className="o-takmicenju__layer o-takmicenju__layer--specks-a o-takmicenju__frame--desktop" />
          <img src={mobileTackiceAImg} alt="" className="o-takmicenju__layer o-takmicenju__layer--specks-a o-takmicenju__frame--mobile" />
          <img src={desktopTackiceBImg} alt="" className="o-takmicenju__layer o-takmicenju__layer--specks-b o-takmicenju__frame--desktop" />
          <img src={mobileTackiceBImg} alt="" className="o-takmicenju__layer o-takmicenju__layer--specks-b o-takmicenju__frame--mobile" />

          {/* Tekst koji stoji unutar sive površine rama */}
          <div className="o-takmicenju__text-box">
            {/* Citaci ekrana dobijaju ceo tekst odmah; prikaz koji se kuca je samo vizuelan. */}
            <p className="o-takmicenju__sr-only">{FULL_TEXT}</p>
            <p aria-hidden="true">{parts}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OTakmicenju;
