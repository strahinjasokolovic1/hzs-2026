import { startTransition, Suspense, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Document, Page, pdfjs } from "react-pdf";
import zatvoriImg from "@/assets/radionice/zatvori.png";
import strelicaDesnaImg from "@/assets/pravilnik/strelica-desna.png";
import strelicaLevaImg from "@/assets/pravilnik/strelica-leva.png";
import "./PravilnikPdf.scss";

// Worker mora da se podesi u istom modulu u kom su Document i Page (vidi README react-pdf).
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

// Strana A4 (sirina / visina) i prostor oko nje: naslov i kontrole iznad i ispod strane.
const PAGE_RATIO = 210 / 297;
const CHROME_HEIGHT = 150;
const SIDE_PADDING = 32;
const MAX_PAGE_WIDTH = 760;

const getPageWidth = () =>
  Math.floor(
    Math.min(
      window.innerWidth - SIDE_PADDING,
      MAX_PAGE_WIDTH,
      (window.innerHeight - CHROME_HEIGHT) * PAGE_RATIO,
    ),
  );

interface PravilnikPdfProps {
  url: string;
  onClose: () => void;
}

// Pregled pravilnika u samom sajtu (kao prosle godine): jedna strana, strelice i preuzimanje.
const PravilnikPdf = ({ url, onClose }: PravilnikPdfProps) => {
  const [pageCount, setPageCount] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  // Slika poslednje iscrtane strane ostaje preko nove dok se nova ne iscrta, pa strana ne "trepne".
  const [snapshot, setSnapshot] = useState<string | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const [pageWidth, setPageWidth] = useState<number>(getPageWidth);
  const closeRef = useRef<HTMLButtonElement>(null);

  const goToPage = (next: number) => {
    if (pageCount === 0 || next < 1 || next > pageCount || next === pageNumber)
      return;
    const canvas = pageRef.current?.querySelector("canvas");
    if (canvas && canvas.width > 0) setSnapshot(canvas.toDataURL());
    // react-pdf ucitava stranu kroz Suspense; u tranziciji React zadrzi prikazanu stranu (i ceo
    // prozor) umesto da ih sakrije dok se nova ucitava.
    startTransition(() => setPageNumber(next));
  };

  const showPage = (step: number) => goToPage(pageNumber + step);
  // Tastatura uvek zove najnoviji showPage (sa trenutnom stranom).
  const showPageRef = useRef(showPage);
  useEffect(() => {
    showPageRef.current = showPage;
  });

  // Dok je pregled otvoren stranica se ne skroluje, a burger se sakrije (vidi Navbar.scss).
  useEffect(() => {
    const root = document.documentElement;
    const { overflow } = root.style;
    root.style.overflow = "hidden";
    root.dataset.pravilnikPdf = "open";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = overflow;
      delete root.dataset.pravilnikPdf;
    };
  }, []);

  useEffect(() => {
    const onResize = () => setPageWidth(getPageWidth());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") showPageRef.current(-1);
      if (event.key === "ArrowRight") showPageRef.current(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Portal u body: sekcija ima svoj stacking context, pa bi je navbar inace prekrio.
  return createPortal(
    <div
      className="pravilnik-pdf"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pravilnik-pdf-title"
    >
      <div
        className="pravilnik-pdf-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="pravilnik-pdf-window">
        <div className="pravilnik-pdf-header">
          <h3 className="pravilnik-pdf-title" id="pravilnik-pdf-title">
            Pravilnik
          </h3>
          <a
            className="pravilnik-pdf-download"
            href={url}
            download="HZS-pravilnik.pdf"
          >
            Preuzmi PDF
          </a>
          <button
            type="button"
            className="pravilnik-pdf-close"
            ref={closeRef}
            onClick={onClose}
            aria-label="Zatvori"
          >
            <img src={zatvoriImg} alt="" draggable={false} />
          </button>
        </div>

        <div
          className="pravilnik-pdf-page"
          ref={pageRef}
          style={{
            width: pageWidth,
            height: Math.round(pageWidth / PAGE_RATIO),
          }}
        >
          <Suspense fallback={null}>
            <Document
              file={url}
              onLoadSuccess={(pdf) => setPageCount(pdf.numPages)}
              loading={<p className="pravilnik-pdf-message">Učitavanje...</p>}
              error={
                <p className="pravilnik-pdf-message">
                  Pravilnik nije moguće prikazati. Preuzmi PDF.
                </p>
              }
            >
              <Page
                pageNumber={pageNumber}
                width={pageWidth}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                loading={null}
                onRenderSuccess={() => setSnapshot(null)}
              />
            </Document>
          </Suspense>
          {snapshot && (
            <img
              className="pravilnik-pdf-page-previous"
              src={snapshot}
              alt=""
              draggable={false}
            />
          )}
        </div>

        <div className="pravilnik-pdf-controls">
          <button
            type="button"
            className="pravilnik-pdf-arrow"
            onClick={() => showPage(-1)}
            disabled={pageNumber <= 1}
            aria-label="Prethodna strana"
          >
            <img src={strelicaLevaImg} alt="" draggable={false} />
          </button>
          <p className="pravilnik-pdf-count" aria-live="polite">
            {pageNumber} / {pageCount || "…"}
          </p>
          <button
            type="button"
            className="pravilnik-pdf-arrow"
            onClick={() => showPage(1)}
            disabled={pageCount === 0 || pageNumber >= pageCount}
            aria-label="Sledeća strana"
          >
            <img src={strelicaDesnaImg} alt="" draggable={false} />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default PravilnikPdf;
