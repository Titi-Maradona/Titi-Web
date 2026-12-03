import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUp, X } from 'lucide-react';
import {
  PORTFOLIO_COPY,
  PROJECTS_DATA,
  ProjectId,
  ServiceId,
} from '../data/portfolioData';
import { UrbanBurguerShowcase } from './UrbanBurguerShowcase';
import { CapitanCrunchShowcase } from './CapitanCrunchShowcase';

interface ProjectSectionProps {
  activeProjectId: ProjectId;
  onSelectProject: (id: ProjectId) => void;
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
  activeProjectId,
  onSelectProject,
  activeServiceFilter,
  onChangeServiceFilter,
  onGoContact,
  onScrollTop,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [lightbox, setLightbox] = useState<LightboxMedia | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [lightbox]);

  const activeProject =
    PROJECTS_DATA.find((p) => p.id === activeProjectId) ?? PROJECTS_DATA[0];

  const selectedServiceObj = PORTFOLIO_COPY.services.items.find(
    (s) => s.id === activeServiceFilter
  );

  const handleProjectSwitch = (id: ProjectId) => {
    onChangeServiceFilter('all');
    if (id === activeProjectId) return;
    onSelectProject(id);
  };

  const transitionDuration = prefersReducedMotion ? 0 : 0.22;

  return (
    <section id="proyectos" ref={sectionRef} className="relative overflow-hidden">
      {/* Top Light Paper Case Study Header + Scalable Project Selector */}
      <div className="paper-grain relative pt-12 sm:pt-16 pb-14 sm:pb-18">
        {/* Top-right crimson collage accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 right-0 w-40 sm:w-64 h-48 opacity-90"
        >
          <svg viewBox="0 0 280 220" className="w-full h-full">
            <path d="M280,0 L48,18 C22,68 42,135 110,165 C178,195 245,175 280,150 Z" fill="#c92228" />
          </svg>
        </div>

        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8 sm:space-y-10">
          {/* "Proyectos" Crimson Brush Header + Scalable Project Selector */}
          <div className="space-y-6">
            <div className="text-center space-y-2.5">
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
                  {PORTFOLIO_COPY.projectsSection.kicker}
                </span>
              </div>

              <p className="text-[19px] sm:text-[23px] leading-[1.45] text-[#4a4742] max-w-[740px] mx-auto">
                {PORTFOLIO_COPY.projectsSection.selectorHint}
              </p>
            </div>

            {/* Scalable Interactive Project Selector */}
            <div
              role="tablist"
              aria-label="Selector de proyectos de portafolio"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4 sm:gap-5 max-w-[960px] mx-auto items-stretch"
            >
              {PROJECTS_DATA.map((proj) => {
                const isActive = proj.id === activeProject.id;
                const matchesService =
                  activeServiceFilter === 'all' || proj.services.includes(activeServiceFilter);

                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleProjectSwitch(proj.id)}
                    className={`group relative h-full flex flex-col justify-between text-left rounded-2xl p-5 sm:p-6 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c92228] ${
                      isActive
                        ? 'bg-[#141414] text-white shadow-[0_18px_36px_rgba(20,20,20,0.24)] -translate-y-0.5'
                        : matchesService
                          ? 'paper-card-surface text-[#141414] border border-black/15 hover:border-[#c92228]/60 hover:-translate-y-0.5 shadow-[0_6px_16px_rgba(20,20,20,0.08)]'
                          : 'bg-[#e3ded4]/70 text-[#4a4742] border border-black/10 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span
                            style={{ fontFamily: 'var(--font-brush)' }}
                            className="text-3xl font-bold leading-none"
                          >
                            <span style={{ color: isActive ? proj.accentHex : '#c92228' }}>
                              {proj.index}.
                            </span>
                          </span>
                          <span className="text-lg sm:text-xl font-extrabold tracking-tight leading-snug">
                            {proj.shortName}
                          </span>
                        </div>
                        <p
                          className={`text-xs sm:text-sm font-medium ${
                            isActive ? 'text-neutral-300' : 'text-[#4a4742]'
                          }`}
                        >
                          {proj.discipline}
                        </p>
                      </div>

                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-md shrink-0 whitespace-nowrap ${
                          isActive
                            ? 'bg-white/10 text-white'
                            : 'bg-black/[0.06] text-[#141414]/80 group-hover:bg-[#c92228] group-hover:text-white transition-colors'
                        }`}
                      >
                        {isActive ? 'Activo' : 'Explorar'}
                      </span>
                    </div>

                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isActive ? 'text-neutral-300' : 'text-[#2b2926]'
                      }`}
                    >
                      {proj.selectorSummary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Project Editorial Intro */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: transitionDuration, ease: [0.16, 1, 0.3, 1] }}
              className="text-center max-w-[700px] mx-auto space-y-3.5 pt-2"
            >
              <div className="space-y-0.5">
                <h2
                  style={
                    activeProject.id === 'capitan-crunch'
                      ? { fontFamily: 'var(--font-cereal)' }
                      : undefined
                  }
                  className={`tracking-tight text-[#141414] uppercase ${
                    activeProject.id === 'capitan-crunch'
                      ? 'text-4xl sm:text-[54px] leading-[0.98] tracking-wide'
                      : 'text-3xl sm:text-[42px] font-extrabold leading-[1.05]'
                  }`}
                >
                  {activeProject.titleTop}
                </h2>
                <p
                  style={{
                    fontFamily:
                      activeProject.id === 'capitan-crunch'
                        ? 'var(--font-cereal)'
                        : 'var(--font-brush)',
                    color:
                      activeProject.id === 'capitan-crunch'
                        ? '#0284c7'
                        : activeProject.accentHex,
                  }}
                  className={`leading-[0.95] ${
                    activeProject.id === 'capitan-crunch'
                      ? 'text-4xl sm:text-[54px] tracking-wide'
                      : 'text-4xl sm:text-[48px] font-bold'
                  }`}
                >
                  {activeProject.titleAccent}
                </p>
              </div>

              <div
                style={{ fontFamily: 'var(--font-brush)' }}
                className="text-[21px] sm:text-[23px] text-[#1c1b18] leading-snug pt-1 text-left max-w-[660px] mx-auto"
              >
                <p>{activeProject.discipline}</p>
                <p className="text-[#4a4742]">{activeProject.type}</p>
              </div>

              <p className="text-[19px] sm:text-[23px] leading-[1.52] text-[#272420] text-left max-w-[660px] mx-auto">
                {activeProject.overview}
              </p>
            </motion.div>
          </AnimatePresence>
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

      {/* Unified Dark Carbon Showcase through the end of Proyectos */}
      <div className="bg-gradient-to-b from-[#121212] via-[#141414] to-[#0f0f0f] text-neutral-100 pt-4 pb-14 sm:pb-16 relative border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 0)',
            backgroundSize: '22px 22px',
          }}
        />

        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8 sm:space-y-10">
          {/* Dark Torn Note Sub-header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
            <div className="torn-dark-note bg-[#1c1c1c] border border-white/[0.07] px-7 py-5 sm:px-8 sm:py-5 inline-block shadow-[0_14px_30px_rgba(0,0,0,0.45)]">
              <p
                className="text-xs font-medium tracking-wide"
                style={{ color: activeProject.accentHex }}
              >
                {activeProject.subKicker}
              </p>
              <h3
                style={
                  activeProject.id === 'capitan-crunch'
                    ? { fontFamily: 'var(--font-cereal)' }
                    : undefined
                }
                className={`text-2xl sm:text-[26px] tracking-tight text-white mt-0.5 leading-tight ${
                  activeProject.id === 'capitan-crunch' ? 'font-normal tracking-wide' : 'font-bold'
                }`}
              >
                {activeProject.subTitle}
              </h3>
            </div>

            {selectedServiceObj && (
              <div className="flex items-center gap-3 text-xs text-[#ff8f66]">
                <span>Enfoque: {selectedServiceObj.relatedFocus}</span>
                <button
                  type="button"
                  onClick={() => onChangeServiceFilter('all')}
                  className="text-neutral-300 hover:text-white underline underline-offset-2 shrink-0 cursor-pointer"
                >
                  Ver todo
                </button>
              </div>
            )}
          </div>

          {/* Active Project Showcase Body */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: transitionDuration, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeProject.id === 'urban-burguer' ? (
                <UrbanBurguerShowcase
                  project={activeProject}
                  activeServiceFilter={activeServiceFilter}
                  onOpenLightbox={setLightbox}
                />
              ) : (
                <CapitanCrunchShowcase
                  project={activeProject}
                  activeServiceFilter={activeServiceFilter}
                  onOpenLightbox={setLightbox}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Bottom Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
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
            className="relative max-w-5xl w-full bg-[#1a1a1a] border border-white/15 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4"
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
