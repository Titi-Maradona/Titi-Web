import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Compass, Copy, Layers, Maximize2, Sparkles } from 'lucide-react';
import {
  CAPITAN_CRUNCH_CONTENT,
  ColorSwatch,
  CrunchPieceId,
  ProjectEntry,
  ProjectPiece,
  ServiceId,
} from '../data/portfolioData';

interface LightboxMedia {
  src: string;
  title: string;
  subtitle: string;
}

interface CapitanCrunchShowcaseProps {
  project: ProjectEntry;
  activeServiceFilter: ServiceId | 'all';
  onOpenLightbox: (media: LightboxMedia) => void;
}

interface DepthPieceCardProps {
  piece: ProjectPiece;
  featured?: boolean;
  prefersReducedMotion: boolean | null;
  hasError: boolean;
  onError: () => void;
  onOpen: () => void;
}

const DepthPieceCard: React.FC<DepthPieceCardProps> = ({
  piece,
  featured = false,
  prefersReducedMotion,
  hasError,
  onError,
  onOpen,
}) => {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 5.5).toFixed(2)),
      ry: Number((px * 6.5).toFixed(2)),
      mx: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      my: Math.round(((e.clientY - rect.top) / rect.height) * 100),
      hovered: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false });
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onOpen}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: prefersReducedMotion
          ? undefined
          : tilt.hovered
            ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(0, -6px, 0)`
            : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)',
        transition: tilt.hovered
          ? 'transform 140ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease'
          : 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease',
      }}
      className={`group relative w-full h-full flex flex-col justify-between text-left rounded-3xl bg-[#1e1e1e] border border-white/15 hover:border-[#38bdf8]/65 shadow-[0_20px_42px_rgba(0,0,0,0.45)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38bdf8] will-change-transform ${
        featured ? 'p-5 sm:p-7' : 'p-4 sm:p-5'
      }`}
    >
      {/* Subtle pointer-tracking specular sheen */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300"
          style={{
            opacity: tilt.hovered ? 0.9 : 0,
            background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(56, 189, 248, 0.14), transparent 55%)`,
          }}
        />
      )}

      <div
        className={`relative z-10 w-full overflow-hidden rounded-2xl flex items-center justify-center ${
          featured ? 'aspect-[4/3] max-h-[540px]' : 'aspect-[4/3]'
        } ${piece.bgClass ?? 'bg-[#171717]'}`}
      >
        {!hasError ? (
          <img
            src={piece.src}
            alt={piece.alt}
            referrerPolicy="no-referrer"
            onError={onError}
            className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-neutral-300">
            <span className="font-bold text-lg">{piece.title}</span>
            <span className="text-xs text-neutral-400 mt-1">{piece.subtitle}</span>
          </div>
        )}

        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-black/75 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Ampliar</span>
        </span>
      </div>

      <div className="relative z-10 mt-4 space-y-1">
        <span className="text-xs font-semibold tracking-wide uppercase text-[#facc15]">
          {piece.categoryLabel}
        </span>
        <h4
          style={{ fontFamily: 'var(--font-cereal)' }}
          className="text-xl sm:text-[22px] tracking-wide text-white leading-snug"
        >
          {piece.title}
        </h4>
        <p className="text-sm text-neutral-300 leading-relaxed">{piece.subtitle}</p>
      </div>
    </button>
  );
};

const INTERACTIVE_DYNAMICS = [
  {
    id: 'laberinto',
    label: 'Laberinto Lateral',
    title: '¡Ayuda al oso a encontrar su comida!',
    description:
      'El costado derecho de la caja integra un laberinto gráfico en azul capitán donde el consumidor guía al oso polar hacia el pez ártico, prolongando la interacción física con el empaque.',
  },
  {
    id: 'ficha',
    label: 'Ficha Recortable',
    title: 'Ficha del Conocimiento Polar',
    description:
      'Una solapa lateral marcada con "Recorta aquí" incluye un dato curioso sobre el olfato de los osos polares, convirtiendo el empaque en una tarjeta coleccionable educativa.',
  },
  {
    id: 'anuncio',
    label: 'Campaña Publicitaria',
    title: '¡El cereal de grandes aventuras!',
    description:
      'La pieza publicitaria combina el entorno ártico, salpicaduras de leche en movimiento y el letrero en madera "¡Colecciónalas todas!" para impulsar la compra y recordación.',
  },
] as const;

