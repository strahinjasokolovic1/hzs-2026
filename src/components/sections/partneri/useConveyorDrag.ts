import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { observeVisibility } from '@/utils/observeVisibility';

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
// Dok je paused (otvorena kartica partnera), traka stoji da kartica ostane uz svoj tank.
export const useConveyorDrag = (loopSeconds: number, paused = false) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const screwsRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef<number>(0);
  // Ukupan put trake (bez vracanja na pocetak kruga), za ugao srafova.
  const travelRef = useRef<number>(0);
  const dragRef = useRef<ConveyorDrag | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const pausedRef = useRef<boolean>(paused);
  // Posle prevlacenja klik koji browser posalje ne sme da otvori link tanka.
  const suppressClickRef = useRef<boolean>(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    let lastTime = performance.now();
    let previousOffset = offsetRef.current;
    let previousAngle = '';
    // Mere trake i srafova se citaju samo kad se promene (ResizeObserver), ne u svakom frejmu:
    // citanje velicine posle pomeranja trake bi teralo browser da racuna raspored svaki frejm.
    let loopWidth = 0;
    let radius = 0;
    // Dok traka nije na ekranu, petlja ne radi nista (ne pomera traku i ne racuna).
    let isVisible = true;

    const measure = () => {
      const track = trackRef.current;
      loopWidth = track ? track.scrollWidth / 2 : 0;
      const first = screwsRef.current?.firstElementChild as HTMLElement | null;
      const second = first?.nextElementSibling as HTMLElement | null;
      radius = first && second ? (second.offsetLeft - first.offsetLeft) / 2 : 0;
    };
    measure();
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(measure) : null;
    if (trackRef.current) resizeObserver?.observe(trackRef.current);
    if (screwsRef.current) resizeObserver?.observe(screwsRef.current);
    const stopObserving = trackRef.current
      ? observeVisibility(trackRef.current, (visible) => {
          isVisible = visible;
        })
      : () => {};

    const tick = (now: number) => {
      const track = trackRef.current;
      if (track && isVisible) {
        if (!reduceMotion && !dragRef.current && !pausedRef.current && loopWidth > 0) {
          offsetRef.current -= (loopWidth / loopSeconds) * ((now - lastTime) / 1000);
        }
        travelRef.current += offsetRef.current - previousOffset;
        if (loopWidth > 0) {
          offsetRef.current = (((offsetRef.current % loopWidth) + loopWidth) % loopWidth) - loopWidth;
        }
        previousOffset = offsetRef.current;
        track.style.transform = `translateX(${offsetRef.current}px)`;

        const screws = screwsRef.current;
        if (screws && radius > 0) {
          const angle = ((travelRef.current / radius) * 180) / Math.PI;
          const value = `${Math.round(angle / 45) * 45}deg`;
          // Ugao se menja samo na svakih 45°, pa se stil srafova menja samo tada.
          if (value !== previousAngle) {
            screws.style.setProperty('--partneri-screw-angle', value);
            previousAngle = value;
          }
        }
      }
      lastTime = now;
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      stopObserving();
    };
  }, [loopSeconds]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    suppressClickRef.current = false;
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
      suppressClickRef.current = true;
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

  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    suppressClickRef.current = false;
    event.preventDefault();
    event.stopPropagation();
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
      onClickCapture,
    },
  };
};
