'use client';

import React, { useRef } from 'react';
import styled from 'styled-components';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { EXPERIENCES, ExperienceItem, ThemeMode } from '../data/portfolioData';

interface ExperienceProps {
  theme: ThemeMode;
}

const ExperienceSection = styled.section`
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
  top: 38%;
  left: -10%;
  white-space: nowrap;
  font-family: var(--font-display);
  font-size: clamp(4.2rem, 10vw, 9rem);
  font-weight: 800;
  pointer-events: none;
  user-select: none;
  color: ${props =>
    props.$mode === 'dark' ? 'rgba(0, 245, 160, 0.035)' : 'rgba(5, 150, 105, 0.035)'};
  z-index: 0;
`;

const Container = styled.div`
  position: relative;
  z-index: 2;
  max-width: 1080px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 44px;
`;

const HeaderBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Eyebrow = styled.span<{ $mode: ThemeMode }>`
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: ${props => (props.$mode === 'dark' ? '#38bdf8' : '#2563eb')};
`;

const SectionTitle = styled.h2<{ $mode: ThemeMode }>`
  font-size: clamp(2rem, 3.8vw, 2.9rem);
  font-weight: 700;
  color: ${props => (props.$mode === 'dark' ? '#f8fafc' : '#0f172a')};
`;

const SectionSub = styled.p<{ $mode: ThemeMode }>`
  max-width: 660px;
  font-size: 1.02rem;
  color: ${props => (props.$mode === 'dark' ? '#94a3b8' : '#475569')};
`;

const TimelineWrapper = styled.div`
  position: relative;
  padding-left: 38px;
  display: flex;
  flex-direction: column;
  gap: 28px;

  @media (max-width: 640px) {
    padding-left: 24px;
  }
`;

const TrackBg = styled.div<{ $mode: ThemeMode }>`
  position: absolute;
  left: 11px;
  top: 10px;
  bottom: 10px;
  width: 2px;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(148, 163, 184, 0.16)' : 'rgba(15, 23, 42, 0.12)'};

  @media (max-width: 640px) {
    left: 6px;
  }
`;

const LaserBeam = styled(motion.div)<{ $mode: ThemeMode }>`
  position: absolute;
  left: 11px;
  top: 10px;
  bottom: 10px;
  width: 2px;
  transform-origin: top;
  background: ${props =>
    props.$mode === 'dark'
      ? 'linear-gradient(180deg, #00f5a0, #06b6d4, #3b82f6)'
      : 'linear-gradient(180deg, #059669, #0891b2, #2563eb)'};
  box-shadow: 0 0 14px rgba(0, 245, 160, 0.65);

  @media (max-width: 640px) {
    left: 6px;
  }
`;

const NodeDot = styled.div<{ $featured?: boolean; $mode: ThemeMode }>`
  position: absolute;
  left: -34px;
  top: 26px;
  width: ${props => (props.$featured ? '16px' : '12px')};
  height: ${props => (props.$featured ? '16px' : '12px')};
  border-radius: 50%;
  background: ${props =>
    props.$featured
      ? '#00f5a0'
      : props.$mode === 'dark'
      ? '#38bdf8'
      : '#2563eb'};
  border: 3px solid ${props => (props.$mode === 'dark' ? '#030508' : '#f4f7fb')};
  box-shadow: 0 0 0 4px
    ${props =>
      props.$featured ? 'rgba(0, 245, 160, 0.25)' : 'rgba(56, 189, 248, 0.2)'};

  @media (max-width: 640px) {
    left: -24px;
  }
`;

const ExpCard = styled(motion.div)<{ $featured?: boolean; $mode: ThemeMode }>`
  position: relative;
  border-radius: 18px;
  padding: ${props => (props.$featured ? '28px 30px' : '24px 26px')};
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(11, 17, 29, 0.78)' : 'rgba(255, 255, 255, 0.9)'};
  border: 1px solid
    ${props =>
      props.$featured
        ? props.$mode === 'dark'
          ? 'rgba(0, 245, 160, 0.3)'
          : 'rgba(5, 150, 105, 0.3)'
        : props.$mode === 'dark'
        ? 'rgba(56, 189, 248, 0.16)'
        : 'rgba(37, 99, 235, 0.14)'};
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(14px);
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: border-color 0.25s ease;

  &:hover {
    border-color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
  }
`;

const CardTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 10px;
`;

const RoleHeading = styled.h3<{ $mode: ThemeMode }>`
  font-size: 1.28rem;
  font-weight: 700;
  color: ${props => (props.$mode === 'dark' ? '#f8fafc' : '#0f172a')};
`;

const CompanyText = styled.p<{ $mode: ThemeMode }>`
  font-weight: 600;
  font-size: 1rem;
  margin-top: 2px;
  color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
