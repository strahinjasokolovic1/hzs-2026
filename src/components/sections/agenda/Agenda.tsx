import { useEffect, useRef, useState, type CSSProperties } from 'react';
import dusa1Img from '@/assets/agenda/dusa-1.png';
import dusa2Img from '@/assets/agenda/dusa-2.png';
import dusa3Img from '@/assets/agenda/dusa-3.png';
import karticaImg from '@/assets/agenda/kartica-bez-vijuga.png';
import naslovImg from '@/assets/agenda/naslov.png';
import strelicaVrhImg from '@/assets/agenda/strelica-vrh.png';
import './Agenda.scss';
import { useSoulDrag } from './useSoulDrag';
import {
  AGENDA_EVENTS,
  formatDaysUntil,
  getAgendaStatuses,
  splitDate,
  todayIso,
  type AgendaStatus,
} from './agendaData';

// Kapljice ispod slova naslova (u % slike naslova 1230 x 290), svaka svojim ritmom.
const TITLE_DROPS = [
  { left: 0.0, top: 100.0, duration: 5.2, delay: 0.4 },
  { left: 9.76, top: 100.0, duration: 6.4, delay: 4.1 },
  { left: 19.51, top: 96.55, duration: 4.6, delay: 1.2 },
  { left: 44.72, top: 96.55, duration: 7, delay: 3.8 },
  { left: 53.66, top: 89.66, duration: 5.8, delay: 2.9 },
  { left: 68.29, top: 96.55, duration: 4.9, delay: 0.9 },
  { left: 78.86, top: 93.1, duration: 6.7, delay: 5 },
  { left: 95.12, top: 100.0, duration: 5.5, delay: 0.1 },
];

// Pozicije kartica (gornji levi ugao) iz Figme, po redosledu dogadjaja: desktop (1440) i mobilni (390).
const CARD_POSITIONS = {
  desktop: [
    [230, 256],
    [895, 256],
    [1027, 519],
    [543, 519],
    [59, 519],
    [543, 782],
  ],
  mobile: [
    [17, 139],
    [195, 259],
    [17, 379],
    [17, 499],
    [195, 619],
    [106, 739],
  ],
} as const;

type Layout = keyof typeof CARD_POSITIONS;
type Point = readonly [number, number];

// Linije izmedju dogadjaja (sredina linije, u px dizajna), od jedne kartice do sledece; poslednja tacka je vrh strelice.
const CONNECTORS: Record<Layout, Point[][]> = {
  desktop: [
    [[599, 331], [895, 331]],
    [[1211, 407], [1211, 519]],
    [[1027, 594], [912, 594]],
    [[543, 594], [428, 594]],
    [[259, 670], [259, 857], [543, 857]],
  ],
  mobile: [
    [[195, 176], [284, 176], [284, 259]],
    [[284, 332], [284, 417], [195, 417]],
    [[106, 452], [106, 499]],
    [[195, 536], [284, 536], [284, 619]],
    [[284, 692], [284, 716], [195, 716], [195, 739]],
  ],
};

// Debljina linije i velicina vrha strelice (duzina x sirina) iz Figme.
const LINE_STYLE: Record<Layout, { thickness: number; headLength: number; headWidth: number }> = {
  desktop: { thickness: 14, headLength: 20, headWidth: 73 },
  mobile: { thickness: 6, headLength: 10, headWidth: 38 },
};

// Ritam pojavljivanja: kartica po kartica, a linija posle svoje kartice.
const CARD_STEP_S = 0.35;
// Koliki deo vrha strelice ostaje bez linije ispod (ostatak linija prolazi ispod vrha).
const HEAD_UNDERLAP = 0.4;
const SEGMENT_S = 0.12;

// Signal kroz linije: brzina u px dizajna po sekundi (na telefonu srazmerno manja) i pauza dok se linije iscrtavaju.
const SIGNAL_SPEED: Record<Layout, number> = { desktop: 140, mobile: 52 };
const SIGNAL_START_DELAY_MS = 2600;

type Direction = 'right' | 'left' | 'down' | 'up';

