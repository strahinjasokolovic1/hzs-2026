import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type RefObject } from 'react';
import zidImg from '@/assets/pravilnik/zid-rupa.png';

// Pauk je nacrtan u mrezi 19 x 16 piksela, glavom nadole (visi na niti za stomak).
// # telo, g odsjaj na stomaku, e oci.
const SPIDER_ROWS = [
  '........###........',
  '.......#####.......',
  '......#g#####......',
  '......#g#####......',
  '......#######......',
  '..##...#####...##..',
  '.#..#...###...#..#.',
  '#....#..###..#....#',
  '..###.#######.###..',
  '.#...#########...#.',
  '#....###e#e###....#',
  '..###..#####..###..',
  '.#....#.#.#.#....#.',
  '.#..##.......##..#.',
  '...#...........#...',
  '...#...........#...',
];

const SPIDER_COLORS: Record<string, string> = { '#': 'var(--pravilnik-spider-body)', g: 'var(--pravilnik-spider-shine)', e: 'var(--pravilnik-spider-eye)' };

// Susedni pikseli iste boje u redu su jedan pravougaonik (manje SVG elemenata).
const SPIDER_RECTS = SPIDER_ROWS.flatMap((row, y) => {
  const rects: { x: number; y: number; width: number; fill: string }[] = [];
  for (let x = 0; x < row.length; ) {
    const color = SPIDER_COLORS[row[x]];
    let end = x + 1;
    while (end < row.length && row[end] === row[x]) end += 1;
    if (color) rects.push({ x, y, width: end - x, fill: color });
    x = end;
  }
  return rects;
});

// Spustanje traje ovoliko (isto kao tranzicija niti u Pravilnik.scss), pa se pauk prvi put zanjise.
const DROP_MS = 1600;
const FIRST_SWAY_MS = DROP_MS + 500;
const SWAY_EVERY_MS = 7000;

// Klatno: period njihanja i prigusenje. Pri samom njihanju i na klik pauk se gurne ulevo (od zida),
// tako jako da ga klatno na povratku donese malo preko ivice zida (vidi getPushVelocity).
const SWING_PERIOD_S = 1.7;
const SWING_OMEGA_SQ = ((2 * Math.PI) / SWING_PERIOD_S) ** 2;
const SWING_DAMPING = 1.1;
// Izmereno: posle guranja brzinom v pauk se na drugoj strani zanjise do ~v * 0.117 stepeni.
const PUSH_REACH_PER_VELOCITY = 0.117;
const getPushVelocity = (grabAngle: number) => -(grabAngle + 3) / PUSH_REACH_PER_VELOCITY;
// Pauk se drzi za zid ovoliko, pa se pusti i njise nazad.
const GRAB_HOLD_MS = 450;
// Najveci ugao kad se pauk povuce rukom.
const MAX_DRAG_ANGLE = 60;
// Pomeraj (px) posle kog je to povlacenje, a ne klik.
const DRAG_THRESHOLD = 5;
// Posle njihanja koje je pokrenuo korisnik pauk otpuzi u rupu (isto kao animacija u Pravilnik.scss),
// pa se ponovo spusti sa naslova.
const CRAWL_MS = 1800;
// Posle puzanja pauk je kratko sakriven (nit skupljena), pa se ponovo spusti sa naslova.
const REDESCEND_DELAY_MS = 250;

const PRAVILNIK_PDF_URL = '/pravilnik.pdf';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Ceo stepen (pikselski koraci); CSS rotate je u smeru kazaljke, pa je udesno negativan ugao.
const applyAngle = (swingEl: HTMLElement | null, angle: number) => {
  if (swingEl) swingEl.style.rotate = `${-Math.round(angle)}deg`;
};

// Ugao pri kom pauk (desnom ivicom) dodirne levu ivicu zida (zid je ovalan, pa je ivica malo
// unutar slike).
const getGrabAngle = (spider: HTMLElement | null, wall: HTMLElement | null) => {
  if (!spider || !wall) return 90;
  const radius = spider.offsetTop + spider.offsetHeight / 2;
  const reach = (wall.offsetLeft + wall.offsetWidth * 0.04 - spider.offsetWidth / 2) / radius;
  return (Math.asin(Math.min(1, Math.max(-1, reach))) * 180) / Math.PI;
};

interface PravilnikPaukProps {
  sectionRef: RefObject<HTMLElement | null>;
}

