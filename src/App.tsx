/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Navbar, NavSectionId } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectSection } from './components/ProjectSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { PORTFOLIO_COPY, ProjectId, ServiceId } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [activeProjectId, setActiveProjectId] = useState<ProjectId>('urban-burguer');
  const [activeServiceFilter, setActiveServiceFilter] = useState<ServiceId | 'all'>('all');

  const scrollToSection = useCallback((id: NavSectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  }, []);

  const scrollToTop = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  }, []);

  const handleSelectService = useCallback(
    (serviceId: ServiceId) => {
      setActiveServiceFilter(serviceId);
      const serviceItem = PORTFOLIO_COPY.services.items.find((item) => item.id === serviceId);
      if (serviceItem) {
        setActiveProjectId(serviceItem.defaultProjectId);
      }
      scrollToSection('proyectos');
    },
    [scrollToSection]
  );

  // Scroll spy to highlight current active section in Navbar
  useEffect(() => {
    const sectionIds: NavSectionId[] = ['home', 'servicios', 'proyectos', 'contacto'];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-35% 0px -50% 0px',
          threshold: 0.01,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#ece8e1] text-[#141414]">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <HeroSection onExploreServices={() => scrollToSection('servicios')} />

        <ServicesSection
          onSelectService={handleSelectService}
          onViewProjects={() => {
            setActiveServiceFilter('all');
            scrollToSection('proyectos');
          }}
        />

        <ProjectSection
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
          activeServiceFilter={activeServiceFilter}
          onChangeServiceFilter={setActiveServiceFilter}
          onGoContact={() => scrollToSection('contacto')}
          onScrollTop={scrollToTop}
        />

        <ContactFooterSection onNavigate={scrollToSection} onScrollTop={scrollToTop} />
      </main>
    </div>
  );
}