const directionOf = ([x1, y1]: Point, [x2, y2]: Point): Direction => {
  if (y1 === y2) return x2 > x1 ? 'right' : 'left';
  return y2 > y1 ? 'down' : 'up';
};

const HEAD_ROTATION: Record<Direction, number> = { right: 0, down: 90, left: 180, up: 270 };

interface Segment {
  x: number;
  y: number;
  width: number;
  height: number;
  direction: Direction;
  delay: number;
}

// Pravi pravougaonike linije (sa debljinom) i vrh strelice; poslednji deo je skracen za duzinu vrha.
const buildConnector = (points: Point[], layout: Layout, order: number) => {
  const { thickness, headLength } = LINE_STYLE[layout];
  const half = thickness / 2;
  const segments: Segment[] = [];
  const startDelay = order * CARD_STEP_S + 0.25;

  for (let i = 0; i < points.length - 1; i += 1) {
    const [fromX, fromY] = points[i];
    const direction = directionOf(points[i], points[i + 1]);
    const sign = direction === 'right' || direction === 'down' ? 1 : -1;
    let [toX, toY] = points[i + 1];
    // Poslednji deo se zavrsava ispod vrha strelice (kao u Figmi linija ide do ~60% vrha), da popuni
    // udubljenje na zadnjem delu vrha.
    if (i === points.length - 2) {
      const shorten = headLength * HEAD_UNDERLAP;
      if (direction === 'right' || direction === 'left') toX -= sign * shorten;
      else toY -= sign * shorten;
    }
    // Posle skretanja deo pocinje pola debljine ranije, da ugao bude pun.
    const back = i > 0 ? half : 0;
    if (direction === 'right' || direction === 'left') {
      const x1 = fromX - sign * back;
      segments.push({
        x: Math.min(x1, toX),
        y: fromY - half,
        width: Math.abs(toX - x1),
        height: thickness,
        direction,
        delay: startDelay + i * SEGMENT_S,
      });
    } else {
      const y1 = fromY - sign * back;
      segments.push({
        x: fromX - half,
        y: Math.min(y1, toY),
        width: thickness,
        height: Math.abs(toY - y1),
        direction,
        delay: startDelay + i * SEGMENT_S,
      });
    }
  }

  const tip = points[points.length - 1];
  const lastDirection = directionOf(points[points.length - 2], tip);
  return {
    segments,
    head: {
      x: tip[0],
      y: tip[1],
      rotation: HEAD_ROTATION[lastDirection],
      delay: startDelay + (points.length - 1) * SEGMENT_S,
    },
  };
};

// Vidljivi deo linije: od kartice do pocetka vrha strelice (signal i dusa "Danas" ne ulaze u vrh).
const visiblePath = (points: Point[], layout: Layout): Point[] => {
  const { headLength } = LINE_STYLE[layout];
  const last = points[points.length - 1];
  const before = points[points.length - 2];
  const direction = directionOf(before, last);
  const back = { right: [-headLength, 0], left: [headLength, 0], down: [0, -headLength], up: [0, headLength] }[direction];
  return [...points.slice(0, -1), [last[0] + back[0], last[1] + back[1]]];
};

const pathLength = (points: Point[]) =>
  points.slice(1).reduce((sum, point, i) => sum + Math.abs(point[0] - points[i][0]) + Math.abs(point[1] - points[i][1]), 0);

// Tacka na izlomljenoj liniji na udaljenosti distance od pocetka.
const pointAtDistance = (points: Point[], distance: number): Point => {
  let left = distance;
  for (let i = 1; i < points.length; i += 1) {
    const [x1, y1] = points[i - 1];
    const [x2, y2] = points[i];
    const length = Math.abs(x2 - x1) + Math.abs(y2 - y1);
    if (left <= length) {
      const t = length === 0 ? 0 : left / length;
      return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
    }
    left -= length;
  }
  return points[points.length - 1];
};

// Signal: sve vidljive linije redom, kao jedna putanja (kroz kartice "preskace" na sledecu liniju).
const SIGNAL_PATHS: Record<Layout, Point[][]> = {
  desktop: CONNECTORS.desktop.map((points) => visiblePath(points, 'desktop')),
  mobile: CONNECTORS.mobile.map((points) => visiblePath(points, 'mobile')),
};

