import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUp, Check, Copy, Maximize2, X } from 'lucide-react';
import { ColorSwatch, PORTFOLIO_COPY, ServiceId } from '../data/portfolioData';

interface ProjectSectionProps {
  activeServiceFilter: ServiceId | 'all';
  onChangeServiceFilter: (filter: ServiceId | 'all') => void;
  onGoContact: () => void;
  onScrollTop: () => void;
}

interface LightboxMedia {
  src: string;
  title: string;
  subtitle: string;
}

export const ProjectSection: React.FC<ProjectSectionProps> = ({
  activeServiceFilter,
  onChangeServiceFilter,
  onGoContact,
  onScrollTop,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [hoveredSwatch, setHoveredSwatch] = useState<string | null>(null);
  const [sampleIndex, setSampleIndex] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxMedia | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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

  const samplePairs = [
    { category: 'HAMBURGUESAS', item: 'CLÁSICA AMERICANA — $22.000' },
    { category: 'ENTRADAS / SNACKS', item: 'ALITAS BBQ O PICANTES — $10.000' },
    { category: 'BEBIDAS', item: 'GASEOSAS — $6.000' },
    { category: 'POSTRES', item: 'BROWNIE CON HELADO — $10.000' },
  ];

  const activeSample = samplePairs[sampleIndex];

  const selectedServiceObj = PORTFOLIO_COPY.services.items.find(
    (s) => s.id === activeServiceFilter
  );

  return (
    <section id="proyectos" className="relative overflow-hidden">
      {/* Top Light Paper Case Study Header transitioning into carbon black */}
      <div className="paper-grain relative pt-12 sm:pt-16 pb-16 sm:pb-20">
        {/* Top-right crimson collage accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 right-0 w-40 sm:w-64 h-48 opacity-90"
        >
          <svg viewBox="0 0 280 220" className="w-full h-full">
            <path d="M280,0 L48,18 C22,68 42,135 110,165 C178,195 245,175 280,150 Z" fill="#c92228" />
          </svg>
        </div>

        <div className="relative z-10 max-w-[1100px] mx-auto px-6 sm:px-10">
          {/* Torn Paper Editorial Header Block */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-[700px] mx-auto space-y-3.5"
          >
            {/* "Proyectos" on crimson brush stroke */}
            <div className="relative inline-block">
              <svg
                viewBox="0 0 320 76"
                aria-hidden="true"
                className="w-52 sm:w-60 h-auto -rotate-2 drop-shadow-[0_6px_12px_rgba(201,34,40,0.2)]"
              >
                <path
                  d="M12,34 C72,12 225,8 308,22 C314,44 294,64 252,66 C168,70 72,72 16,58 C6,50 6,40 12,34 Z"
                  fill="#d6393b"
                />
              </svg>
              <span
                style={{ fontFamily: 'var(--font-brush)' }}
                className="absolute inset-0 flex items-center justify-center text-4xl sm:text-[44px] font-bold text-[#141414] -rotate-2"
              >
                {PORTFOLIO_COPY.project.kicker}
              </span>
            </div>

            <div className="space-y-0.5 pt-1">
              <h2 className="text-3xl sm:text-[40px] font-extrabold tracking-tight text-[#141414] leading-[1.05] uppercase">
                {PORTFOLIO_COPY.project.titleTop}
              </h2>
              <p
                style={{ fontFamily: 'var(--font-brush)' }}
                className="text-4xl sm:text-[46px] font-bold text-[#ff6633] leading-[0.95]"
              >
                {PORTFOLIO_COPY.project.titleAccent}
              </p>
            </div>

            <div
              style={{ fontFamily: 'var(--font-brush)' }}
              className="text-[23px] text-[#1c1b18] leading-snug pt-0.5 text-left max-w-[660px] mx-auto"
            >
              <p>{PORTFOLIO_COPY.project.discipline}</p>
              <p className="text-[#4a4742]">{PORTFOLIO_COPY.project.type}</p>
            </div>

            <p className="text-[23px] leading-[1.48] text-[#272420] text-left max-w-[660px] mx-auto">
              {PORTFOLIO_COPY.project.overview}
            </p>
          </motion.div>
        </div>

        {/* Bottom torn-edge transition into carbon black editorial canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-14 overflow-hidden"
        >
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-full">
            <path
              d="M0,45 L72,28 L158,52 L248,22 L338,48 L430,26 L530,54 L640,30 L745,52 L855,24 L960,48 L1075,26 L1185,54 L1295,30 L1385,46 L1440,32 L1440,80 L0,80 Z"
              fill="#121212"
            />
          </svg>
        </div>
      </div>

      {/* Dark Carbon Project Showcase — Part 1: Menu Boards */}
      <div className="bg-gradient-to-b from-[#121212] via-[#151515] to-[#171717] text-neutral-100 pt-4 pb-10">
        <div className="max-w-[1100px] mx-auto px-6 sm:px-10 space-y-8">
          {/* Dark Torn Note Sub-header + Service Capability Cross-Filter */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-7 border-b border-white/10">
            <div className="torn-dark-note bg-[#1c1c1c] border border-white/[0.07] px-6 py-4 inline-block shadow-[0_14px_30px_rgba(0,0,0,0.45)]">
              <p className="text-xs font-medium text-[#ff6633] tracking-wide">
                {PORTFOLIO_COPY.project.subKicker}
              </p>
              <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight text-white mt-0.5 leading-tight">
                {PORTFOLIO_COPY.project.subTitle}
              </h3>
            </div>

            {/* Capability Highlighter (linked with Service cards) */}
            <div className="flex flex-col items-start lg:items-end gap-1.5">
              <div
                role="tablist"
                aria-label="Filtrar enfoque del proyecto por especialidad"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#1d1d1d] border border-white/10"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeServiceFilter === 'all'}
                  onClick={() => onChangeServiceFilter('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeServiceFilter === 'all'
                      ? 'bg-[#ff6633] text-[#121212] font-semibold'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  Todo el sistema
                </button>
                {PORTFOLIO_COPY.services.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeServiceFilter === item.id}
                    onClick={() => onChangeServiceFilter(item.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeServiceFilter === item.id
                        ? 'bg-[#ff6633] text-[#121212] font-semibold'
                        : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    {item.number} {item.title}
                  </button>
                ))}
              </div>
              {selectedServiceObj && (
                <p className="text-xs text-[#ff8f66] leading-snug">
                  Enfoque activo: {selectedServiceObj.relatedFocus}
                </p>
              )}
            </div>
          </div>

          {/* Dual Menu Posters — Equal Height & Aligned Containers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {[
              {
                key: 'board1',
                src: '/assets/carver/menu_board_1.webp',
                title: 'Cara Frontal — Hamburguesas & Entradas',
                subtitle: 'Jerarquía tipográfica sobre pizarra con acentos #FF6633',
                highlight:
                  activeServiceFilter === 'all' ||
                  activeServiceFilter === 'identidad' ||
                  activeServiceFilter === 'publicitario',
              },
              {
                key: 'board2',
                src: '/assets/carver/menu_board_2.webp',
                title: 'Cara Posterior — Acompañamientos, Bebidas & Postres',
                subtitle: 'Composición fotográfica con precios tabulares de lectura rápida',
                highlight:
                  activeServiceFilter === 'all' ||
                  activeServiceFilter === 'publicitario' ||
                  activeServiceFilter === 'branding',
              },
            ].map((board, idx) => (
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
                    setLightbox({
                      src: board.src,
                      title: board.title,
                      subtitle: board.subtitle,
                    })
                  }
                  className={`group w-full h-full flex flex-col justify-between text-left rounded-3xl bg-[#242424] p-5 sm:p-6 border transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6633] ${
                    board.highlight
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
            ))}
          </div>
        </div>
      </div>

      {/* Dark Carbon Continuation through the end of Proyectos (Palette, Typography, Real-world Photo) */}
      <div className="bg-gradient-to-b from-[#171717] via-[#131313] to-[#0f0f0f] text-neutral-100 pt-6 pb-14 sm:pb-16 relative border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 0)',
            backgroundSize: '22px 22px',
          }}
        />

        <div className="relative z-10 max-w-[1100px] mx-auto px-6 sm:px-10 space-y-10">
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
              {PORTFOLIO_COPY.project.swatches.map((swatch) => {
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

          {/* Muestra Tipográfica & Precios (Interactive Explorer) */}
          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2.5">
              <h3 className="text-sm sm:text-base font-bold italic tracking-wide uppercase text-white">
                Sistema Tipográfico & Precios
              </h3>
              <span className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#ff6633]">
                Lectura de Carta
              </span>
            </div>

            <div className="rounded-2xl bg-[#1c1c1c] border border-white/12 px-5 py-5 sm:px-7 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <span className="text-xs font-medium text-neutral-400 block">Categoría Brush</span>
                <p
                  style={{ fontFamily: 'var(--font-brush)' }}
                  className="text-3xl sm:text-4xl font-bold text-[#ff6633] leading-none"
                >
                  {activeSample.category}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-medium text-neutral-400 block">Platos & Precios</span>
                <p className="text-lg sm:text-xl font-extrabold italic tracking-tight text-white tabular-nums leading-snug">
                  {activeSample.item}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSampleIndex((prev) => (prev + 1) % samplePairs.length)}
                className="self-start sm:self-center px-4 py-2 rounded-lg bg-[#ff6633] text-[#121212] text-xs font-semibold hover:bg-[#ff7a4d] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6633]"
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
              <p className="text-[23px] font-semibold text-[#ff6633] leading-snug">
                {PORTFOLIO_COPY.project.mockupKicker}
              </p>
              <h3 className="text-2xl sm:text-[32px] font-bold italic tracking-tight text-white leading-tight">
                {PORTFOLIO_COPY.project.mockupTitle}
              </h3>
              <p className="text-[23px] leading-[1.48] text-neutral-300">
                {PORTFOLIO_COPY.project.mockupBody}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setLightbox({
                  src: '/assets/carver/menu_printed_photo.webp',
                  title: 'Urban Burguer & Grill — Pieza impresa en mesa',
                  subtitle: 'Fotografía editorial de carta desplegada en entorno real',
                })
              }
              className="group block w-full text-left rounded-3xl bg-[#1f1f1f] border border-white/12 p-4 sm:p-6 shadow-[0_22px_44px_rgba(0,0,0,0.45)] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6633]"
            >
              <div className="relative overflow-hidden rounded-2xl">
                {!imgErrors.printed ? (
                  <img
                    src="/assets/carver/menu_printed_photo.webp"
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

            {/* Bottom Actions */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={onGoContact}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#ff6633] text-[#121212] text-sm font-semibold hover:bg-[#ff7a4d] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6633]"
              >
                <span>Contacto</span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>

              <button
                type="button"
                onClick={onScrollTop}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#222222] border border-white/15 text-white text-sm font-semibold hover:border-[#ff6633] hover:text-[#ff6633] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6633]"
              >
                <span>Volver Arriba</span>
                <ArrowUp
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Media Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#1a1a1a] border border-white/15 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="text-base sm:text-lg font-bold text-white">{lightbox.title}</h4>
                <p className="text-xs sm:text-sm text-neutral-400">{lightbox.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Cerrar vista ampliada"
                className="w-10 h-10 rounded-lg bg-white/10 text-white hover:bg-white/20 flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-auto rounded-xl bg-[#121212] flex justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                referrerPolicy="no-referrer"
                className="max-h-[74vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
