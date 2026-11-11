import { useEffect, type CSSProperties, type FocusEvent, type PointerEvent } from 'react';
import naslovImg from '@/assets/partneri/naslov.png';
import pokroviteljLabel from '@/assets/partneri/pokrovitelj.svg';
import pokroviteljKarticaLogo from '@/assets/partneri/nordeus-fondacija-horizontalni.png';
import pokroviteljLogo from '@/assets/partneri/nordeus-fondacija-vertikalni.png';
import srafImg from '@/assets/partneri/sraf.png';
import tankImg from '@/assets/partneri/tank.png';
import tenkPokroviteljImg from '@/assets/partneri/tenk-pokrovitelj.png';
import './Partneri.scss';
import PartnerPreview from './PartnerPreview';
import { PARTNER_CATEGORIES, type Partner } from './partneriData';
import { useConveyorDrag } from './useConveyorDrag';
import { usePartnerPreview } from './usePartnerPreview';

// Kapljice ispod slova naslova (u % slike naslova), svaka svojim ritmom.
const TITLE_DROPS = [
  { left: 0.0, top: 83.33, duration: 5.2, delay: 0.4 },
  { left: 15.38, top: 91.67, duration: 6.4, delay: 4.1 },
  { left: 36.54, top: 91.67, duration: 4.6, delay: 1.2 },
  { left: 46.15, top: 83.33, duration: 7, delay: 3.8 },
  { left: 61.54, top: 91.67, duration: 5.8, delay: 2.9 },
  { left: 80.77, top: 83.33, duration: 4.9, delay: 0.9 },
  { left: 96.15, top: 100.0, duration: 6.7, delay: 5 },
];

// Jedan krug trake mora da bude bar ovoliko tankova (8 x 375 = 3000 px dizajna),
// da traka ne ostane prazna ni na sirokim ekranima.
const MIN_TANKS_PER_LOOP = 8;
// Koliko tankova ima red dok partneri nisu ubaceni (kao u Figmi).
const EMPTY_ROW_TANKS = 4;
// Brzina trake: jedan tank (375 px dizajna) za ovoliko sekundi.
const SECONDS_PER_TANK = 5;
// Srafovi na traci su na svakih 110 px dizajna, dovoljno da pokriju sirok ekran.
const SCREW_COUNT = 30;

// Mehurici u velikom tanku: tank je nacrtan u mrezi od 80 x 70 piksela, a mehurici se dizu kroz
// kolone 28-51, redove 10-46 tecnosti. Logo pokrovitelja je krug sa sredistem u koloni 12 tog
// prostora (40 u tanku); mehurici ga zaobilaze u luku (BUBBLE_LOGO_RADIUS = poluprecnik loga sa
// ivicom i malo vazduha), pa se vrate na svoju kolonu.
const BUBBLE_COLUMNS = [0, 2, 5, 8, 11, 13, 16, 19, 21, 23];
const BUBBLE_LOGO_CENTER = 12;
const BUBBLE_LOGO_RADIUS = 11.5;

// Uvek isti "slucajni" raspored (seed), da se mehurici ne menjaju pri svakom renderu.
const createRandom = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

const random = createRandom(2026);
const BUBBLES = BUBBLE_COLUMNS.map((column) => {
  const duration = 3 + random() * 4;
  // Koliko piksela mehuric skrene u stranu kod sredine loga (na stranu bliziju svojoj koloni).
  const offset = column - BUBBLE_LOGO_CENTER;
  const side = offset === 0 ? (random() < 0.5 ? -1 : 1) : Math.sign(offset);
  const shift = Math.max(0, BUBBLE_LOGO_RADIUS - Math.abs(offset)) * side;
  return {
    column,
    shift,
    height: random() < 0.6 ? 1 : 2,
    duration,
    // Negativno kasnjenje: mehurici su odmah rasporedjeni po celom tanku.
    delay: -random() * duration,
  };
});

type TankSlot = Partner | null;

// Zvanicni logoi u boji: u tanku vertikalni, u kartici horizontalni (oba beli na plavom).
const SPONSOR: Partner = {
  name: 'Nordeus fondacija',
  logo: pokroviteljLogo,
  previewLogo: pokroviteljKarticaLogo,
  url: 'https://nordeusfondacija.org',
};

type PreviewControls = ReturnType<typeof usePartnerPreview>;

// Dogadjaji za link na tanku: mis otvara/zatvara karticu, a fokus samo sa tastature
// (fokus posle klika misem ili povratka na tab ne sme da je vrati).
const previewHandlers = (preview: PreviewControls, partner: Partner, kind: string) => ({
  onPointerEnter: (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse') preview.open(partner, kind, event.currentTarget);
  },
  onPointerLeave: (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse') preview.leave(event.clientY);
  },
  onFocus: (event: FocusEvent<HTMLElement>) => {
    if (event.currentTarget.matches(':focus-visible')) preview.open(partner, kind, event.currentTarget);
  },
  onBlur: preview.hide,
  onClick: preview.hide,
});

const PreviewCard = ({ preview }: { preview: PreviewControls }) =>
  preview.preview && (
    <PartnerPreview
      preview={preview.preview}
      onPointerEnter={preview.cancelHide}
      onPointerLeave={preview.hide}
      onOpen={preview.hide}
    />
  );

const fillLoop = (partners: Partner[]): TankSlot[] => {
  const row: TankSlot[] = partners.length > 0 ? partners : Array(EMPTY_ROW_TANKS).fill(null);
  const repeats = Math.ceil(MIN_TANKS_PER_LOOP / row.length);
  return Array.from({ length: repeats }, () => row).flat();
};

