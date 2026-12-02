'use client';

import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { SKILL_GROUPS, SkillGroup, ThemeMode } from '../data/portfolioData';

interface SkillsProps {
  theme: ThemeMode;
}

const ACCENT_MAP: Record<SkillGroup['accent'], { main: string; glow: string }> = {
  emerald: { main: '#00f5a0', glow: 'rgba(0, 245, 160, 0.24)' },
  cyan: { main: '#06b6d4', glow: 'rgba(6, 182, 212, 0.24)' },
  blue: { main: '#3b82f6', glow: 'rgba(59, 130, 246, 0.24)' },
  violet: { main: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.24)' },
  amber: { main: '#f59e0b', glow: 'rgba(245, 158, 11, 0.24)' },
};

const SkillsSection = styled.section`
  min-height: 100vh;
  padding: 120px 50px;
  position: relative;
  overflow: hidden;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 768px) {
    padding: 90px 20px;
  }
`;

const KineticWatermark = styled(motion.div)<{ $mode: ThemeMode }>`
  position: absolute;
  top: 22%;
  right: -15%;
  white-space: nowrap;
  font-family: var(--font-display);
  font-size: clamp(4.2rem, 10vw, 9rem);
  font-weight: 800;
  pointer-events: none;
  user-select: none;
  color: ${props =>
    props.$mode === 'dark' ? 'rgba(139, 92, 246, 0.045)' : 'rgba(124, 58, 237, 0.04)'};
  z-index: 0;
`;

const Container = styled.div`
  position: relative;
  z-index: 2;
  max-width: 1220px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 34px;
`;

const HeaderBlock = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
`;

const Eyebrow = styled.span<{ $mode: ThemeMode }>`
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: ${props => (props.$mode === 'dark' ? '#8b5cf6' : '#7c3aed')};
`;

const SectionTitle = styled.h2<{ $mode: ThemeMode }>`
  font-size: clamp(2rem, 3.8vw, 2.9rem);
  font-weight: 700;
  color: ${props => (props.$mode === 'dark' ? '#f8fafc' : '#0f172a')};
`;

const SectionSub = styled.p<{ $mode: ThemeMode }>`
  max-width: 700px;
  font-size: 1.02rem;
  color: ${props => (props.$mode === 'dark' ? '#94a3b8' : '#475569')};
`;

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const FilterPill = styled(motion.button)<{ $active: boolean; $mode: ThemeMode }>`
  padding: 8px 16px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.77rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${props =>
      props.$active
        ? props.$mode === 'dark'
          ? '#00f5a0'
          : '#059669'
        : props.$mode === 'dark'
        ? 'rgba(148, 163, 184, 0.2)'
        : 'rgba(15, 23, 42, 0.14)'};
  background: ${props =>
    props.$active
      ? props.$mode === 'dark'
        ? 'rgba(0, 245, 160, 0.14)'
        : 'rgba(5, 150, 105, 0.14)'
      : props.$mode === 'dark'
      ? 'rgba(11, 17, 29, 0.65)'
      : 'rgba(255, 255, 255, 0.8)'};
  color: ${props =>
    props.$active
      ? props.$mode === 'dark'
        ? '#00f5a0'
        : '#059669'
      : props.$mode === 'dark'
      ? '#cbd5e1'
      : '#334155'};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const SpotlightCardShell = styled(motion.div)<{ $mode: ThemeMode; $accent: string }>`
  position: relative;
  border-radius: 18px;
  padding: 26px;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(10, 16, 28, 0.8)' : 'rgba(255, 255, 255, 0.92)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.14)' : 'rgba(37, 99, 235, 0.14)')};
  backdrop-filter: blur(14px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 18px;
  transition: border-color 0.25s ease;

  &:hover {
    border-color: ${props => props.$accent};
  }
`;

const SpotlightLayer = styled.div<{ $x: number; $y: number; $visible: boolean; $glow: string }>`
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: ${props => (props.$visible ? 1 : 0)};
  transition: opacity 0.25s ease;
  background: radial-gradient(
    360px circle at ${props => props.$x}px ${props => props.$y}px,
    ${props => props.$glow},
    transparent 70%
  );
`;

const CardHeader = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
`;

const CatTitle = styled.h3<{ $mode: ThemeMode }>`
  font-size: 1.3rem;
  font-weight: 700;
  color: ${props => (props.$mode === 'dark' ? '#f8fafc' : '#0f172a')};
`;

const CatSub = styled.p<{ $mode: ThemeMode }>`
  font-size: 0.85rem;
  margin-top: 4px;
  color: ${props => (props.$mode === 'dark' ? '#94a3b8' : '#64748b')};
`;

const LayerCode = styled.span<{ $accent: string }>`
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid ${props => props.$accent};
  color: ${props => props.$accent};
  white-space: nowrap;
`;

const BarsStack = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const BarRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const BarMeta = styled.div<{ $mode: ThemeMode }>`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;

  span.name {
    font-size: 0.9rem;
    font-weight: 600;
    color: ${props => (props.$mode === 'dark' ? '#e2e8f0' : '#0f172a')};
  }
  span.note {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: ${props => (props.$mode === 'dark' ? '#94a3b8' : '#64748b')};
  }