export const CapitanCrunchShowcase: React.FC<CapitanCrunchShowcaseProps> = ({
  project,
  activeServiceFilter,
  onOpenLightbox,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedPiece, setSelectedPiece] = useState<CrunchPieceId>('todas');
  const [activeDynamic, setActiveDynamic] =
    useState<(typeof INTERACTIVE_DYNAMICS)[number]['id']>('laberinto');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [hoveredSwatch, setHoveredSwatch] = useState<string | null>(null);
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

  const pieceTabs: { id: CrunchPieceId; label: string }[] = [
    { id: 'todas', label: 'Todas las piezas' },
    { id: 'maqueta', label: 'Maqueta 3D' },
    { id: 'troquelado', label: 'Plano Troquelado' },
    { id: 'anuncio', label: 'Anuncio Publicitario' },
  ];

  const visiblePieces =
    selectedPiece === 'todas'
      ? CAPITAN_CRUNCH_CONTENT.pieces
      : CAPITAN_CRUNCH_CONTENT.pieces.filter((p) => p.id === selectedPiece);

  const currentDynamic =
    INTERACTIVE_DYNAMICS.find((d) => d.id === activeDynamic) ?? INTERACTIVE_DYNAMICS[0];

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Sub-selector de Piezas del Proyecto */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-neutral-300">
          <Layers className="w-4 h-4 text-[#38bdf8] shrink-0" aria-hidden="true" />
          <span>Explora cada pieza gráfica de empaque y publicidad:</span>
        </div>

        <div
          role="tablist"
          aria-label="Selector de piezas de Capitán Crunch"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#1d1d1d] border border-white/10"
        >
          {pieceTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selectedPiece === tab.id}
              onClick={() => setSelectedPiece(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedPiece === tab.id
                  ? 'bg-[#38bdf8] text-[#0c1a26]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Pieces Grid / Single Featured Inspector */}
      {selectedPiece === 'todas' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visiblePieces.map((piece, idx) => (
            <motion.div
              key={piece.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-full"
            >
              <DepthPieceCard
                piece={piece}
                prefersReducedMotion={prefersReducedMotion}
                hasError={!!imgErrors[piece.id]}
                onError={() => setImgErrors((prev) => ({ ...prev, [piece.id]: true }))}
                onOpen={() =>
                  onOpenLightbox({
                    src: piece.src,
                    title: piece.title,
                    subtitle: piece.subtitle,
                  })
                }
              />
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          key={selectedPiece}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[840px] mx-auto"
        >
          {visiblePieces.map((piece) => (
            <DepthPieceCard
              key={piece.id}
              piece={piece}
              featured
              prefersReducedMotion={prefersReducedMotion}
              hasError={!!imgErrors[piece.id]}
              onError={() => setImgErrors((prev) => ({ ...prev, [piece.id]: true }))}
              onOpen={() =>
                onOpenLightbox({
                  src: piece.src,
                  title: piece.title,
                  subtitle: piece.subtitle,
                })
              }
            />
          ))}
        </motion.div>
      )}

      {/* Doble Enfoque: Identidad/Empaque & Publicidad/Dinámica Lúdica */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CAPITAN_CRUNCH_CONTENT.highlights.map((block) => {
          const isFocused =
            activeServiceFilter === 'all' ||
            (block.id === 'empaque' &&
              (activeServiceFilter === 'identidad' || activeServiceFilter === 'branding')) ||
            (block.id === 'publicidad' && activeServiceFilter === 'publicitario');

          return (
            <div
              key={block.id}
              className={`rounded-3xl bg-[#1b1b1b] border p-6 sm:p-7 flex flex-col justify-between gap-5 transition-all duration-300 ${
                isFocused
                  ? 'border-white/15 shadow-[0_16px_36px_rgba(0,0,0,0.38)]'
                  : 'border-white/5 opacity-60 hover:opacity-100'
              }`}
            >
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#facc15] block">
                    {block.kicker}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                    {block.title}
                  </h4>
                </div>

                <p className="text-[19px] sm:text-[23px] leading-[1.48] text-neutral-300">
                  {block.description}
                </p>
              </div>

              <ul className="space-y-2.5 pt-4 border-t border-white/10 text-sm sm:text-[15px] leading-relaxed text-neutral-200">
                {block.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <Sparkles
                      className="w-4 h-4 text-[#38bdf8] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Interactive Packaging Playful Mechanics Explorer */}
      <div className="space-y-4">
        <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold italic tracking-wide uppercase text-white">
            Dinámica Lúdica del Empaque
          </h3>
          <span className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#38bdf8]">
            Experiencia & Colección
          </span>
        </div>

        <div className="rounded-3xl bg-[#1a1e24] border border-[#38bdf8]/20 p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {INTERACTIVE_DYNAMICS.map((dyn) => (
              <button
                key={dyn.id}
                type="button"
                onClick={() => setActiveDynamic(dyn.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeDynamic === dyn.id
                    ? 'bg-[#facc15] text-[#121212]'
                    : 'bg-white/5 text-neutral-200 hover:bg-white/10'
                }`}
              >
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dyn.label}</span>
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            <h4
              style={{ fontFamily: 'var(--font-cereal)' }}
              className="text-3xl sm:text-4xl tracking-wide text-[#38bdf8] leading-tight"
            >
              {currentDynamic.title}
            </h4>
            <p className="text-[19px] sm:text-[23px] leading-[1.5] text-neutral-200 max-w-[780px]">
              {currentDynamic.description}
            </p>
          </div>
        </div>
      </div>

      {/* Sistema Cromático de Capitán Crunch */}
      <div
        className={`transition-opacity duration-300 ${
          activeServiceFilter !== 'all' && activeServiceFilter !== 'identidad'
            ? 'opacity-80 hover:opacity-100'
            : 'opacity-100'
        }`}
      >
        <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2.5 mb-5">
          <h3 className="text-sm sm:text-base font-bold italic tracking-wide uppercase text-white">
            Sistema Cromático
          </h3>
          <span className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#facc15]">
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
                className="group relative text-left rounded-2xl bg-[#1c1c1c] border border-white/12 overflow-hidden shadow-[0_8px_22px_rgba(0,0,0,0.35)] hover:-translate-y-1 hover:border-[#38bdf8]/55 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8]"
              >
                <div
                  className="h-20 w-full border-b border-white/10 relative flex items-end justify-end p-2.5"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-mono px-2 py-1 rounded-md transition-opacity duration-150 ${
                      swatch.hex === '#FACC15' || swatch.hex === '#38BDF8'
                        ? 'bg-black/20 text-[#121212]'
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
    </div>
  );
};