const Conveyor = ({ partners, kind }: { partners: Partner[]; kind: string }) => {
  const loop = fillLoop(partners);
  const preview = usePartnerPreview();
  const { trackRef, screwsRef, isDragging, handlers } = useConveyorDrag(
    loop.length * SECONDS_PER_TANK,
    preview.preview !== null,
  );
  const { hide } = preview;

  // Prevlacenje trake zatvara karticu (tank odlazi od nje).
  useEffect(() => {
    if (isDragging) hide();
  }, [isDragging, hide]);

  return (
    <div
      className={`partneri-conveyor ${isDragging ? 'partneri-conveyor--dragging' : ''}`}
      {...handlers}
    >
      <div className="partneri-conveyor-belt" />

      <div className="partneri-conveyor-screws" ref={screwsRef}>
        {Array.from({ length: SCREW_COUNT }, (_, index) => (
          // Svaki drugi sraf je okrenut za 45° ("+" i "x"), kao u Figmi.
          <span
            className={`partneri-screw ${index % 2 ? 'partneri-screw--tilted' : ''}`}
            style={{ '--partneri-screw-index': index } as CSSProperties}
            key={index}
          >
            <img className="partneri-screw-img" src={srafImg} alt="" draggable={false} />
          </span>
        ))}
      </div>

      {/* Krug je ponovljen dva puta, pa pomeranje za -50% izgleda beskonacno. */}
      <div className="partneri-conveyor-track" ref={trackRef}>
        {[...loop, ...loop].map((partner, index) => {
          // Ponovljeni tankovi su samo popuna trake: nisu za citace ekrana ni za Tab.
          const copy = index >= partners.length;
          const logo = partner && <img className="partneri-logo" src={partner.logo} alt="" draggable={false} />;
          return (
            <div className="partneri-tank" aria-hidden={copy || undefined} key={index}>
              <img className="partneri-tank-img" src={tankImg} alt="" draggable={false} />
              {partner?.url ? (
                <a
                  className="partneri-tank-logo partneri-tank-logo--link"
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  tabIndex={copy ? -1 : undefined}
                  aria-label={`${partner.name} (otvara se u novom tabu)`}
                  {...previewHandlers(preview, partner, kind)}
                >
                  {logo}
                </a>
              ) : (
                // Partner bez sajta: ista kartica pri prelasku misem, samo bez linka u njoj.
                partner && (
                  <div
                    className="partneri-tank-logo"
                    role="img"
                    aria-label={partner.name}
                    {...previewHandlers(preview, partner, kind)}
                  >
                    {logo}
                  </div>
                )
              )}
            </div>
          );
        })}
      </div>

      <PreviewCard preview={preview} />
    </div>
  );
};

const Partneri = () => {
  const sponsorPreview = usePartnerPreview();

  return (
    <section id="partneri" className="partneri">
      <span className="partneri-title-wrap">
        <img className="partneri-title" src={naslovImg} alt="Partneri" draggable={false} />
        <span className="partneri-title-drops" aria-hidden="true">
          {TITLE_DROPS.map((drop, index) => (
            <span
              className="partneri-title-drop"
              key={index}
              style={{ left: `${drop.left}%`, top: `${drop.top}%`, '--partneri-drop-duration': `${drop.duration}s`, '--partneri-drop-delay': `${drop.delay}s` } as CSSProperties}
            />
          ))}
        </span>
      </span>

      <div className="partneri-pokrovitelj">
        <img
          className="partneri-pokrovitelj-label"
          src={pokroviteljLabel}
          alt="Pokrovitelj"
          draggable={false}
        />
        <div className="partneri-pokrovitelj-tank">
          <img
            className="partneri-pokrovitelj-tank-img"
            src={tenkPokroviteljImg}
            alt=""
            draggable={false}
          />
          {/* Logo pokrovitelja pluta u tecnosti (iza mehurica). */}
          <span className="partneri-sponsor-logo">
            <img className="partneri-sponsor-logo-img" src={pokroviteljLogo} alt="" draggable={false} />
          </span>
          {/* Ceo tank pokrovitelja vodi na njegov sajt. */}
          <a
            className="partneri-sponsor-link"
            href={SPONSOR.url}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            aria-label={`${SPONSOR.name} (otvara se u novom tabu)`}
            {...previewHandlers(sponsorPreview, SPONSOR, 'Pokrovitelj')}
          />
          <PreviewCard preview={sponsorPreview} />
          <div className="partneri-bubbles" aria-hidden="true">
            {/* Spoljni sloj skrece mehuric oko loga, unutrasnji ga dize (isto trajanje i kasnjenje). */}
            {BUBBLES.map((bubble, index) => (
              <span
                className="partneri-bubble-path"
                style={
                  {
                    '--partneri-bubble-column': bubble.column,
                    '--partneri-bubble-shift': bubble.shift,
                    '--partneri-bubble-height': bubble.height,
                    '--partneri-bubble-duration': `${bubble.duration.toFixed(2)}s`,
                    '--partneri-bubble-delay': `${bubble.delay.toFixed(2)}s`,
                  } as CSSProperties
                }
                key={index}
              >
                <span className="partneri-bubble" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {PARTNER_CATEGORIES.map((category) => (
        <div className={`partneri-category partneri-category--${category.id}`} key={category.id}>
          <img
            className="partneri-category-label"
            src={category.label}
            alt={category.title}
            draggable={false}
          />
          <Conveyor partners={category.partners} kind={category.title} />
        </div>
      ))}
    </section>
  );
};

export default Partneri;
