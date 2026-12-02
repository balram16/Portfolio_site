'use client';

import React, { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import styled from 'styled-components';
import Header from './components/Header';
import Home from './components/Home';
import VelocityMarquee from './components/VelocityMarquee';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CinematicCanvas from './components/CinematicCanvas';
import ScrollHUD from './components/ScrollHUD';
import CommandPalette from './components/CommandPalette';
import { SCENE_CHAPTERS, ThemeMode } from './data/portfolioData';

const AppContainer = styled.main`
  min-height: 100vh;
  position: relative;
  overflow-x: clip;
`;

const HomePage = () => {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme-v2');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.body.className = `${theme}-theme`;
    localStorage.setItem('portfolio-theme-v2', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Deterministic scroll-position spy so the active nav highlight tracks every section accurately
  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      if (scrollY + winHeight >= docHeight - 40) {
        setActiveChapterIndex(SCENE_CHAPTERS.length - 1);
        return;
      }

      const probeY = scrollY + winHeight * 0.35;
      let currentIdx = 0;

      for (let i = 0; i < SCENE_CHAPTERS.length; i++) {
        const el = document.getElementById(SCENE_CHAPTERS[i].id);
        if (!el) continue;
        const sectionTop = el.getBoundingClientRect().top + scrollY;
        if (sectionTop <= probeY) {
          currentIdx = i;
        }
      }

      setActiveChapterIndex(currentIdx);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  const handleThemeToggle = (e: React.MouseEvent) => {
    const clientX = e?.clientX || window.innerWidth - 60;
    const clientY = e?.clientY || 36;
    const nextTheme: ThemeMode = theme === 'light' ? 'dark' : 'light';
    const isDark = nextTheme === 'dark';
    const accent = isDark ? '#00f5a0' : '#059669';
    const glow = isDark ? '#8b5cf6' : '#2563eb';

    const maxX = Math.max(clientX, window.innerWidth - clientX);
    const maxY = Math.max(clientY, window.innerHeight - clientY);
    const maxRadius = Math.sqrt(maxX * maxX + maxY * maxY) + 40;

    const launchWaveEffects = () => {
      // Glowing expanding edge ring synced with the live theme wave
      const ring = document.createElement('div');
      Object.assign(ring.style, {
        position: 'fixed',
        left: `${clientX}px`,
        top: `${clientY}px`,
        width: '0px',
        height: '0px',
        borderRadius: '50%',
        border: `2.5px solid ${accent}`,
        boxShadow: `0 0 22px ${accent}, 0 0 42px ${glow}55`,
        pointerEvents: 'none',
        zIndex: '2147483647',
        transform: 'translate(-50%, -50%)',
      });
      document.body.appendChild(ring);
      const ringSize = maxRadius * 2;
      ring
        .animate(
          [
            { width: '0px', height: '0px', opacity: 0.95 },
            { width: `${ringSize}px`, height: `${ringSize}px`, opacity: 0 },
          ],
          {
            duration: 680,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'forwards',
          }
        )
        .onfinish = () => ring.remove();

      // Radial spark burst from toggle origin
      for (let i = 0; i < 16; i++) {
        const p = document.createElement('div');
        const angle = (360 / 16) * i + (Math.random() * 12 - 6);
        const dist = 36 + Math.random() * 110;
        const dx = Math.cos((angle * Math.PI) / 180) * dist;
        const dy = Math.sin((angle * Math.PI) / 180) * dist;
        const size = 2.5 + Math.random() * 4;
        const color = i % 2 === 0 ? accent : glow;
        Object.assign(p.style, {
          position: 'fixed',
          left: `${clientX}px`,
          top: `${clientY}px`,
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: '50%',
          background: color,
          boxShadow: `0 0 ${6 + size}px ${color}`,
          pointerEvents: 'none',
          zIndex: '2147483647',
        });
        document.body.appendChild(p);
        p.animate(
          [
            { opacity: 1, transform: 'translate(0,0) scale(1)' },
            { opacity: 0.8, transform: `translate(${dx * 0.55}px,${dy * 0.55}px) scale(1.25)`, offset: 0.45 },
            { opacity: 0, transform: `translate(${dx}px,${dy}px) scale(0)` },
          ],
          {
            duration: 420 + Math.random() * 280,
            easing: 'cubic-bezier(0.22,0.61,0.36,1)',
            fill: 'forwards',
          }
        ).onfinish = () => p.remove();
      }
    };

    type ViewTransitionLike = { ready: Promise<void>; finished: Promise<void> };
    type DocWithVT = Document & {
      startViewTransition?: (cb: () => void) => ViewTransitionLike;
    };

    const doc = document as DocWithVT;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && typeof doc.startViewTransition === 'function') {
      document.documentElement.classList.add('theme-switching');
      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme);
        });
        document.body.className = `${nextTheme}-theme`;
        localStorage.setItem('portfolio-theme-v2', nextTheme);
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${clientX}px ${clientY}px)`,
                `circle(${maxRadius}px at ${clientX}px ${clientY}px)`,
              ],
            },
            {
              duration: 680,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
          launchWaveEffects();
        })
        .catch(() => {
          // Ignore transition cancellation errors when clicking rapidly
        });

      transition.finished.finally(() => {
        document.documentElement.classList.remove('theme-switching');
      });
    } else {
      setTheme(nextTheme);
      if (!prefersReduced) launchWaveEffects();
    }
  };

  return (
    <AppContainer>
      <div className="grid-backdrop" aria-hidden="true" />
      <div className="scanline-overlay" aria-hidden="true" />
      <CinematicCanvas theme={theme} activeChapterIndex={activeChapterIndex} />

      <Header
        theme={theme}
        toggleTheme={handleThemeToggle}
        activeChapterIndex={activeChapterIndex}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      <ScrollHUD theme={theme} activeChapterIndex={activeChapterIndex} />

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={handleThemeToggle}
      />

      <Home theme={theme} />
      <VelocityMarquee theme={theme} />
      <About theme={theme} />
      <Skills theme={theme} />
      <Experience theme={theme} />
      <Projects theme={theme} />
      <Contact theme={theme} />
    </AppContainer>
  );
};

export default HomePage;
