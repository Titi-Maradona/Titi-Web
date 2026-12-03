import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_COPY, ServiceId, ServiceItem } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (id: ServiceId) => void;
  onViewProjects: () => void;
}

interface TornServiceCardProps {
  service: ServiceItem;
  index: number;
  onSelect: (id: ServiceId) => void;
  prefersReducedMotion: boolean | null;
}

const TornServiceCard: React.FC<TornServiceCardProps> = ({
  service,
  index,
  onSelect,
  prefersReducedMotion,
}) => {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 7).toFixed(2)),
      ry: Number((px * 8).toFixed(2)),
      hovered: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full"
    >
      <button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(service.id)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={`${service.number} ${service.title} — Ver aplicación en proyectos`}
        style={{
          transform: prefersReducedMotion
            ? undefined
            : tilt.hovered
              ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(0, -10px, 0) scale(1.015)`
              : `perspective(900px) rotateZ(${service.tiltBias}deg) translate3d(0, 0, 0)`,
          transition: tilt.hovered
            ? 'transform 140ms cubic-bezier(0.16, 1, 0.3, 1), filter 220ms ease'
            : 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1), filter 260ms ease',
          filter: tilt.hovered
            ? 'drop-shadow(0 24px 32px rgba(20, 20, 20, 0.22))'
            : 'drop-shadow(0 12px 18px rgba(20, 20, 20, 0.14))',
        }}
        className="group relative w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c92228] will-change-transform"
      >
        <div
          className={`${service.cardVariant} paper-card-surface h-full min-h-[290px] sm:min-h-[320px] px-7 sm:px-8 py-8 sm:py-9 flex flex-col justify-between relative overflow-hidden`}
        >
          {/* Subtle aged paper edge shading */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 border border-black/[0.06] bg-gradient-to-br from-white/35 via-transparent to-black/[0.05]"
          />

          <div className="relative z-10 space-y-3.5">
            <div className="flex items-baseline justify-between">
              <span
                style={{ fontFamily: 'var(--font-brush)' }}
                className="text-5xl sm:text-[54px] font-bold leading-none text-[#c92228] transition-all duration-200 group-hover:scale-110 group-hover:text-[#a51b20] inline-block origin-left"
              >
                {service.number}
              </span>
            </div>

            <h3 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#141414] leading-snug">
              {service.title}
            </h3>

            <p className="text-[19px] sm:text-[23px] leading-[1.48] text-[#2a2723]">
              {service.description}
            </p>
          </div>

          <div className="relative z-10 pt-5 mt-6 border-t border-black/10 flex items-center justify-between text-xs font-semibold text-[#141414]/75 group-hover:text-[#c92228] transition-colors">
            <span>Ver aplicado en proyecto</span>
            <ArrowRight
              aria-hidden="true"
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5"
            />
          </div>
        </div>
      </button>
    </motion.div>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onViewProjects,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="servicios"
      className="relative paper-grain py-16 sm:py-22 lg:py-24 overflow-hidden border-t border-black/[0.06]"
    >
      {/* Subtle torn-edge top paper strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-5 bg-gradient-to-b from-black/[0.05] to-transparent"
      />

      {/* Decorative background checkerboard skate strip (matches Mesa_de_trabajo_2) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[56%] h-24 checker-strip opacity-[0.14]"
        style={{
          maskImage: 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, transparent 18%, transparent 82%, rgba(0,0,0,0.85) 100%)',
          WebkitMaskImage:
            'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, transparent 18%, transparent 82%, rgba(0,0,0,0.85) 100%)',
        }}
      />

      {/* Bottom-left and bottom-right crimson collage splashes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 w-64 sm:w-80 h-40 opacity-85"
      >
        <svg viewBox="0 0 320 160" className="w-full h-full">
          <path d="M0,160 L0,45 C75,28 190,14 295,6 C265,65 210,125 145,160 Z" fill="#c92228" />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-0 w-36 sm:w-48 h-56 opacity-85"
      >
        <svg viewBox="0 0 180 220" className="w-full h-full">
          <path d="M180,220 L180,10 C120,14 55,22 15,32 C10,95 14,165 25,220 Z" fill="#c92228" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header Row: Angled Brush Title + Torn Black Note */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 lg:mb-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-block -rotate-6 origin-left">
              <h2
                style={{ fontFamily: 'var(--font-brush)' }}
                className="text-5xl sm:text-6xl lg:text-[68px] font-bold text-[#1c1b18] leading-[0.95] tracking-tight"
              >
                {PORTFOLIO_COPY.services.heading}
              </h2>
              {/* Double red brush underline */}
              <svg viewBox="0 0 340 32" className="w-64 sm:w-80 h-auto mt-1 overflow-visible" aria-hidden="true">
                <path
                  d="M6,22 C95,14 210,8 326,4"
                  fill="none"
                  stroke="#c92228"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                <path
                  d="M45,28 C125,20 205,13 280,10"
                  fill="none"
                  stroke="#c92228"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </svg>
            </div>
          </motion.div>

          {/* Dark Torn Paper Note Patch */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, rotate: 1.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex lg:justify-end"
          >
            <div className="relative max-w-[480px] drop-shadow-[0_14px_24px_rgba(0,0,0,0.22)]">
              <div className="torn-dark-note bg-[#161616] text-neutral-100 px-8 py-6 sm:px-10 sm:py-7">
                <p className="text-[19px] sm:text-[23px] italic leading-[1.48] tracking-[0.01em] text-neutral-100">
                  {PORTFOLIO_COPY.services.note}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3 Torn Paper Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PORTFOLIO_COPY.services.items.map((service, idx) => (
            <TornServiceCard
              key={service.id}
              service={service}
              index={idx}
              onSelect={onSelectService}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 sm:mt-12 flex items-center justify-between flex-wrap gap-4">
          <button
            type="button"
            onClick={onViewProjects}
            className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-[#141414] text-white text-[15px] font-semibold tracking-tight shadow-[0_10px_22px_rgba(20,20,20,0.22)] hover:bg-[#c92228] active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c92228]"
          >
            <span>{PORTFOLIO_COPY.services.cta}</span>
            <ArrowRight
              aria-hidden="true"
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5"
            />
          </button>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#4a4742]">
            Haz clic en cualquier especialidad para explorar su aplicación real.
          </p>
        </div>
      </div>
    </section>
  );
};
