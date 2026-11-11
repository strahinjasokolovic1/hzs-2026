import type { CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import './PartnerPreview.scss';
import { isPreviewBelow, type PartnerPreviewState } from './usePartnerPreview';

interface PartnerPreviewProps {
  preview: PartnerPreviewState;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onOpen: () => void;
}

const CARD_WIDTH = 260;
const GAP = 14;
const VIEWPORT_MARGIN = 8;

// Kratak naziv linka za karticu: domen bez www, a za Instagram profil @nalog (sam link se ne menja).
const formatLink = (url: string) => {
  const { hostname, pathname } = new URL(url);
  const domain = hostname.replace(/^www\./, '');
  const account = pathname.split('/')[1];
  return domain === 'instagram.com' && account ? `@${account}` : domain;
};

// Kartica pri prelasku misem preko tanka. Ide u portal jer traka ima overflow: hidden i odsekla bi
// je. Klikabilan je samo link u njoj, da slucajan klik po kartici ne otvori stranicu. Za tastaturu
// i citace ekrana link je sam tank, pa je kartica aria-hidden.
const PartnerPreview = ({ preview, onPointerEnter, onPointerLeave, onOpen }: PartnerPreviewProps) => {
  const { partner, kind, anchor } = preview;
  const centerX = anchor.left + anchor.width / 2;
  const left = Math.min(
    Math.max(centerX - CARD_WIDTH / 2, VIEWPORT_MARGIN),
    window.innerWidth - CARD_WIDTH - VIEWPORT_MARGIN,
  );
  const placeBelow = isPreviewBelow(anchor);
  const style: CSSProperties = placeBelow
    ? { left, top: anchor.bottom + GAP }
    : { left, top: anchor.top - GAP, transform: 'translateY(-100%)' };

  return createPortal(
    <div
      className="partner-preview"
      style={style}
      aria-hidden="true"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <div className="partner-preview-logo">
        <img className="partner-preview-logo-img" src={partner.previewLogo ?? partner.logo} alt="" draggable={false} />
      </div>

      <div className="partner-preview-body">
        <span className="partner-preview-kind">{kind}</span>
        <strong className="partner-preview-name">{partner.name}</strong>
        {partner.url && (
          <a
            className="partner-preview-anchor"
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            draggable={false}
            onClick={onOpen}
          >
            <span className="partner-preview-link">{formatLink(partner.url)}</span>
            <span className="partner-preview-open">Otvori ↗</span>
          </a>
        )}
      </div>
    </div>,
    document.body,
  );
};

export default PartnerPreview;
