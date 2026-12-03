import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Check, Copy, Instagram, Mail, MapPin } from 'lucide-react';
import { PORTFOLIO_COPY } from '../data/portfolioData';
import { NavSectionId } from './Navbar';

interface ContactFooterSectionProps {
  onNavigate: (id: NavSectionId) => void;
  onScrollTop: () => void;
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  onNavigate,
  onScrollTop,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const collageWrapperRef = useRef<HTMLDivElement>(null);
  const contactSectionRef = useRef<HTMLElement>(null);

  const [copiedField, setCopiedField] = useState<'email' | 'instagram' | 'footerEmail' | null>(null);
  const [collageError, setCollageError] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;

    const updateParallax = () => {
      const section = contactSectionRef.current;
      const target = collageWrapperRef.current;
      if (section && target) {
        const rect = section.getBoundingClientRect();
        const viewportH = window.innerHeight;
        // Normalized progress while section passes through viewport (-1 to 1)
        const progress = ((rect.top + rect.height * 0.5) - viewportH * 0.5) / viewportH;
        const offsetY = Math.max(-28, Math.min(28, progress * -24));
        target.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
      }
      rafId = requestAnimationFrame(updateParallax);
    };

    rafId = requestAnimationFrame(updateParallax);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  const copyToClipboard = async (
    value: string,
    field: 'email' | 'instagram' | 'footerEmail'
  ) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2200);
  };

  return (
    <>
      {/* Contact Collage Section */}
      <section
        id="contacto"
        ref={contactSectionRef}
        className="relative paper-grain py-16 sm:py-22 overflow-hidden border-t border-black/10"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Column: Headline & Direct Contact Details */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-5 min-w-0"
            >
              <div className="-rotate-3 origin-left space-y-1">
                <h2 className="text-4xl sm:text-5xl font-extrabold italic tracking-tight text-[#141414] leading-[1.08]">
                  {PORTFOLIO_COPY.contact.question}
                </h2>
                <div className="inline-block pt-1">
                  <p
                    style={{ fontFamily: 'var(--font-brush)' }}
                    className="text-5xl sm:text-[62px] font-bold text-[#d43638] leading-[0.95]"
                  >
                    {PORTFOLIO_COPY.contact.headline}
                  </p>
                  <svg viewBox="0 0 320 20" className="w-60 sm:w-76 h-auto mt-1" aria-hidden="true">
                    <path
                      d="M4,14 C88,7 204,4 314,6"
                      fill="none"
                      stroke="#d43638"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              <p className="text-[19px] sm:text-[23px] leading-[1.52] text-[#272420] max-w-[560px]">
                {PORTFOLIO_COPY.contact.body}
              </p>

              {/* Contact Items */}
              <div className="space-y-3.5 pt-2 max-w-[500px]">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/45 border border-black/10 hover:border-[#c92228]/40 transition-colors">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#141414] text-white flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p
                        style={{ fontFamily: 'var(--font-brush)' }}
                        className="text-lg font-bold text-[#c92228] leading-none"
                      >
                        Correo electrónico
                      </p>
                      <a
                        href={`mailto:${PORTFOLIO_COPY.email}`}
                        className="text-sm sm:text-[15px] font-semibold text-[#141414] hover:text-[#c92228] transition-colors truncate block mt-0.5"
                      >
                        {PORTFOLIO_COPY.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => copyToClipboard(PORTFOLIO_COPY.email, 'email')}
                    aria-label="Copiar correo electrónico"
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c92228] ${
                      copiedField === 'email'
                        ? 'bg-[#141414] text-white'
                        : 'bg-[#e3ddd3] text-[#141414] hover:bg-[#c92228] hover:text-white'
                    }`}
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>¡Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Instagram */}
                <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/45 border border-black/10 hover:border-[#c92228]/40 transition-colors">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#141414] text-white flex items-center justify-center shrink-0">
                      <Instagram className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p
                        style={{ fontFamily: 'var(--font-brush)' }}
                        className="text-lg font-bold text-[#c92228] leading-none"
                      >
                        Instagram
                      </p>
                      <a
                        href={PORTFOLIO_COPY.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm sm:text-[15px] font-semibold text-[#141414] hover:text-[#c92228] transition-colors truncate mt-0.5"
                      >
                        <span>@{PORTFOLIO_COPY.instagramHandle}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      copyToClipboard(`@${PORTFOLIO_COPY.instagramHandle}`, 'instagram')
                    }
                    aria-label="Copiar usuario de Instagram"
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c92228] ${
                      copiedField === 'instagram'
                        ? 'bg-[#141414] text-white'
                        : 'bg-[#e3ddd3] text-[#141414] hover:bg-[#c92228] hover:text-white'
                    }`}
                  >
                    {copiedField === 'instagram' ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>¡Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/30 border border-black/[0.07]">
                  <div className="w-10 h-10 rounded-lg bg-[#141414] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p
                      style={{ fontFamily: 'var(--font-brush)' }}
                      className="text-lg font-bold text-[#c92228] leading-none"
                    >
                      Ubicación
                    </p>
                    <p className="text-sm sm:text-[15px] font-semibold text-[#141414] mt-0.5">
                      {PORTFOLIO_COPY.location}.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Taped Torn Skater Collage Photo with Parallax + Gentle Float */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div ref={collageWrapperRef} className="w-full max-w-[520px] will-change-transform">
                <div className="animate-organic-float relative">
                  {!collageError ? (
                    <div className="relative rounded-2xl overflow-hidden shadow-[0_24px_48px_rgba(20,20,20,0.22)]">
                      <img
                        src="/assets/carver/contact_skater_collage.webp"
                        alt="Fotografía collage de skater pegada con cinta negra"
                        referrerPolicy="no-referrer"
                        onError={() => setCollageError(true)}
                        className="w-full h-auto object-cover mix-blend-multiply"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[4/4.2] rounded-2xl bg-[#ded8ce] border border-black/15 flex flex-col items-center justify-center p-8 text-center">
                      <span className="font-bold text-[#141414]">Collage Skate — CARVER</span>
                      <span className="text-xs text-[#4a4742] mt-1">Pereira, Colombia</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Editorial Footer */}
      <footer className="bg-[#121212] text-neutral-200 border-t border-white/10">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10 pt-12 pb-8">
          {/* Top Brand + Availability */}
          <div className="space-y-3.5 pb-8 border-b border-white/15">
            <span className="block text-3xl sm:text-4xl font-extrabold tracking-[-0.04em] text-white uppercase">
              {PORTFOLIO_COPY.brand}
            </span>
            <p className="inline-block text-xs sm:text-sm text-neutral-300 bg-[#1e1e1e] border border-white/10 px-4 py-2 rounded-lg leading-relaxed">
              {PORTFOLIO_COPY.availability}
            </p>
          </div>

          {/* 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 py-8 sm:py-10 border-b border-white/15">
            {/* 01 · Navegación */}
            <div className="space-y-3 md:border-r md:border-white/10 md:pr-6 min-w-0">
              <h3
                style={{ fontFamily: 'var(--font-brush)' }}
                className="text-xl font-bold text-neutral-400 tracking-wide"
              >
                01 · Navegación
              </h3>
              <ul className="space-y-2.5 text-base font-medium">
                {(['home', 'servicios', 'proyectos', 'contacto'] as NavSectionId[]).map((id) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(id)}
                      className="capitalize text-neutral-200 hover:text-[#ff6633] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6633]"
                    >
                      {id}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* 02 · Contacto directo */}
            <div className="space-y-4 md:border-r md:border-white/10 md:pr-6 min-w-0">
              <h3
                style={{ fontFamily: 'var(--font-brush)' }}
                className="text-xl font-bold text-neutral-400 tracking-wide"
              >
                02 · Contacto directo
              </h3>

              <div className="space-y-2 min-w-0">
                <p
                  style={{ fontFamily: 'var(--font-brush)' }}
                  className="text-base text-neutral-300"
                >
                  Correo electrónico
                </p>
                <div className="flex items-center justify-between gap-2 bg-[#1c1c1c] border border-white/10 rounded-xl p-1.5 pl-3 min-w-0">
                  <span className="text-xs sm:text-sm text-neutral-100 truncate">
                    {PORTFOLIO_COPY.email}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(PORTFOLIO_COPY.email, 'footerEmail')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6633] ${
                      copiedField === 'footerEmail'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#d97228] text-white hover:bg-[#ff6633]'
                    }`}
                  >
                    {copiedField === 'footerEmail' ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>¡Copiado!</span>
                      </>
                    ) : (
                      <span>Copiar</span>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <p
                  style={{ fontFamily: 'var(--font-brush)' }}
                  className="text-base text-neutral-300"
                >
                  Instagram
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={PORTFOLIO_COPY.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm sm:text-base text-white hover:text-[#ff6633] transition-colors"
                  >
                    <span>@{PORTFOLIO_COPY.instagramHandle}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#ff6633]" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      copyToClipboard(`@${PORTFOLIO_COPY.instagramHandle}`, 'instagram')
                    }
                    aria-label="Copiar usuario de Instagram"
                    className="text-xs text-neutral-400 hover:text-white underline underline-offset-2 cursor-pointer"
                  >
                    {copiedField === 'instagram' ? '¡Copiado!' : 'Copiar'}
                  </button>
                </div>
              </div>
            </div>

            {/* 03 · Especialidades */}
            <div className="space-y-3 min-w-0">
              <h3
                style={{ fontFamily: 'var(--font-brush)' }}
                className="text-xl font-bold text-neutral-400 tracking-wide"
              >
                03 · Especialidades
              </h3>
              <ul className="space-y-3 text-base text-neutral-200">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('servicios')}
                    className="hover:text-[#ff6633] transition-colors cursor-pointer"
                  >
                    Identidad Visual
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('servicios')}
                    className="hover:text-[#ff6633] transition-colors cursor-pointer"
                  >
                    Diseño Publicitario
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('servicios')}
                    className="hover:text-[#ff6633] transition-colors cursor-pointer"
                  >
                    Branding
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright & Back to Top */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p
              style={{ fontFamily: 'var(--font-brush)' }}
              className="text-lg text-neutral-400 text-center sm:text-left"
            >
              © 2026 TiTi — Diego Toro. Todos los derechos reservados.
            </p>

            <button
              type="button"
              onClick={onScrollTop}
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#090909] border border-white/15 text-sm font-semibold text-white hover:border-[#ff6633] hover:text-[#ff6633] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6633]"
            >
              <span>Volver Arriba</span>
              <ArrowUp
                aria-hidden="true"
                className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
