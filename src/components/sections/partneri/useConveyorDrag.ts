import { useEffect, useRef, useState, type PointerEvent } from 'react';

// Koliko piksela mis/prst mora da se pomeri da bi se racunalo kao prevlacenje.
const DRAG_THRESHOLD = 5;

interface ConveyorDrag {
  pointerId: number;
  startX: number;
  startOffset: number;
  moved: boolean;
}

// Traka se sama pomera ulevo (pola trake za loopSeconds sekundi), a moze i da se prevlaci.
// Track sadrzi tankove dva puta, pa je pola njegove sirine jedan pun krug.
// Srafovi se okrecu kao valjci pod trakom: valjak je sirok koliko i razmak izmedju srafova (susedni
// se dodiruju), a obod mu ide istom brzinom kao traka (i pri prevlacenju). Da se racuna sa velicinom
// samog srafa, vrteo bi se ~4x brze nego sto se traka krece. Koraci od 45°, da pikseli ostanu ostri.
export const useConveyorDrag = (loopSeconds: number) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const screwsRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef<number>(0);
  // Ukupan put trake (bez vracanja na pocetak kruga), za ugao srafova.
  const travelRef = useRef<number>(0);
  const dragRef = useRef<ConveyorDrag | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    let lastTime = performance.now();
    let previousOffset = offsetRef.current;

    const tick = (now: number) => {
      const track = trackRef.current;
      if (track) {
        const loopWidth = track.scrollWidth / 2;
        if (!reduceMotion && !dragRef.current && loopWidth > 0) {
          offsetRef.current -= (loopWidth / loopSeconds) * ((now - lastTime) / 1000);
        }
        travelRef.current += offsetRef.current - previousOffset;
        if (loopWidth > 0) {
          offsetRef.current = (((offsetRef.current % loopWidth) + loopWidth) % loopWidth) - loopWidth;
        }
        previousOffset = offsetRef.current;
        track.style.transform = `translateX(${offsetRef.current}px)`;

        const screws = screwsRef.current;
        const first = screws?.firstElementChild as HTMLElement | null;
        const second = first?.nextElementSibling as HTMLElement | null;
        const radius = first && second ? (second.offsetLeft - first.offsetLeft) / 2 : 0;
        if (screws && radius > 0) {
          const angle = ((travelRef.current / radius) * 180) / Math.PI;
          screws.style.setProperty('--partneri-screw-angle', `${Math.round(angle / 45) * 45}deg`);
        }
      }
      lastTime = now;
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [loopSeconds]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: offsetRef.current,
      moved: false,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(deltaX) > DRAG_THRESHOLD) {
      drag.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
    }
    if (drag.moved) {
      offsetRef.current = drag.startOffset + deltaX;
    }
  };

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setIsDragging(false);
  };

  return {
    trackRef,
    screwsRef,
    isDragging,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
    },
  };
};