// Pauk se spusti niz nit sa naslova kad se sekcija vidi, pa se povremeno zanjise. Moze i da se uhvati
// i povuce na bilo koju stranu: kad se pusti, njise se kao klatno. Kad se zanjise udesno do probijenog
// zida, uhvati se za njega (zid se tada pojavi i ostaje, sa porukom i dugmetom za pravilnik u rupi).
// Kad se njihanje koje je pokrenuo korisnik (klik, povlacenje) smiri, pauk otpuzi u rupu u zidu, pa
// se ponovo spusti niz nit sa naslova.
const PravilnikPauk = ({ sectionRef }: PravilnikPaukProps) => {
  // Bez observera pauk je odmah dole.
  const [isDown, setIsDown] = useState<boolean>(() => !('IntersectionObserver' in window));
  const [isWallShown, setIsWallShown] = useState<boolean>(false);
  // Broj hvatanja: menja key zida, pa se trzaj zida pokrene iznova.
  const [grabCount, setGrabCount] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  // Puzanje u rupu: pomeraj do sredine rupe (px) i okret glave ka njoj.
  const [crawl, setCrawl] = useState<{ x: number; y: number; rotate: number } | null>(null);
  const isCrawling = useRef(false);
  const holeRef = useRef<HTMLDivElement>(null);

  const anchorRef = useRef<HTMLDivElement>(null);
  const swingRef = useRef<HTMLDivElement>(null);
  const spiderRef = useRef<HTMLButtonElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  // Stanje klatna (ugao u stepenima, pozitivno = udesno) zivi van React-a, da se ne renderuje svaki frejm.
  const swing = useRef({ angle: 0, velocity: 0, holdUntil: 0, frame: 0, last: 0 });
  const drag = useRef({ pointerId: -1, startX: 0, startY: 0, moved: false });

  const grab = useCallback(() => {
    setIsWallShown(true);
    setGrabCount((prev) => prev + 1);
  }, []);

  const stopSwing = () => {
    window.cancelAnimationFrame(swing.current.frame);
    swing.current.frame = 0;
  };

  // Pauk otpuzi do sredine rupe i nestane u njoj; posle toga se ponovo spusti sa naslova.
  // Krece sa mesta gde je pauk (i kad visi pod uglom, uhvacen za zid).
  const crawlIntoHole = useCallback(() => {
    const spider = spiderRef.current;
    const hole = holeRef.current;
    if (!spider || !hole || prefersReducedMotion()) return;
    const from = spider.getBoundingClientRect();
    const to = hole.getBoundingClientRect();
    const x = to.left + to.width / 2 - (from.left + from.width / 2);
    const y = to.top + to.height / 2 - (from.top + from.height / 2);
    // Pauk je u zarotiranoj niti (CSS rotate = -ugao), pa se pomeraj prebaci u njen koordinatni sistem.
    const tilt = (-Math.round(swing.current.angle) * Math.PI) / 180;
    const localX = x * Math.cos(tilt) + y * Math.sin(tilt);
    const localY = -x * Math.sin(tilt) + y * Math.cos(tilt);
    // Glava je dole (0°), pa je okret ugao pravca kretanja umanjen za 90° (i za nagib niti).
    const rotate = (Math.atan2(localY, localX) * 180) / Math.PI - 90;
    isCrawling.current = true;
    setIsWallShown(true);
    setCrawl({ x: localX, y: localY, rotate });
    window.setTimeout(() => {
      isCrawling.current = false;
      swing.current.angle = 0;
      swing.current.velocity = 0;
      applyAngle(swingRef.current, 0);
      setCrawl(null);
      setIsDown(false);
      window.setTimeout(() => setIsDown(true), REDESCEND_DELAY_MS);
    }, CRAWL_MS);
  }, []);

  // push: gurne se ulevo (njihanje samo od sebe, klik); inace se pusti iz trenutnog ugla (posle povlacenja).
  // onDone (njihanje koje je pokrenuo korisnik): pozove se kad se pauk uhvati za zid i malo se drzi
  // (tada ostaje tu, nagnut), ili kad se njihanje smiri ako zid ne dohvati.
  const startSwing = useCallback((push: boolean, onDone?: () => void) => {
    const state = swing.current;
    const swingEl = swingRef.current;
    const grabAngle = getGrabAngle(spiderRef.current, wallRef.current);
    state.velocity = push ? getPushVelocity(grabAngle) : 0;
    state.last = 0;
    if (prefersReducedMotion()) {
      if (push || state.angle >= grabAngle) grab();
      state.angle = 0;
      state.velocity = 0;
      applyAngle(swingEl, 0);
      onDone?.();
      return;
    }
    let isHolding = false;
    const tick = (time: number) => {
      const dt = state.last ? Math.min(0.05, (time - state.last) / 1000) : 0;
      state.last = time;
      // Uhvatio se za zid i drzao se: sa tog mesta krece dalje (puzanje u rupu).
      if (isHolding && onDone && time >= state.holdUntil) {
        state.frame = 0;
        onDone();
        return;
      }
      if (time >= state.holdUntil) {
        isHolding = false;
        const previous = state.angle;
        state.velocity += (-SWING_OMEGA_SQ * state.angle - SWING_DAMPING * state.velocity) * dt;
        state.angle += state.velocity * dt;
        // Upravo stigao do zida krecuci se udesno: uhvati se, drzi se malo, pa se pusti. (Pusten desno
        // od zida se prvo zanjise ulevo, pa se uhvati tek na povratku.)
        if (previous < grabAngle && state.angle >= grabAngle && state.velocity > 0) {
          state.angle = grabAngle;
          state.velocity = 0;
          state.holdUntil = time + GRAB_HOLD_MS;
          isHolding = true;
          grab();
        }
      }
      applyAngle(swingEl, state.angle);
      if (time < state.holdUntil || Math.abs(state.angle) > 0.8 || Math.abs(state.velocity) > 2.5) {
        state.frame = window.requestAnimationFrame(tick);
      } else {
        state.angle = 0;
        state.velocity = 0;
        state.frame = 0;
        applyAngle(swingEl, 0);
        onDone?.();
      }
    };
    window.cancelAnimationFrame(state.frame);
    state.frame = window.requestAnimationFrame(tick);
  }, [grab]);

  // Prvo spustanje: kad sekcija prvi put udje u ekran.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setIsDown(true);
      },
      { threshold: 0.3 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef]);

  // Povremeno njihanje: samo kad pauk miruje (ne dok ga neko drzi ili se vec njise).
  useEffect(() => {
    if (!isDown) return;
    const push = () => {
      if (drag.current.pointerId !== -1 || swing.current.frame || isCrawling.current) return;
      startSwing(true);
    };
    const firstId = window.setTimeout(push, FIRST_SWAY_MS);
    const intervalId = window.setInterval(push, SWAY_EVERY_MS);
    return () => {
      window.clearTimeout(firstId);
      window.clearInterval(intervalId);
    };
  }, [isDown, startSwing]);

  useEffect(() => {
    const state = swing.current;
    return () => window.cancelAnimationFrame(state.frame);
  }, []);

  // Povlacenje: pauk prati prst/mis po krugu oko mesta gde je nit zakacena.
  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (!isDown || isCrawling.current) return;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Bez capture-a povlacenje i dalje radi dok je pokazivac preko pauka.
    }
    drag.current = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, moved: false };
    stopSwing();
    setIsDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const state = drag.current;
    if (event.pointerId !== state.pointerId || !anchorRef.current) return;
    if (!state.moved && Math.hypot(event.clientX - state.startX, event.clientY - state.startY) < DRAG_THRESHOLD) return;
    state.moved = true;
    const anchor = anchorRef.current.getBoundingClientRect();
    const dx = event.clientX - anchor.left;
    const dy = Math.max(1, event.clientY - anchor.top);
    const angle = (Math.atan2(dx, dy) * 180) / Math.PI;
    swing.current.angle = Math.max(-MAX_DRAG_ANGLE, Math.min(MAX_DRAG_ANGLE, angle));
    applyAngle(swingRef.current, swing.current.angle);
  };

  const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerId !== drag.current.pointerId) return;
    const wasDragged = drag.current.moved;
    drag.current.pointerId = -1;
    setIsDragging(false);
    // Pusten iz povucenog polozaja se njise (na bilo koju stranu); klik bez povlacenja ga samo gurne.
    // Kad se smiri, otpuzi u rupu.
    startSwing(!wasDragged, crawlIntoHole);
  };

  return (
    <div
      className={`pravilnik-spider ${isDown ? 'pravilnik-spider--down' : ''} ${crawl ? 'pravilnik-spider--crawl' : ''}`}
      ref={anchorRef}
      style={
        crawl
          ? ({
              '--pravilnik-crawl-x': `${crawl.x}px`,
              '--pravilnik-crawl-y': `${crawl.y}px`,
              '--pravilnik-crawl-rotate': `${crawl.rotate}deg`,
            } as CSSProperties)
          : undefined
      }
    >
      <div className="pravilnik-spider-swing" ref={swingRef}>
        <span className="pravilnik-spider-thread" aria-hidden="true" />
        <button
          type="button"
          className={`pravilnik-spider-button ${isDragging ? 'pravilnik-spider-button--dragging' : ''}`}
          ref={spiderRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Pauk"
          tabIndex={-1}
        >
          <svg
            className="pravilnik-spider-img"
            viewBox={`0 0 ${SPIDER_ROWS[0].length} ${SPIDER_ROWS.length}`}
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            {SPIDER_RECTS.map((rect, index) => (
              <rect x={rect.x} y={rect.y} width={rect.width} height={1} fill={rect.fill} key={index} />
            ))}
          </svg>
        </button>
      </div>

      {/* Rupa u zidu sa belim pukotinama; u njoj su poruka i dugme za pravilnik. */}
      <div className={`pravilnik-wall ${isWallShown ? 'pravilnik-wall--shown' : ''}`} ref={wallRef}>
        <div className={`pravilnik-wall-shake ${grabCount > 1 ? 'pravilnik-wall-shake--grabbed' : ''}`} key={`wall-${grabCount}`}>
          <img className="pravilnik-wall-img" src={zidImg} alt="" draggable={false} />
          <div className="pravilnik-wall-hole" ref={holeRef}>
            <p className="pravilnik-wall-text">Ovde možete skinuti pravilnik!</p>
            <a className="pravilnik-wall-link" href={PRAVILNIK_PDF_URL} download="HZS-pravilnik.pdf">
              Pravilnik (PDF)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PravilnikPauk;