`;

const Track = styled.div<{ $mode: ThemeMode }>`
  height: 6px;
  border-radius: 999px;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)'};
  overflow: hidden;
`;

const Fill = styled(motion.div)<{ $accent: string }>`
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, ${props => props.$accent}, #38bdf8);
`;

const ChipsWrap = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;
  padding-top: 8px;
  border-top: 1px solid rgba(148, 163, 184, 0.12);
`;

const TechChip = styled(motion.div)<{ $mode: ThemeMode; $accent: string }>`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 11px;
  border-radius: 8px;
  font-size: 0.8rem;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(15, 23, 42, 0.85)' : 'rgba(241, 245, 249, 0.95)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)')};
  color: ${props => (props.$mode === 'dark' ? '#e2e8f0' : '#1e293b')};

  span.code {
    font-family: var(--font-mono);
    font-size: 0.67rem;
    font-weight: 700;
    color: ${props => props.$accent};
  }
`;

const SpotlightSkillCard: React.FC<{
  group: SkillGroup;
  index: number;
  theme: ThemeMode;
}> = ({ group, index, theme }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, visible: false });
  const accent = ACCENT_MAP[group.accent];

  // Individual card scroll-scrubbed 3D depth entry
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 0.95', 'center 0.55'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 24 });
  const rotateX = useTransform(smooth, [0, 1], [14, 0]);
  const scale = useTransform(smooth, [0, 1], [0.92, 1]);
  const xOffset = useTransform(smooth, [0, 1], [index % 2 === 0 ? -36 : 36, 0]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  return (
    <SpotlightCardShell
      ref={cardRef}
      $mode={theme}
      $accent={accent.main}
      style={{
        rotateX,
        scale,
        x: xOffset,
        transformPerspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, visible: false }))}
    >
      <SpotlightLayer
        $x={coords.x}
        $y={coords.y}
        $visible={coords.visible}
        $glow={accent.glow}
      />

      <CardHeader>
        <div>
          <CatTitle $mode={theme}>{group.category}</CatTitle>
          <CatSub $mode={theme}>{group.subtitle}</CatSub>
        </div>
        <LayerCode $accent={accent.main}>0{index + 1} // LAYER</LayerCode>
      </CardHeader>

      <BarsStack>
        {group.coreMetrics.map((metric, mIdx) => (
          <BarRow key={metric.name}>
            <BarMeta $mode={theme}>
              <span className="name">{metric.name}</span>
              <span className="note">{metric.note}</span>
            </BarMeta>
            <Track $mode={theme}>
              <Fill
                $accent={accent.main}
                initial={{ width: 0 }}
                whileInView={{ width: `${metric.level}%` }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.08 + mIdx * 0.05, ease: 'easeOut' }}
              />
            </Track>
          </BarRow>
        ))}
      </BarsStack>

      <ChipsWrap>
        {group.stack.map((item) => (
          <TechChip
            key={item.name}
            $mode={theme}
            $accent={accent.main}
            whileHover={{ y: -2, scale: 1.05 }}
          >
            <span className="code">{item.code}</span>
            <span>{item.name}</span>
          </TechChip>
        ))}
      </ChipsWrap>
    </SpotlightCardShell>
  );
};

const Skills: React.FC<SkillsProps> = ({ theme }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeLayer, setActiveLayer] = useState<string>('all');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const watermarkX = useTransform(smooth, [0, 1], [180, -240]);
  const headerY = useTransform(smooth, [0, 0.4], [35, 0]);

  const visibleGroups =
    activeLayer === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeLayer);

  return (
    <SkillsSection id="skills" ref={sectionRef}>
      <KineticWatermark $mode={theme} style={{ x: watermarkX }}>
        SPRING BOOT · REACT · KAFKA · AWS · SOLIDITY
      </KineticWatermark>

      <Container>
        <HeaderBlock style={{ y: headerY }}>
          <Eyebrow $mode={theme}>03 // TECHNICAL SKILLS</Eyebrow>
          <SectionTitle $mode={theme}>Engineering Stack &amp; Capabilities</SectionTitle>
          <SectionSub $mode={theme}>
            Full-stack development across Java &amp; Spring Boot microservices, React / Next.js
            interfaces, Node.js, real-time data pipelines, AWS cloud, and Web3.
          </SectionSub>
        </HeaderBlock>

        <FilterBar>
          <FilterPill
            $active={activeLayer === 'all'}
            $mode={theme}
            onClick={() => setActiveLayer('all')}
            whileTap={{ scale: 0.96 }}
          >
            All ({SKILL_GROUPS.length})
          </FilterPill>
          {SKILL_GROUPS.map((g) => (
            <FilterPill
              key={g.id}
              $active={activeLayer === g.id}
              $mode={theme}
              onClick={() => setActiveLayer(g.id)}
              whileTap={{ scale: 0.96 }}
            >
              {g.category}
            </FilterPill>
          ))}
        </FilterBar>

        <Grid>
          {visibleGroups.map((group, idx) => (
            <SpotlightSkillCard key={group.id} group={group} index={idx} theme={theme} />
          ))}
        </Grid>
      </Container>
    </SkillsSection>
  );
};

export default Skills;
