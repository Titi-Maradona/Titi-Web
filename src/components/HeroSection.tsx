import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_COPY } from '../data/portfolioData';

interface HeroSectionProps {
  onExploreServices: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreServices }) => {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const buildingsLayerRef = useRef<HTMLDivElement>(null);
  const redPatchLayerRef = useRef<HTMLDivElement>(null);
  const skaterLayerRef = useRef<HTMLDivElement>(null);
  const [skaterError, setSkaterError] = useState(false);
  const [buildingsError, setBuildingsError] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;
    let currentScrollY = window.scrollY;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetPointerX = Math.max(-0.5, Math.min(0.5, nx));
      targetPointerY = Math.max(-0.5, Math.min(0.5, ny));
    };

    const handleScroll = () => {
      currentScrollY = window.scrollY;
    };

    const tick = () => {
      currentPointerX += (targetPointerX - currentPointerX) * 0.08;
      currentPointerY += (targetPointerY - currentPointerY) * 0.08;

      const clampedScroll = Math.min(currentScrollY, 900);

      if (redPatchLayerRef.current) {
        const rx = currentPointerX * -14;
        const ry = currentPointerY * -10 + clampedScroll * 0.06;
        redPatchLayerRef.current.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
      }

      if (buildingsLayerRef.current) {
        const bx = currentPointerX * -8;
        const by = currentPointerY * -6 + clampedScroll * 0.12;
        buildingsLayerRef.current.style.transform = `translate3d(${bx.toFixed(2)}px, ${by.toFixed(2)}px, 0)`;
      }

      if (skaterLayerRef.current) {
        const sx = currentPointerX * 22;
        const sy = currentPointerY * 16 - clampedScroll * 0.09;
        skaterLayerRef.current.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [prefersReducedMotion]);

  const revealEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[680px] lg:min-h-[84vh] paper-grain overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20 flex items-center"
    >
      {/* Left torn black-and-white halftone collage edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 bottom-0 w-10 sm:w-16 lg:w-20 z-10 opacity-90"
      >
        <svg viewBox="0 0 80 1000" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <pattern id="halftone-left" width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#181818" opacity="0.82" />
              <circle cx="5" cy="5" r="0.9" fill="#3a3733" opacity="0.55" />
            </pattern>
          </defs>
          <path
            d="M0,0 L48,0 L28,58 L46,118 L24,185 L52,240 L20,310 L44,390 L16,475 L40,545 L22,635 L48,720 L18,805 L44,885 L26,955 L38,1000 L0,1000 Z"
            fill="url(#halftone-left)"
          />
          <path
            d="M0,0 L32,0 L16,75 L34,155 L14,230 L38,315 L12,410 L32,505 L10,615 L36,705 L14,815 L30,910 L18,1000 L0,1000 Z"
            fill="#141414"
            opacity="0.88"
          />
        </svg>
      </div>

      {/* Top-right crimson torn paint splash (Parallax Layer 1) */}
      <div
        ref={redPatchLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -right-8 w-[260px] sm:w-[400px] lg:w-[540px] h-[280px] sm:h-[420px] lg:h-[520px] z-0 will-change-transform"
      >
        <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-[0_12px_28px_rgba(165,27,32,0.18)]">
          <path
            d="M120,25 C210,12 365,5 495,0 L500,340 C445,390 365,450 285,465 C220,475 185,415 160,340 C130,245 105,135 120,25 Z"
            fill="#c92228"
          />
          <path
            d="M126,38 C165,22 390,14 480,12 L485,320 C420,368 355,420 292,438 C238,442 200,378 175,305 C150,225 118,125 126,38 Z"
            fill="#dc262d"
            opacity="0.45"
          />
        </svg>
      </div>

      {/* Bottom-left red paint smudge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-[18%] sm:left-[26%] w-48 sm:w-64 h-24 z-0 opacity-90"
      >
        <svg viewBox="0 0 260 110" className="w-full h-full">
          <path
            d="M18,98 C44,68 92,30 144,18 C176,12 195,38 176,65 C154,95 112,106 42,108 Z"
            fill="#c92228"
          />
        </svg>
      </div>

      {/* Bottom-right gritty urban architecture silhouette (Parallax Layer 2) */}
      <div
        ref={buildingsLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 right-0 w-[92%] sm:w-[70%] lg:w-[56%] max-w-[820px] z-10 will-change-transform select-none"
      >
        {!buildingsError ? (
          <img
            src="/assets/carver/hero_buildings.webp"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBuildingsError(true)}
            className="w-full h-auto object-contain mix-blend-multiply opacity-95"
            style={{
              maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 65%, rgba(0,0,0,0.4) 88%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to top, rgba(0,0,0,1) 65%, rgba(0,0,0,0.4) 88%, transparent 100%)',
            }}
          />
        ) : (
          <div className="h-44 w-full bg-gradient-to-t from-[#141414]/20 to-transparent" />
        )}
      </div>

      {/* Main Content Split */}
      <div className="relative z-20 max-w-[1220px] mx-auto w-full pl-12 pr-5 sm:pl-16 sm:pr-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column: Staggered Paper Ink Reveal */}
          <div className="lg:col-span-6 space-y-5 lg:pr-4">
            {/* Scribbled TiTi Wordmark + Subtitle */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.65, ease: revealEase }}
              className="inline-block -rotate-6 origin-left pt-4 sm:pt-2"
            >
              {/* Hand-scribbled crimson TiTi lettering matching the artboard */}
              <svg
                viewBox="0 0 360 150"
                className="w-[220px] sm:w-[290px] lg:w-[330px] h-auto overflow-visible"
                role="img"
                aria-label="TiTi"
              >
                <g
                  fill="none"
                  stroke="#c92228"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* First T */}
                  <path
                    d="M12,38 C44,28 84,20 120,16 M18,43 C52,32 88,24 114,20 M66,30 L56,128 M71,28 L61,126 M62,48 L67,44 M58,72 L65,68 M55,98 L63,94"
                    strokeWidth="9.5"
                  />
                  {/* Hatching texture on first T */}
                  <path
                    d="M22,35 L32,31 M44,28 L55,24 M76,22 L92,19 M58,56 L69,52 M56,84 L67,80 M53,112 L64,108"
                    strokeWidth="4.5"
                    opacity="0.85"
                  />

                  {/* First i */}
                  <path
                    d="M134,42 L139,35 M126,64 L120,122 M131,62 L125,120"
                    strokeWidth="9"
                  />
                  <path
                    d="M122,74 L132,70 M120,94 L130,90 M119,112 L128,108"
                    strokeWidth="4.5"
                    opacity="0.85"
                  />

                  {/* Second T */}
                  <path
                    d="M168,26 C206,18 248,11 284,8 M174,31 C212,22 252,16 278,13 M224,20 L214,122 M229,19 L219,120"
                    strokeWidth="9.5"
                  />
                  <path
                    d="M184,24 L196,20 M240,14 L258,11 M216,46 L228,42 M213,74 L225,70 M211,102 L222,98"
                    strokeWidth="4.5"
                    opacity="0.85"
                  />

                  {/* Second i */}
                  <path
                    d="M300,30 L306,22 M292,54 L286,116 M297,52 L291,114"
                    strokeWidth="9"
                  />
                  <path
                    d="M288,68 L298,64 M286,88 L296,84 M285,106 L294,102"
                    strokeWidth="4.5"
                    opacity="0.85"
                  />
                </g>
              </svg>

              <p
                style={{ fontFamily: 'var(--font-brush)' }}
                className="text-xl sm:text-2xl lg:text-[27px] font-bold tracking-wide text-[#141414] mt-1 pl-2"
              >
                {PORTFOLIO_COPY.hero.subtitle}
              </p>
            </motion.div>

            {/* Hola, Soy TiTi */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: revealEase }}
              className="space-y-3 pt-2"
            >
              <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-[#141414] leading-[1.15]">
                {PORTFOLIO_COPY.hero.greeting}
              </h1>
              <p className="text-[19px] sm:text-[23px] leading-[1.52] text-[#2b2926] max-w-[580px]">
                {PORTFOLIO_COPY.hero.bio}
              </p>
            </motion.div>

            {/* Primary CTA Button */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: revealEase }}
              className="pt-2"
            >
              <button
                type="button"
                onClick={onExploreServices}
                className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-[#141414] text-white text-[15px] font-semibold tracking-tight shadow-[0_10px_24px_rgba(20,20,20,0.2)] hover:bg-[#c92228] hover:shadow-[0_14px_28px_rgba(201,34,40,0.28)] active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c92228]"
              >
                <span>{PORTFOLIO_COPY.hero.cta}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5"
                />
              </button>
            </motion.div>
          </div>

          {/* Right Column: Skater Sticker Cutout (Parallax Layer 3) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end items-center relative">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: revealEase }}
              className="relative w-full max-w-[460px] lg:max-w-[540px]"
            >
              <div
                ref={skaterLayerRef}
                className="relative will-change-transform drop-shadow-[0_24px_38px_rgba(20,20,20,0.26)]"
              >
                {!skaterError ? (
                  <svg viewBox="0 0 1000 1108" className="w-full h-auto overflow-visible">
                    <defs>
                      {/* Follows the exact white paper sticker silhouette around the skater */}
                      <clipPath id="skater-sticker-clip">
                        <path
                          d="M412,115 C428,62 478,44 548,54 C600,62 632,88 672,126 C735,124 805,134 868,166 C926,204 958,284 962,380 C966,464 944,548 914,616 C878,638 830,656 785,686 C776,725 772,772 786,826 C810,872 824,938 820,992 C816,1045 772,1078 706,1084 C644,1088 574,1072 520,1046 C460,1016 342,962 238,895 C135,826 66,742 58,684 C50,636 86,608 148,616 C210,626 248,640 282,654 C248,595 236,545 256,512 C282,475 322,472 342,468 C332,402 332,332 356,282 C372,250 388,236 404,228 C340,218 282,216 232,248 C196,272 168,266 156,246 C144,225 162,190 198,172 C248,148 332,148 408,154 C406,138 408,125 412,115 Z"
                        />
                      </clipPath>
                    </defs>
                    <image
                      href="/assets/carver/hero_skater.webp"
                      width="1000"
                      height="1108"
                      clipPath="url(#skater-sticker-clip)"
                      preserveAspectRatio="xMidYMid slice"
                      onError={() => setSkaterError(true)}
                    />
                  </svg>
                ) : (
                  <div className="aspect-[10/11] rounded-2xl bg-[#e4dfd5] border border-black/10 flex flex-col items-center justify-center p-8 text-center">
                    <span className="text-lg font-bold text-[#141414]">TiTi — Skate & Diseño</span>
                    <span className="text-sm text-[#4a4742] mt-1">Ilustración collage urbano</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
