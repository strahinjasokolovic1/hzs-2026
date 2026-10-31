import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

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

// Klatno: period njihanja i prigusenje.
const SWING_PERIOD_S = 1.7;
const SWING_OMEGA_SQ = ((2 * Math.PI) / SWING_PERIOD_S) ** 2;
const SWING_DAMPING = 1.1;
// Izmereno: posle guranja brzinom v pauk se zanjise do ~v * 0.117 stepeni.
const PUSH_REACH_PER_VELOCITY = 0.117;
// Samo od sebe se zanjise malo (~8 stepeni), a na klik jace (~25 stepeni).
const SWAY_VELOCITY = -8 / PUSH_REACH_PER_VELOCITY;
const CLICK_VELOCITY = -25 / PUSH_REACH_PER_VELOCITY;

// Easter egg: klik na pauka pusti Spider-Man temu (fajl u public/; ako ga nema, samo se zanjise).
const SPIDERMAN_THEME_URL = '/spiderman-tema.mp3';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Ceo stepen (pikselski koraci); CSS rotate je u smeru kazaljke, pa je udesno negativan ugao.
const applyAngle = (swingEl: HTMLElement | null, angle: number) => {
  if (swingEl) swingEl.style.rotate = `${-Math.round(angle)}deg`;
};

interface PravilnikPaukProps {
  sectionRef: RefObject<HTMLElement | null>;
}

// Pauk se spusti niz nit sa naslova kad se sekcija vidi, pa se povremeno zanjise. Klik na njega
// pusti Spider-Man temu (drugi klik je zaustavi) i jace ga zanjise.
const PravilnikPauk = ({ sectionRef }: PravilnikPaukProps) => {
  // Bez observera pauk je odmah dole.
  const [isDown, setIsDown] = useState<boolean>(() => !('IntersectionObserver' in window));
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const swingRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  // Stanje klatna (ugao u stepenima, pozitivno = udesno) zivi van React-a, da se ne renderuje svaki frejm.
  const swing = useRef({ angle: 0, velocity: 0, frame: 0, last: 0 });

  // velocity: brzina guranja ulevo (njihanje krece iz trenutnog ugla).
  const startSwing = useCallback((velocity: number) => {
    const state = swing.current;
    const swingEl = swingRef.current;
    state.velocity = velocity;
    state.last = 0;
    if (prefersReducedMotion()) {
      state.angle = 0;
      state.velocity = 0;
      applyAngle(swingEl, 0);
      return;
    }
    const tick = (time: number) => {
      const dt = state.last ? Math.min(0.05, (time - state.last) / 1000) : 0;
      state.last = time;
      state.velocity += (-SWING_OMEGA_SQ * state.angle - SWING_DAMPING * state.velocity) * dt;
      state.angle += state.velocity * dt;
      applyAngle(swingEl, state.angle);
      if (Math.abs(state.angle) > 0.8 || Math.abs(state.velocity) > 2.5) {
        state.frame = window.requestAnimationFrame(tick);
      } else {
        state.angle = 0;
        state.velocity = 0;
        state.frame = 0;
        applyAngle(swingEl, 0);
      }
    };
    window.cancelAnimationFrame(state.frame);
    state.frame = window.requestAnimationFrame(tick);
  }, []);

  const toggleTheme = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(SPIDERMAN_THEME_URL);
      audioRef.current.addEventListener('ended', () => setIsPlaying(false));
    }
    const audio = audioRef.current;
    if (audio.paused) {
      audio.currentTime = 0;
      audio.play().then(
        () => setIsPlaying(true),
        () => {
          // Fajl se nije ucitao (npr. kliknuto pre nego sto je dodat): sledeci klik pravi novi audio.
          audioRef.current = null;
          setIsPlaying(false);
        },
      );
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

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

  // Povremeno njihanje: samo kad pauk miruje (ne dok se vec njise).
  useEffect(() => {
    if (!isDown) return;
    const push = () => {
      if (swing.current.frame) return;
      startSwing(SWAY_VELOCITY);
    };
    const firstId = window.setTimeout(push, FIRST_SWAY_MS);
    const intervalId = window.setInterval(push, SWAY_EVERY_MS);
    return () => {
      window.clearTimeout(firstId);
      window.clearInterval(intervalId);
    };
  }, [isDown, startSwing]);

  // Pri izlasku sa stranice: stani sa njihanjem i muzikom.
  useEffect(() => {
    const state = swing.current;
    return () => {
      window.cancelAnimationFrame(state.frame);
      audioRef.current?.pause();
    };
  }, []);

  const handleClick = () => {
    if (!isDown) return;
    toggleTheme();
    startSwing(CLICK_VELOCITY);
  };

  return (
    <div className={`pravilnik-spider ${isDown ? 'pravilnik-spider--down' : ''}`}>
      <div className="pravilnik-spider-swing" ref={swingRef}>
        <span className="pravilnik-spider-thread" aria-hidden="true" />
        <button
          type="button"
          className="pravilnik-spider-button"
          onClick={handleClick}
          aria-label={isPlaying ? 'Pauk: zaustavi muziku' : 'Pauk'}
          aria-pressed={isPlaying}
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
    </div>
  );
};

export default PravilnikPauk;
