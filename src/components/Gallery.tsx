"use client";

import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { jobImages } from "@/data/jobs";
import AutoImage from "./AutoImage";

const GRID_GAP = "gap-3";
const CHUNK = 8; // opcional: controla quantas imagens mostrar inicialmente

export default function Gallery() {
  const images = useMemo(() => jobImages, []);
  const [visible, setVisible] = useState(Math.min(CHUNK, images.length));
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState<number>(0);

  // --- Helpers
  const getBaseName = (imageName: string) =>
    imageName.replace(/\.(jpg|jpeg|JPG|JPEG|png|webp)$/i, "");

  const openLightbox = (i: number) => {
    setIndex(i);
    setOpen(true);
  };
  const closeLightbox = () => setOpen(false);

  const next = useCallback(() => {
    setIndex((currentIndex) => {
      const nextIndex = (currentIndex + 1) % images.length;
      return nextIndex >= 0 ? nextIndex : 0;
    });
  }, [images.length]);

  const prev = useCallback(() => {
    setIndex((currentIndex) => {
      const prevIndex = (currentIndex - 1 + images.length) % images.length;
      return prevIndex >= 0 ? prevIndex : images.length - 1;
    });
  }, [images.length]);

  // --- A11y/UX: fechar com ESC e navegar com setas
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, next, prev]);

  // --- Evita scroll do body quando o modal abre
  useEffect(() => {
    if (open) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [open]);

  // --- Swipe simples (mobile)
  const touchStartX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) {
      if (dx < 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  const hasMore = visible < images.length;

  // Ensure index is within bounds
  const currentImage = images[index] || images[0];

  return (
    <section id="trabalhos" className="py-16 bg-white text-[#333]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Nossos <span className="text-brand-red font-bold">Trabalhos</span>
          </h2>
        </div>

        {/* Grid */}
        <div
          className={`max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 ${GRID_GAP}`}
        >
          {images.slice(0, visible).map((imageName, i) => (
            <button
              key={`${imageName}-${i}`}
              type="button"
              onClick={() => openLightbox(i)}
              className="group relative aspect-square rounded-lg border border-black/5 bg-white overflow-hidden focus:outline-none focus:ring-2 focus:ring-brand-red"
              aria-label={`Abrir imagem ${i + 1} de ${images.length}`}
            >
              <div className="relative w-full h-full">
                <AutoImage
                  baseName={getBaseName(imageName)}
                  alt={`Trabalho realizado pela Sertap - ${getBaseName(
                    imageName
                  )}`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                  loading="lazy"
                />
              </div>
            </button>
          ))}
        </div>

        {hasMore && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() =>
                setVisible((v) => Math.min(v + CHUNK, images.length))
              }
              className="px-4 py-2 rounded-full border border-black/10 bg-[#f7f7f7] hover:bg-white hover:shadow-sm transition text-sm"
            >
              Carregar mais
            </button>
          </div>
        )}

        {/* Lightbox */}
        {open && currentImage && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-[1px] flex items-center justify-center p-4"
            style={{ touchAction: "pan-y" }}
            onClick={closeLightbox}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              className="relative max-w-6xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top actions */}
              <div className="absolute -top-12 right-0 z-20 flex items-center gap-3 text-white/90">
                <span className="text-sm">
                  {index + 1} / {images.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="p-1 rounded hover:bg-white/10 transition"
                  aria-label="Fechar"
                >
                  <svg
                    className="w-7 h-7"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Controls */}
              <button
                type="button"
                onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-20 pointer-events-auto"
                aria-label="Anterior"
              >
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-20 pointer-events-auto"
                aria-label="Próxima"
              >
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              {/* Image */}
              <div className="relative z-10">
                <AutoImage
                  key={getBaseName(currentImage)} // 🔧 force re-render on change
                  baseName={getBaseName(currentImage)}
                  alt={`Trabalho ${index + 1} de ${images.length} – Sertap`}
                  width={1600}
                  height={1200}
                  className="w-auto max-w-full max-h-[80vh] mx-auto object-contain rounded-md"
                  priority
                />
              </div>

              <div className="mt-3 text-center text-white/70 text-xs">
                Arraste para o lado ou use as setas do teclado
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
