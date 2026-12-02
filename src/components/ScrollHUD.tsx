'use client';

import React from 'react';
import styled from 'styled-components';
import { motion, useScroll, useSpring } from 'framer-motion';
import { SCENE_CHAPTERS, ThemeMode } from '../data/portfolioData';

interface ScrollHUDProps {
  theme: ThemeMode;
  activeChapterIndex: number;
}

const TopScrubberTrack = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 200;
  pointer-events: none;
  background: transparent;
`;

const TopScrubberFill = styled(motion.div)<{ $mode: ThemeMode }>`
  height: 100%;
  width: 100%;
  transform-origin: 0% 50%;
  background: ${props =>
    props.$mode === 'dark'
      ? 'linear-gradient(90deg, #00f5a0, #06b6d4, #3b82f6, #8b5cf6)'
      : 'linear-gradient(90deg, #059669, #0891b2, #2563eb, #7c3aed)'};
  box-shadow: 0 0 12px rgba(0, 245, 160, 0.7);
`;

/* Ultra-slim edge indicator dots (no floating box, zero content overlap) */
const EdgeDots = styled.nav`
  position: fixed;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 80;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  pointer-events: none;

  @media (max-width: 1280px) {
    display: none;
  }
`;

const DotLink = styled.a<{ $active: boolean; $mode: ThemeMode }>`
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 2px;
  text-decoration: none;

  span.tip {
    opacity: 0;
    transform: translateX(6px);
    transition: all 0.2s ease;
    font-family: var(--font-mono);
    font-size: 0.65rem;
    font-weight: 600;
    padding: 2px 7px;
    border-radius: 6px;
    background: ${props =>
      props.$mode === 'dark' ? 'rgba(8, 13, 22, 0.9)' : 'rgba(255, 255, 255, 0.95)'};
    color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
    border: 1px solid rgba(0, 245, 160, 0.25);
    pointer-events: none;
  }

  span.dot {
    width: 6px;
    height: ${props => (props.$active ? '20px' : '6px')};
    border-radius: 999px;
    transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    background: ${props =>
      props.$active
        ? props.$mode === 'dark'
          ? 'linear-gradient(180deg, #00f5a0, #3b82f6)'
          : 'linear-gradient(180deg, #059669, #2563eb)'
        : props.$mode === 'dark'
        ? 'rgba(148, 163, 184, 0.32)'
        : 'rgba(100, 116, 139, 0.32)'};
    box-shadow: ${props => (props.$active ? '0 0 8px rgba(0, 245, 160, 0.65)' : 'none')};
  }

  &:hover span.tip {
    opacity: 1;
    transform: translateX(0);
  }
`;

const ScrollHUD: React.FC<ScrollHUDProps> = ({ theme, activeChapterIndex }) => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <>
      <TopScrubberTrack>
        <TopScrubberFill $mode={theme} style={{ scaleX: smoothProgress }} />
      </TopScrubberTrack>

      <EdgeDots aria-label="Section progress">
        {SCENE_CHAPTERS.map((chapter, idx) => {
          const isActive = idx === activeChapterIndex;
          return (
            <DotLink
              key={chapter.id}
              href={`#${chapter.id}`}
              $active={isActive}
              $mode={theme}
              title={chapter.shortLabel}
            >
              <span className="tip">{chapter.shortLabel}</span>
              <span className="dot" />
            </DotLink>
          );
        })}
      </EdgeDots>
    </>
  );
};

export default ScrollHUD;
