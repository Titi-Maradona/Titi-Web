import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy, Maximize2 } from 'lucide-react';
import {
  ColorSwatch,
  ProjectEntry,
  ServiceId,
  URBAN_BURGUER_CONTENT,
} from '../data/portfolioData';

interface LightboxMedia {
  src: string;
  title: string;
  subtitle: string;
}

interface UrbanBurguerShowcaseProps {
  project: ProjectEntry;
  activeServiceFilter: ServiceId | 'all';
  onOpenLightbox: (media: LightboxMedia) => void;
}

export const UrbanBurguerShowcase: React.FC<UrbanBurguerShowcaseProps> = ({
  project,
  activeServiceFilter,
  onOpenLightbox,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [hoveredSwatch, setHoveredSwatch] = useState<string | null>(null);
  const [sampleIndex, setSampleIndex] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const copyHex = async (swatch: ColorSwatch) => {
    try {
      await navigator.clipboard.writeText(swatch.hex);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = swatch.hex;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedHex(swatch.hex);
    window.setTimeout(() => setCopiedHex(null), 1800);
  };

  const activeSample = URBAN_BURGUER_CONTENT.samplePairs[sampleIndex];

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Dual Menu Posters — Equal Height & Aligned Containers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
        {URBAN_BURGUER_CONTENT.boards.map((board, idx) => {
          const highlight =
            activeServiceFilter === 'all' || board.services.includes(activeServiceFilter);
          return (
            <motion.div
              key={board.key}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-full"
            >
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: board.src,
                    title: board.title,
                    subtitle: board.subtitle,
                  })
                }
                className={`group w-full h-full flex flex-col justify-between text-left rounded-3xl bg-[#242424] p-5 sm:p-6 border transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6633] ${
                  highlight
                    ? 'border-white/15 hover:border-[#ff6633]/60 hover:-translate-y-1 shadow-[0_18px_36px_rgba(0,0,0,0.45)]'
                    : 'border-white/5 opacity-60 hover:opacity-100'
                }`}
              >
                <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-[#1e1e1e] flex items-center justify-center">
                  {!imgErrors[board.key] ? (
                    <img
                      src={board.src}
                      alt={board.title}
                      referrerPolicy="no-referrer"
                      onError={() => setImgErrors((prev) => ({ ...prev, [board.key]: true }))}
                      className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-neutral-300">
                      <span className="font-bold text-lg">{board.title}</span>
                      <span className="text-xs text-neutral-400 mt-1">{board.subtitle}</span>
                    </div>
                  )}
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-black/70 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ampliar</span>
                  </span>
                </div>
                <div className="mt-4 pt-1 flex items-start justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-white leading-snug">{board.title}</p>
                    <p className="text-xs text-neutral-400 leading-snug">{board.subtitle}</p>
                  </div>
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Sistema Cromático */}
      <div
        className={`transition-opacity duration-300 ${
          activeServiceFilter !== 'all' && activeServiceFilter !== 'identidad'
            ? 'opacity-75 hover:opacity-100'
            : 'opacity-100'
        }`}
      >
        <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2.5 mb-5">
          <h3 className="text-sm sm:text-base font-bold italic tracking-wide uppercase text-white">
            Sistema Cromático
          </h3>
          <span className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#ff6633]">
            Identidad & Contraste
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {project.swatches.map((swatch) => {
            const isCopied = copiedHex === swatch.hex;
            const isHovered = hoveredSwatch === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => copyHex(swatch)}
                onMouseEnter={() => setHoveredSwatch(swatch.hex)}
                onMouseLeave={() => setHoveredSwatch(null)}
                onFocus={() => setHoveredSwatch(swatch.hex)}
                onBlur={() => setHoveredSwatch(null)}
                aria-label={`Copiar color ${swatch.name} ${swatch.hex}`}
                className="group relative text-left rounded-2xl bg-[#1c1c1c] border border-white/12 overflow-hidden shadow-[0_8px_22px_rgba(0,0,0,0.35)] hover:-translate-y-1 hover:border-[#ff6633]/50 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6633]"
              >
                <div
                  className="h-20 w-full border-b border-white/10 relative flex items-end justify-end p-2.5"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-mono px-2 py-1 rounded-md transition-opacity duration-150 ${
                      swatch.hex === '#FFFFFF'
                        ? 'bg-black/15 text-[#141414]'
                        : 'bg-black/45 text-white'
                    } ${isHovered || isCopied ? 'opacity-100' : 'opacity-0'}`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3 h-3" aria-hidden="true" />
                        <span>¡Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        <span>Copiar HEX</span>
                      </>
                    )}
                  </span>
                </div>

                <div className="p-4 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-white leading-snug">{swatch.name}</span>
                    <span className="text-xs font-mono tabular-nums text-neutral-300">
                      {swatch.hex}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{swatch.role}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Muestra Tipográfica & Precios */}
      <div className="space-y-4">
        <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold italic tracking-wide uppercase text-white">
            Sistema Tipográfico & Precios
          </h3>
          <span className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#ff6633]">
            Lectura de Carta
          </span>
        </div>

        <div className="rounded-2xl bg-[#1c1c1c] border border-white/12 px-5 py-5 sm:px-7 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1">
            <span className="text-xs font-medium text-neutral-400 block">Categoría Brush</span>
            <p
              style={{ fontFamily: 'var(--font-brush)' }}
              className="text-3xl sm:text-4xl font-bold text-[#ff6633] leading-none"
            >
              {activeSample.category}
            </p>
          </div>

          <div className="space-y-1 min-w-0">
            <span className="text-xs font-medium text-neutral-400 block">Platos & Precios</span>
            <p className="text-lg sm:text-xl font-extrabold italic tracking-tight text-white tabular-nums leading-snug">
              {activeSample.item}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setSampleIndex((prev) => (prev + 1) % URBAN_BURGUER_CONTENT.samplePairs.length)
            }
            className="self-start md:self-center px-4 py-2.5 rounded-lg bg-[#ff6633] text-[#121212] text-xs font-semibold hover:bg-[#ff7a4d] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6633]"
          >
            Probar muestra
          </button>
        </div>
      </div>

      {/* Aplicación en Entorno Real */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-5"
      >
        <div className="space-y-2 max-w-[780px]">
          <p className="text-[19px] sm:text-[23px] font-semibold text-[#ff6633] leading-snug">
            {URBAN_BURGUER_CONTENT.mockupKicker}
          </p>
          <h3 className="text-2xl sm:text-[32px] font-bold italic tracking-tight text-white leading-tight">
            {URBAN_BURGUER_CONTENT.mockupTitle}
          </h3>
          <p className="text-[19px] sm:text-[23px] leading-[1.52] text-neutral-300">
            {URBAN_BURGUER_CONTENT.mockupBody}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              src: URBAN_BURGUER_CONTENT.mockupPhoto,
              title: 'Urban Burguer & Grill — Pieza impresa en mesa',
              subtitle: 'Fotografía editorial de carta desplegada en entorno real',
            })
          }
          className="group block w-full text-left rounded-3xl bg-[#1f1f1f] border border-white/12 p-4 sm:p-6 shadow-[0_22px_44px_rgba(0,0,0,0.45)] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6633]"
        >
          <div className="relative overflow-hidden rounded-2xl">
            {!imgErrors.printed ? (
              <img
                src={URBAN_BURGUER_CONTENT.mockupPhoto}
                alt="Menú impreso de Urban Burguer & Grill sobre mesa de madera"
                referrerPolicy="no-referrer"
                onError={() => setImgErrors((prev) => ({ ...prev, printed: true }))}
                className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
              />
            ) : (
              <div className="aspect-[16/10] bg-[#1a1a1a] flex items-center justify-center text-neutral-300">
                <span>Fotografía de menú impreso — Urban Burguer & Grill</span>
              </div>
            )}
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/75 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Inspeccionar foto</span>
            </span>
          </div>
        </button>
      </motion.div>
    </div>
  );
};