const signalPointAt = (layout: Layout, distance: number): Point => {
  let left = distance;
  for (const path of SIGNAL_PATHS[layout]) {
    const length = pathLength(path);
    if (left <= length) return pointAtDistance(path, left);
    left -= length;
  }
  const lastPath = SIGNAL_PATHS[layout][SIGNAL_PATHS[layout].length - 1];
  return lastPath[lastPath.length - 1];
};

const SIGNAL_LENGTH: Record<Layout, number> = {
  desktop: SIGNAL_PATHS.desktop.reduce((sum, path) => sum + pathLength(path), 0),
  mobile: SIGNAL_PATHS.mobile.reduce((sum, path) => sum + pathLength(path), 0),
};

const SOULS = [
  { image: dusa2Img, className: 'agenda-dusa--1' },
  { image: dusa3Img, className: 'agenda-dusa--2' },
  { image: dusa1Img, className: 'agenda-dusa--3' },
];

const STATUS_LABEL: Record<AgendaStatus, string> = {
  done: 'Završeno',
  ongoing: 'U toku',
  next: '',
  upcoming: '',
};

const Agenda = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  // Duse mogu da se prevuku bilo gde unutar platna (i dalje lebde).
  const souls = useSoulDrag(SOULS.length, canvasRef);
  // Agenda se "iscrta" kad prvi put udje u ekran.
  // Bez IntersectionObserver-a (stari browseri) agenda je odmah prikazana.
  const [isRevealed, setIsRevealed] = useState<boolean>(() => !('IntersectionObserver' in window));
  // Da li je agenda trenutno u ekranu (signal radi samo tada).
  const [isInView, setIsInView] = useState<boolean>(() => !('IntersectionObserver' in window));
  const [today] = useState<string>(() => todayIso());
  const statuses = getAgendaStatuses(AGENDA_EVENTS, today);
  const signalRefs = useRef<Record<Layout, HTMLSpanElement | null>>({ desktop: null, mobile: null });
  const signalDelayDoneRef = useRef<boolean>(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setIsInView(visible);
        if (visible) setIsRevealed(true);
      },
      { threshold: 0.2 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Signal kroz linije: rAF pomera svetli piksel po putanji, u koracima od jedne debljine linije.
  useEffect(() => {
    if (!isInView || !isRevealed) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frameId = 0;
    // Prvi put signal krene tek kad se linije iscrtaju.
    const startAt = performance.now() + (signalDelayDoneRef.current ? 0 : SIGNAL_START_DELAY_MS);
    signalDelayDoneRef.current = true;
    // Signal se pomera u koracima, pa se stil menja samo kad predje na sledeci korak.
    const lastStep: Partial<Record<Layout, string>> = {};

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - startAt) / 1000;
      (Object.keys(SIGNAL_PATHS) as Layout[]).forEach((layout) => {
        const element = signalRefs.current[layout];
        if (!element) return;
        const step = LINE_STYLE[layout].thickness;
        const distance = Math.floor(((elapsed * SIGNAL_SPEED[layout]) % SIGNAL_LENGTH[layout]) / step) * step;
        const key = `${distance}:${now < startAt}`;
        if (lastStep[layout] === key) return;
        lastStep[layout] = key;
        const [x, y] = signalPointAt(layout, distance);
        element.style.setProperty('--agenda-x', String(x));
        element.style.setProperty('--agenda-y', String(y));
        element.style.opacity = now < startAt ? '0' : '1';
      });
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, isRevealed]);

  return (
    <section id="agenda" className={`agenda ${isRevealed ? 'agenda--revealed' : ''}`} ref={sectionRef}>
      <div className="agenda-canvas" ref={canvasRef}>
        <img className="agenda-title" src={naslovImg} alt="Agenda" draggable={false} />
        <span className="agenda-title agenda-title-drops" aria-hidden="true">
          {TITLE_DROPS.map((drop, index) => (
            <span
              className="agenda-title-drop"
              key={index}
              style={{ left: `${drop.left}%`, top: `${drop.top}%`, '--agenda-drop-duration': `${drop.duration}s`, '--agenda-drop-delay': `${drop.delay}s` } as CSSProperties}
            />
          ))}
        </span>

        {SOULS.map((soul, index) => (
          <span
            className={`agenda-dusa ${soul.className} ${souls.draggingIndex === index ? 'agenda-dusa--dragging' : ''}`}
            style={
              {
                '--agenda-drag-x': souls.offsets[index].x,
                '--agenda-drag-y': souls.offsets[index].y,
              } as CSSProperties
            }
            key={soul.className}
            aria-hidden="true"
            {...souls.handlers(index)}
          >
            <span className="agenda-dusa-float">
              <img className="agenda-dusa-img" src={soul.image} alt="" draggable={false} />
            </span>
          </span>
        ))}

        {(Object.keys(CONNECTORS) as Layout[]).map((layout) => (
          <div className={`agenda-lines agenda-lines--${layout}`} aria-hidden="true" key={layout}>
            {CONNECTORS[layout].map((points, index) => {
              const { segments, head } = buildConnector(points, layout, index);
              return (
                <span className="agenda-connector" key={index}>
                  {segments.map((segment, segmentIndex) => (
                    <span
                      className={`agenda-line agenda-line--${segment.direction}`}
                      style={
                        {
                          '--agenda-x': segment.x,
                          '--agenda-y': segment.y,
                          '--agenda-w': segment.width,
                          '--agenda-h': segment.height,
                          '--agenda-delay': `${segment.delay}s`,
                        } as CSSProperties
                      }
                      key={segmentIndex}
                    />
                  ))}
                  <span
                    className="agenda-head"
                    style={
                      {
                        '--agenda-x': head.x,
                        '--agenda-y': head.y,
                        '--agenda-rotation': `${head.rotation}deg`,
                        '--agenda-delay': `${head.delay}s`,
                      } as CSSProperties
                    }
                  >
                    <img className="agenda-head-img" src={strelicaVrhImg} alt="" draggable={false} />
                  </span>
                </span>
              );
            })}
            <span
              className="agenda-signal"
              ref={(element) => {
                signalRefs.current[layout] = element;
              }}
            />
          </div>
        ))}

        <ol className="agenda-events">
          {AGENDA_EVENTS.map((event, index) => {
            const { status, daysUntil } = statuses[index];
            const start = splitDate(event.start);
            const end = splitDate(event.end);
            const isRange = event.start !== event.end && !event.showStartOnly;
            const badge = status === 'next' ? formatDaysUntil(daysUntil) : STATUS_LABEL[status];
            return (
              <li
                className={`agenda-event agenda-event--${status}`}
                style={
                  {
                    '--agenda-dx': CARD_POSITIONS.desktop[index][0],
                    '--agenda-dy': CARD_POSITIONS.desktop[index][1],
                    '--agenda-mx': CARD_POSITIONS.mobile[index][0],
                    '--agenda-my': CARD_POSITIONS.mobile[index][1],
                    '--agenda-delay': `${index * CARD_STEP_S}s`,
                  } as CSSProperties
                }
                key={event.id}
              >
                <img className="agenda-event-card" src={karticaImg} alt="" draggable={false} />
                {/* Vijuge su tecnost u cevi: gornje i donje teku na jednu stranu, srednje na drugu. */}
                <span className="agenda-liquid" aria-hidden="true">
                  <span className="agenda-flow agenda-flow--outer" />
                  <span className="agenda-flow agenda-flow--middle" />
                </span>
                <time className="agenda-event-date" dateTime={event.start}>
                  <span>{start.day}</span>
                  <span>{start.month}</span>
                </time>
                <span className="agenda-event-name">
                  <span className="agenda-event-name-text">{event.name}</span>
                </span>
                {isRange ? (
                  <time className="agenda-event-date agenda-event-date--end" dateTime={event.end}>
                    <span>{end.day}</span>
                    <span>{end.month}</span>
                  </time>
                ) : (
                  // Prazno mesto iste sirine kao datum, da naziv bude tacno na sredini kartice.
                  <span className="agenda-event-date agenda-event-date--empty" aria-hidden="true" />
                )}
                {badge && <span className={`agenda-event-badge agenda-event-badge--${status}`}>{badge}</span>}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Agenda;