`;

const BadgesRight = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const MetaBadge = styled.span<{ $primary?: boolean; $mode: ThemeMode }>`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background: ${props =>
    props.$primary
      ? props.$mode === 'dark'
        ? 'rgba(0, 245, 160, 0.12)'
        : 'rgba(5, 150, 105, 0.12)'
      : props.$mode === 'dark'
      ? 'rgba(255, 255, 255, 0.06)'
      : 'rgba(15, 23, 42, 0.06)'};
  color: ${props =>
    props.$primary
      ? props.$mode === 'dark'
        ? '#00f5a0'
        : '#059669'
      : props.$mode === 'dark'
      ? '#cbd5e1'
      : '#334155'};
`;

const Description = styled.p<{ $mode: ThemeMode }>`
  font-size: 0.96rem;
  line-height: 1.72;
  color: ${props => (props.$mode === 'dark' ? '#94a3b8' : '#475569')};
`;

const BulletList = styled.ul<{ $mode: ThemeMode }>`
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  li {
    font-size: 0.95rem;
    line-height: 1.68;
    color: ${props => (props.$mode === 'dark' ? '#cbd5e1' : '#334155')};

    &::marker {
      color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
    }
  }
`;

const TagsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 2px;
`;

const TechTag = styled.span<{ $mode: ThemeMode }>`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 4px 10px;
  border-radius: 999px;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.1)' : 'rgba(37, 99, 235, 0.09)'};
  color: ${props => (props.$mode === 'dark' ? '#38bdf8' : '#2563eb')};
`;

const ScrollTimelineCard: React.FC<{
  exp: ExperienceItem;
  index: number;
  theme: ThemeMode;
}> = ({ exp, index, theme }) => {
  const entryRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: entryRef,
    offset: ['start 0.94', 'center 0.58'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 24 });
  const x = useTransform(smooth, [0, 1], [index % 2 === 0 ? 48 : -48, 0]);
  const rotateX = useTransform(smooth, [0, 1], [12, 0]);
  const scale = useTransform(smooth, [0, 1], [0.94, 1]);
  const opacity = useTransform(smooth, [0, 0.45, 1], [0.25, 0.9, 1]);

  return (
    <div ref={entryRef} style={{ position: 'relative' }}>
      <NodeDot $featured={exp.featured} $mode={theme} />
      <ExpCard
        $featured={exp.featured}
        $mode={theme}
        style={{
          x,
          rotateX,
          scale,
          opacity,
          transformPerspective: 950,
        }}
        whileHover={{ y: -3 }}
      >
        <CardTop>
          <div>
            <RoleHeading $mode={theme}>{exp.role}</RoleHeading>
            <CompanyText $mode={theme}>{exp.company}</CompanyText>
          </div>
          <BadgesRight>
            {exp.duration && (
              <MetaBadge $primary={exp.featured} $mode={theme}>
                {exp.duration}
              </MetaBadge>
            )}
            <MetaBadge $mode={theme}>{exp.location}</MetaBadge>
          </BadgesRight>
        </CardTop>

        {exp.bullets && (
          <BulletList $mode={theme}>
            {exp.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </BulletList>
        )}

        {exp.description && <Description $mode={theme}>{exp.description}</Description>}

        <TagsRow>
          {exp.tags.map((tag) => (
            <TechTag key={tag} $mode={theme}>
              {tag}
            </TechTag>
          ))}
        </TagsRow>
      </ExpCard>
    </div>
  );
};

const Experience: React.FC<ExperienceProps> = ({ theme }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const watermarkX = useTransform(sectionProgress, [0, 1], [-180, 180]);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.78', 'end 0.75'],
  });
  const beamScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <ExperienceSection id="experience" ref={sectionRef}>
      <KineticWatermark $mode={theme} style={{ x: watermarkX }}>
        EXPERIENCE · FULL STACK · BACKEND · CLOUD
      </KineticWatermark>

      <Container>
        <HeaderBlock>
          <Eyebrow $mode={theme}>04 // EXPERIENCE</Eyebrow>
          <SectionTitle $mode={theme}>Work &amp; Internship Timeline</SectionTitle>
          <SectionSub $mode={theme}>
            Full-stack software development, scalable backend data pipelines, cloud automation, and
            enterprise frontend engineering.
          </SectionSub>
        </HeaderBlock>

        <TimelineWrapper ref={timelineRef}>
          <TrackBg $mode={theme} />
          <LaserBeam $mode={theme} style={{ scaleY: beamScale }} />

          {EXPERIENCES.map((exp, index) => (
            <ScrollTimelineCard key={exp.id} exp={exp} index={index} theme={theme} />
          ))}
        </TimelineWrapper>
      </Container>
    </ExperienceSection>
  );
};

export default Experience;
