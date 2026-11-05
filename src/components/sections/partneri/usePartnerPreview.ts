import { useCallback, useEffect, useRef, useState } from 'react';
import type { Partner } from './partneriData';

export const HOVER_MEDIA_QUERY = '(hover: hover) and (pointer: fine)';

// Priblizna visina kartice; ako iznad tanka nema toliko mesta, kartica ide ispod.
const CARD_MIN_SPACE_ABOVE = 250;
// Koliko kartica ceka da mis stigne do nje kad krene sa tanka ka njoj.
const HIDE_DELAY_MS = 2000;

export interface PartnerPreviewState {
  partner: Partner;
  kind: string;
  anchor: DOMRect;
}

export const isPreviewBelow = (anchor: DOMRect) => anchor.top < CARD_MIN_SPACE_ABOVE;

// Da li je mis napustio tank na strani na kojoj je kartica (gore ili dole).
const isLeavingTowardPreview = (anchor: DOMRect, clientY: number) =>
  isPreviewBelow(anchor) ? clientY >= anchor.bottom - 2 : clientY <= anchor.top + 2;

// Kartica partnera (kao na S2S sajtu): otvara se na prelazak misem (ili fokus sa tastature),
// a kad mis krene ka kartici, ceka da stigne do linka. Na dodir nema kartice, tap otvara link.
export const usePartnerPreview = () => {
  const [preview, setPreview] = useState<PartnerPreviewState | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  const cancelHide = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const hide = useCallback(() => {
    cancelHide();
    setPreview(null);
  }, [cancelHide]);

  useEffect(() => cancelHide, [cancelHide]);

  // Kartica je fixed, pa se zatvara na scroll i kad prozor izgubi fokus (link otvoren u novom tabu).
  useEffect(() => {
    if (!preview) return;
    window.addEventListener('scroll', hide, { passive: true });
    window.addEventListener('blur', hide);
    return () => {
      window.removeEventListener('scroll', hide);
      window.removeEventListener('blur', hide);
    };
  }, [preview, hide]);

  const open = (partner: Partner, kind: string, element: HTMLElement) => {
    cancelHide();
    if (window.matchMedia(HOVER_MEDIA_QUERY).matches) {
      setPreview({ partner, kind, anchor: element.getBoundingClientRect() });
    }
  };

  // Kartica ostaje samo ako mis sa tanka krene ka njoj; inace nestaje odmah.
  const leave = (clientY: number) => {
    cancelHide();
    if (!preview || !isLeavingTowardPreview(preview.anchor, clientY)) {
      hide();
      return;
    }
    hideTimerRef.current = window.setTimeout(hide, HIDE_DELAY_MS);
  };

  return { preview, open, leave, hide, cancelHide };
};
