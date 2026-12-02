'use client';

import React, { useRef } from 'react';
import styled from 'styled-components';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from 'framer-motion';
import { TECH_MARQUEE_ROW_1, TECH_MARQUEE_ROW_2, ThemeMode } from '../data/portfolioData';

interface VelocityMarqueeProps {
  theme: ThemeMode;
}

const RibbonWrapper = styled.div<{ $mode: ThemeMode }>`
  width: 100%;
  overflow: hidden;
  padding: 22px 0;
  position: relative;
  z-index: 2;
  border-top: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.12)' : 'rgba(37, 99, 235, 0.12)')};
  border-bottom: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.12)' : 'rgba(37, 99, 235, 0.12)')};
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(6, 10, 18, 0.65)' : 'rgba(255, 255, 255, 0.7)'};
  backdrop-filter: blur(10px);
`;

const Track = styled.div`
  overflow: hidden;
  white-space: nowrap;
  display: flex;
  flex-wrap: nowrap;
  margin: 5px 0;
`;

const Scroller = styled(motion.div)`
  display: flex;
  white-space: nowrap;
  flex-wrap: nowrap;
  gap: 18px;
`;

const Pill = styled.span<{ $mode: ThemeMode; $alt?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  padding: 6px 14px;
  border-radius: 999px;
  color: ${props =>
    props.$alt
      ? props.$mode === 'dark'
        ? '#38bdf8'
        : '#2563eb'
      : props.$mode === 'dark'
      ? '#00f5a0'
      : '#059669'};
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(15, 23, 42, 0.85)' : 'rgba(241, 245, 249, 0.95)'};
  border: 1px solid
    ${props =>
      props.$alt
        ? props.$mode === 'dark'
          ? 'rgba(56, 189, 248, 0.25)'
          : 'rgba(37, 99, 235, 0.25)'
        : props.$mode === 'dark'
        ? 'rgba(0, 245, 160, 0.25)'
        : 'rgba(5, 150, 105, 0.25)'};
`;

const wrapNumber = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

interface ParallaxTrackProps {
  items: string[];
  baseVelocity: number;
  theme: ThemeMode;
  alt?: boolean;
}

const ParallaxTrack: React.FC<ParallaxTrackProps> = ({ items, baseVelocity, theme, alt }) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4.5], {
    clamp: false,
  });

  const x = useTransform(baseX, (v) => `${wrapNumber(-50, 0, v)}%`);
  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }
    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <Track>
      <Scroller style={{ x }}>
        {[...items, ...items].map((label, i) => (
          <Pill key={`${label}-${i}`} $mode={theme} $alt={alt}>
            <span style={{ opacity: 0.55 }}>//</span>
            {label}
          </Pill>
        ))}
      </Scroller>
    </Track>
  );
};

const VelocityMarquee: React.FC<VelocityMarqueeProps> = ({ theme }) => {
  return (
    <RibbonWrapper $mode={theme} aria-label="Technology Velocity Stream">
      <ParallaxTrack items={TECH_MARQUEE_ROW_1} baseVelocity={-2.2} theme={theme} />
      <ParallaxTrack items={TECH_MARQUEE_ROW_2} baseVelocity={2.2} theme={theme} alt />
    </RibbonWrapper>
  );
};

export default VelocityMarquee;
