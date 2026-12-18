import { useEffect, useRef, useState } from "react";
import { Button, Tag } from "./ui.jsx";
import CaseArt from "./CaseArt.jsx";

export function CaseImage({ img, className = "" }) {
  // Imagen real: se ve completa (object-contain); el espacio sobrante se rellena
  // con la misma imagen desenfocada, así no quedan barras vacías.
  return img.src
    ? (
      <div className={`relative size-full overflow-hidden bg-ground ${className}`}>
        <img src={img.src} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 size-full scale-125 object-cover opacity-50 blur-2xl" />
        <img src={img.src} alt={img.caption} loading="lazy" className="relative size-full object-contain" />
      </div>
    )
    :<CaseArt name={img.art} className={`size-full ${className}`} />;
}

const Arrow = ({ dir }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

export default function CaseModal({ item, onClose, onContact }) {
  const [i, setI] = useState(0);
  const closeRef = useRef(null);
  const n = item.images.length;
  const go = (d) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prevOverflow; window.removeEventListener("keydown", onKey); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="fixed inset-0 z-50 flex animate-stem-fade items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={item.title}
        className="relative flex max-h-full w-full max-w-[1040px] animate-stem-pop flex-col overflow-hidden rounded-lg border border-brand bg-surface shadow-glow lg:flex-row">
        <button ref={closeRef} onClick={onClose} aria-label="Cerrar"
          className="absolute top-3 right-3 z-10 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-ground/80 text-ink backdrop-blur transition hover:rotate-90 hover:border-brand hover:text-brand-strong">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>

        {/* Galería */}
        <div className="flex min-w-0 flex-[3] flex-col gap-3 bg-ground p-3 sm:p-5">
          <div className="group relative aspect-[8/5] w-full overflow-hidden rounded-md border border-line">
            {item.images.map((img, k) => (
              <div key={k} className={`absolute inset-0 transition-all duration-500 ${k === i ? "scale-100 opacity-100" : "pointer-events-none scale-105 opacity-0"}`} aria-hidden={k !== i}>
                <CaseImage img={img} />
              </div>
            ))}
            {n > 1 && (
              <>
                <button onClick={() => go(-1)} aria-label="Imagen anterior" className="absolute top-1/2 left-3 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line bg-ground/80 text-ink backdrop-blur transition hover:scale-110 hover:border-brand hover:text-brand-strong"><Arrow dir="l" /></button>
                <button onClick={() => go(1)} aria-label="Imagen siguiente" className="absolute top-1/2 right-3 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line bg-ground/80 text-ink backdrop-blur transition hover:scale-110 hover:border-brand hover:text-brand-strong"><Arrow dir="r" /></button>
              </>
            )}
            <span className="absolute bottom-3 left-3 rounded-pill bg-ground/85 px-3 py-1 text-label font-semibold text-ink backdrop-blur">{i + 1} / {n}</span>
          </div>
          <p className="min-h-[20px] text-small text-ink-muted" aria-live="polite">{item.images[i].caption}</p>
          <div className="flex gap-3">
            {item.images.map((img, k) => (
              <button key={k} onClick={() => setI(k)} aria-label={`Ver imagen ${k + 1}`} aria-current={k === i}
                className={`aspect-[8/5] w-24 cursor-pointer overflow-hidden rounded-md border-2 p-0 transition ${k === i ? "border-brand shadow-glow" : "border-line opacity-60 hover:opacity-100"}`}>
                <CaseImage img={img} />
              </button>
            ))}
          </div>
        </div>

        {/* Detalle */}
        <div className="flex flex-[2] flex-col gap-4 overflow-y-auto p-6 sm:p-8">
          <div><Tag>{item.tag}</Tag></div>
          <h3 className="font-display font-bold text-[length:clamp(22px,3vw,28px)] leading-[1.2] text-balance">{item.modalTitle || item.title}</h3>
          <p className="text-body text-ink-muted">{item.long}</p>
          <ul className="flex flex-col gap-2.5">
            {item.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-body">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand-strong">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
                </span>
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-2">
            <Button variant="primary" size="md" onClick={onContact} className="w-full">Quiero algo así</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
