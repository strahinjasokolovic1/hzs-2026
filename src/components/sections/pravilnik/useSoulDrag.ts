import { useRef, useState, type PointerEvent, type RefObject } from 'react';

interface SoulDrag {
  index: number;
  pointerId: number;
  startX: number;
  startY: number;
  startOffset: { x: number; y: number };
  // Koliko sme da se pomeri (u px ekrana) da ostane unutar platna.
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

// Duse se prevlace misem/prstom bilo gde unutar platna. Pomeraj se cuva kao deo sirine platna,
// pa ostaje na istom mestu i kad se platno skalira (promena velicine prozora).
export const useSoulDrag = (count: number, canvasRef: RefObject<HTMLDivElement | null>) => {
  const [offsets, setOffsets] = useState(() => Array.from({ length: count }, () => ({ x: 0, y: 0 })));
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const dragRef = useRef<SoulDrag | null>(null);

  const onPointerDown = (index: number) => (event: PointerEvent<HTMLElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || (event.pointerType === 'mouse' && event.button !== 0)) return;
    const canvasRect = canvas.getBoundingClientRect();
    const soulRect = event.currentTarget.getBoundingClientRect();
    const width = canvasRect.width;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      index,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startOffset: offsets[index],
      minX: (canvasRect.left - soulRect.left) / width,
      maxX: (canvasRect.right - soulRect.right) / width,
      minY: (canvasRect.top - soulRect.top) / width,
      maxY: (canvasRect.bottom - soulRect.bottom) / width,
    };
    setDraggingIndex(index);
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    const canvas = canvasRef.current;
    if (!drag || !canvas || drag.pointerId !== event.pointerId) return;
    const width = canvas.getBoundingClientRect().width;
    const x = drag.startOffset.x + clamp((event.clientX - drag.startX) / width, drag.minX, drag.maxX);
    const y = drag.startOffset.y + clamp((event.clientY - drag.startY) / width, drag.minY, drag.maxY);
    setOffsets((prev) => prev.map((offset, i) => (i === drag.index ? { x, y } : offset)));
  };

  const onPointerEnd = (event: PointerEvent<HTMLElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDraggingIndex(null);
  };

  return {
    offsets,
    draggingIndex,
    handlers: (index: number) => ({
      onPointerDown: onPointerDown(index),
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
    }),
  };
};
