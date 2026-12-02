'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled from 'styled-components';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { SafeAnimatePresence } from './MotionSafe';
import Image from 'next/image';
import {
  PROJECTS,
  ProjectItem,
  SECURE_IAM_SCENARIOS,
  ThemeMode,
} from '../data/portfolioData';

interface ProjectsProps {
  theme: ThemeMode;
}

const DECISION_COLORS = {
  ALLOW: { main: '#00f5a0', bg: 'rgba(0, 245, 160, 0.16)', border: 'rgba(0, 245, 160, 0.48)' },
  RESTRICTED: { main: '#f59e0b', bg: 'rgba(245, 158, 11, 0.16)', border: 'rgba(245, 158, 11, 0.48)' },
  'EXPLICIT DENY': {
    main: '#ef4444',
    bg: 'rgba(239, 68, 68, 0.18)',
    border: 'rgba(239, 68, 68, 0.52)',
  },
};

const ProjectsSection = styled.section`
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
  top: 16%;
  left: -15%;
  white-space: nowrap;
  font-family: var(--font-display);
  font-size: clamp(4.2rem, 10vw, 9rem);
  font-weight: 800;
  pointer-events: none;
  user-select: none;
  color: ${props =>
    props.$mode === 'dark' ? 'rgba(59, 130, 246, 0.04)' : 'rgba(37, 99, 235, 0.035)'};
  z-index: 0;
`;

const Container = styled.div`
  position: relative;
  z-index: 2;
  max-width: 1220px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 36px;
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
  color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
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

const FilterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const FilterBtn = styled(motion.button)<{ $active: boolean; $mode: ThemeMode }>`
  padding: 8px 18px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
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
      : 'rgba(255, 255, 255, 0.85)'};
  color: ${props =>
    props.$active
      ? props.$mode === 'dark'
        ? '#00f5a0'
        : '#059669'
      : props.$mode === 'dark'
      ? '#cbd5e1'
      : '#334155'};
`;

const DeckGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 1080px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`;

const TiltCard = styled(motion.article)<{ $mode: ThemeMode; $accentHover?: string }>`
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(11, 17, 29, 0.82)' : 'rgba(255, 255, 255, 0.92)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.16)' : 'rgba(37, 99, 235, 0.14)')};
  backdrop-filter: blur(14px);
  display: flex;
  flex-direction: column;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    border-color: ${props =>
      props.$accentHover || (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
    box-shadow: 0 22px 50px rgba(0, 0, 0, 0.35), 0 0 30px rgba(0, 245, 160, 0.08);
  }
`;

const CardMedia = styled.div`
  position: relative;
  width: 100%;
  height: 205px;
  overflow: hidden;
  background: #060a12;
`;

const ScannerBeam = styled(motion.div)<{ $color: string }>`
  position: absolute;
  left: 0;
  right: 0;
  height: 2.5px;
  background: linear-gradient(90deg, transparent, ${props => props.$color}, #3b82f6, transparent);
  box-shadow: 0 0 14px ${props => props.$color};
  z-index: 4;
  pointer-events: none;
`;

const IamXRayOverlay = styled(motion.div)`
  position: absolute;
  inset: 0;
  z-index: 3;
  background: linear-gradient(
    to top,
    rgba(3, 5, 8, 0.96) 0%,
    rgba(3, 5, 8, 0.82) 58%,
    rgba(3, 5, 8, 0.42) 100%
  );
  backdrop-filter: blur(3px);
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const IamDecisionPill = styled.span<{ $bg: string; $border: string; $color: string }>`
  align-self: flex-start;
  font-family: var(--font-mono);
  font-size: 0.67rem;
  font-weight: 700;
  padding: 4px 9px;
  border-radius: 999px;
  background: ${props => props.$bg};
  border: 1px solid ${props => props.$border};
  color: ${props => props.$color};
`;

const IamSnippetBox = styled.div`
  padding: 9px 11px;
  border-radius: 10px;
  background: rgba(8, 13, 24, 0.92);
  border: 1px solid rgba(56, 189, 248, 0.25);
  font-family: var(--font-mono);
  font-size: 0.67rem;
  line-height: 1.48;
  color: #e2e8f0;
`;

const MediaOverlay = styled(motion.div)`
  position: absolute;
  inset: 0;
  z-index: 3;
  background: linear-gradient(
    to top,
    rgba(3, 5, 8, 0.94) 0%,
    rgba(3, 5, 8, 0.65) 55%,
    rgba(3, 5, 8, 0.2) 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 16px;
  gap: 10px;
  opacity: 0;
  transition: opacity 0.28s ease;

  ${TiltCard}:hover & {
    opacity: 1;
  }
`;

const OverlayActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const ActionPill = styled.a<{ $primary?: boolean }>`
  padding: 7px 14px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: ${props =>
    props.$primary ? 'linear-gradient(135deg, #00f5a0, #06b6d4)' : 'rgba(255, 255, 255, 0.12)'};
  color: ${props => (props.$primary ? '#030508' : '#f8fafc')};
  border: 1px solid ${props => (props.$primary ? 'transparent' : 'rgba(255, 255, 255, 0.3)')};
`;

const InspectPill = styled.button`
  padding: 7px 12px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  background: rgba(59, 130, 246, 0.24);
  color: #93c5fd;
  border: 1px solid rgba(59, 130, 246, 0.45);
`;

const CardBadge = styled.span`
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 2;
  padding: 4px 10px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.67rem;
  font-weight: 700;
  background: rgba(3, 5, 8, 0.82);
  color: #00f5a0;
  border: 1px solid rgba(0, 245, 160, 0.35);
  backdrop-filter: blur(8px);
`;

const CardBody = styled.div`
  padding: 20px 22px 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
`;

const CardTitle = styled.h3<{ $mode: ThemeMode }>`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${props => (props.$mode === 'dark' ? '#f8fafc' : '#0f172a')};
`;

const CardDesc = styled.p<{ $mode: ThemeMode }>`
  font-size: 0.91rem;
  line-height: 1.65;
  color: ${props => (props.$mode === 'dark' ? '#94a3b8' : '#475569')};
  flex: 1;
`;

const IamMiniSim = styled.div<{ $mode: ThemeMode }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 10px;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(15, 23, 42, 0.78)' : 'rgba(241, 245, 249, 0.95)'};
  border: 1px solid rgba(56, 189, 248, 0.18);
  font-family: var(--font-mono);
  font-size: 0.67rem;
`;

const IamModeBtn = styled.button<{ $active: boolean; $color: string; $mode: ThemeMode }>`
  padding: 3px 8px;
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid ${props => (props.$active ? props.$color : 'rgba(148,163,184,0.25)')};
  background: ${props => (props.$active ? `${props.$color}22` : 'transparent')};
  color: ${props =>
    props.$active ? props.$color : props.$mode === 'dark' ? '#94a3b8' : '#475569'};
`;

const CardTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;
`;

const Tag = styled.span<{ $mode: ThemeMode }>`
  font-family: var(--font-mono);
  font-size: 0.7rem;
  padding: 3px 9px;
  border-radius: 999px;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.1)' : 'rgba(37, 99, 235, 0.09)'};
  color: ${props => (props.$mode === 'dark' ? '#38bdf8' : '#2563eb')};
`;

const FooterRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
  padding-top: 10px;
  border-top: 1px solid rgba(148, 163, 184, 0.12);
`;

const FooterLinks = styled.div`
  display: flex;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 0.75rem;

  a {
    color: #00f5a0;
    text-decoration: none;
    font-weight: 600;
    &:hover {
      text-decoration: underline;
    }
  }
`;

const ModalBackdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 900;
  background: rgba(2, 6, 14, 0.82);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  overflow-y: auto;
`;

const ModalCard = styled(motion.div)<{ $mode: ThemeMode }>`
  max-width: 680px;
  width: 100%;
  max-height: min(88vh, 720px);
  display: flex;
  flex-direction: column;
  border-radius: 22px;
  overflow: hidden;
  background: ${props => (props.$mode === 'dark' ? '#080d18' : '#ffffff')};
  border: 1px solid rgba(0, 245, 160, 0.3);
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.65);
`;

const ModalTopHeader = styled.div<{ $mode: ThemeMode }>`
  flex-shrink: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  border-bottom: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)')};
`;

const ModalScrollBody = styled.div`
  overflow-y: auto;
  flex: 1;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
`;

const ModalImgWrap = styled.div`
  position: relative;
  flex-shrink: 0;
  width: 100%;
  height: 220px;
  background: #030508;

  @media (max-width: 640px) {
    height: 170px;
  }
`;

const ModalContent = styled.div`
  padding: 22px 24px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const ProjectTiltCard: React.FC<{
  project: ProjectItem;
  theme: ThemeMode;
  onInspect: (p: ProjectItem) => void;
}> = ({ project, theme, onInspect }) => {
  const [hovered, setHovered] = useState(false);
  const [iamScenarioIdx, setIamScenarioIdx] = useState(0);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), {
    stiffness: 260,
    damping: 22,
  });

  const scenario = SECURE_IAM_SCENARIOS[iamScenarioIdx];
  const decisionStyle = DECISION_COLORS[scenario.decision];

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  return (
    <TiltCard
      $mode={theme}
      $accentHover={project.isSecureIam ? decisionStyle.main : undefined}
      layout
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4 }}
    >
      <CardMedia>
        {project.badge && <CardBadge>{project.badge}</CardBadge>}
        <Image
          src={project.image}
          alt={project.title}
          fill
          style={{
            objectFit: project.title === 'Crowd Detector' ? 'contain' : 'cover',
            padding: project.title === 'Crowd Detector' ? '12px' : '0',
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
            transition: 'transform 0.4s ease',
          }}
        />

        {project.isSecureIam ? (
          <SafeAnimatePresence>
            {hovered && (
              <>
                <ScannerBeam
                  $color={decisionStyle.main}
                  initial={{ top: '0%' }}
                  animate={{ top: ['0%', '96%', '0%'] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
                />
                <IamXRayOverlay
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <IamDecisionPill
                      $bg={decisionStyle.bg}
                      $border={decisionStyle.border}
                      $color={decisionStyle.main}
                    >
                      ● IAM EVAL: {scenario.decision} ({scenario.latency})
                    </IamDecisionPill>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: '#94a3b8' }}>
                      AWS-IAM Style
                    </span>
                  </div>

                  <IamSnippetBox>
                    {scenario.policySnippet.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                    <div style={{ color: decisionStyle.main, marginTop: 3 }}>
                      Boundary: {scenario.boundary}
                    </div>
                  </IamSnippetBox>

                  <OverlayActionRow>
                    <ActionPill
                      $primary
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ↗ Live
                    </ActionPill>
                    <ActionPill href={project.codeLink} target="_blank" rel="noopener noreferrer">
                      &lt;/&gt; Code
                    </ActionPill>
                    <InspectPill onClick={() => onInspect(project)}>Inspect IAM</InspectPill>
                  </OverlayActionRow>
                </IamXRayOverlay>
              </>
            )}
          </SafeAnimatePresence>
        ) : (
          <MediaOverlay>
            <OverlayActionRow>
              {project.demoLink && (
                <ActionPill
                  $primary
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>↗ Live</span>
                  {project.requiresWallet && <span>(Web3)</span>}
                </ActionPill>
              )}
              {project.codeLink && (
                <ActionPill href={project.codeLink} target="_blank" rel="noopener noreferrer">
                  &lt;/&gt; Code
                </ActionPill>
              )}
              <InspectPill onClick={() => onInspect(project)}>Inspect Spec</InspectPill>
            </OverlayActionRow>
          </MediaOverlay>
        )}
      </CardMedia>

      <CardBody>
        <CardTitle $mode={theme}>{project.title}</CardTitle>
        <CardDesc $mode={theme}>{project.description}</CardDesc>

        {project.isSecureIam && (
          <IamMiniSim $mode={theme}>
            <span style={{ color: '#94a3b8' }}>Policy Eval:</span>
            <div style={{ display: 'flex', gap: 5 }}>
              {SECURE_IAM_SCENARIOS.map((sc, idx) => (
                <IamModeBtn
                  key={sc.id}
                  $active={iamScenarioIdx === idx}
                  $color={DECISION_COLORS[sc.decision].main}
                  $mode={theme}
                  onMouseEnter={() => {
                    setIamScenarioIdx(idx);
                    setHovered(true);
                  }}
                  onClick={() => {
                    setIamScenarioIdx(idx);
                    setHovered(true);
                  }}
                >
                  {sc.label}
                </IamModeBtn>
              ))}
            </div>
          </IamMiniSim>
        )}

        <CardTags>
          {project.tags.map((tag) => (
            <Tag key={tag} $mode={theme}>
              {tag}
            </Tag>
          ))}
        </CardTags>

        <FooterRow>
          <FooterLinks>
            {project.demoLink ? (
              <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
                Live Demo ↗
              </a>
            ) : (
              <span style={{ color: '#64748b' }}>Local / Smart Contract</span>
            )}
            {project.codeLink && (
              <a
                href={project.codeLink}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#38bdf8' }}
              >
                GitHub &lt;/&gt;
              </a>
            )}
          </FooterLinks>
          <InspectPill onClick={() => onInspect(project)}>Details</InspectPill>
        </FooterRow>
      </CardBody>
    </TiltCard>
  );
};

const Projects: React.FC<ProjectsProps> = ({ theme }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const watermarkX = useTransform(sectionProgress, [0, 1], [-180, 220]);

  const filters = ['All', 'Web App', 'Web3 & AI', 'Mobile App'];
  const gridProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <ProjectsSection id="projects" ref={sectionRef}>
      <KineticWatermark $mode={theme} style={{ x: watermarkX }}>
        PROJECTS · FULL STACK · SECURITY · WEB3
      </KineticWatermark>

      <Container>
        <HeaderBlock>
          <Eyebrow $mode={theme}>05 // PROJECTS</Eyebrow>
          <SectionTitle $mode={theme}>My Projects</SectionTitle>
          <SectionSub $mode={theme}>
            Here are some of my recent projects across enterprise IAM, full-stack web apps, mobile
            telemetry, and Web3 systems. Hover over SecureIAM to test live AWS-IAM policy X-Ray
            evaluation.
          </SectionSub>
        </HeaderBlock>

        <FilterRow>
          {filters.map((f) => (
            <FilterBtn
              key={f}
              $active={activeFilter === f}
              $mode={theme}
              onClick={() => setActiveFilter(f)}
              whileTap={{ scale: 0.96 }}
            >
              {f}
            </FilterBtn>
          ))}
        </FilterRow>

        <DeckGrid layout>
          {gridProjects.map((project) => (
            <ProjectTiltCard
              key={project.id}
              project={project}
              theme={theme}
              onInspect={setSelectedProject}
            />
          ))}
        </DeckGrid>
      </Container>

      {mounted &&
        createPortal(
          <SafeAnimatePresence>
            {selectedProject && (
              <ModalBackdrop
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
              >
                <ModalCard
                  $mode={theme}
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 20 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <ModalTopHeader $mode={theme}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: theme === 'dark' ? '#00f5a0' : '#059669',
                        fontWeight: 700,
                      }}
                    >
                      {selectedProject.category.toUpperCase()} // {selectedProject.badge}
                    </span>
                    <button
                      onClick={() => setSelectedProject(null)}
                      style={{
                        background: 'transparent',
                        border: '1px solid rgba(148,163,184,0.35)',
                        color: theme === 'dark' ? '#e2e8f0' : '#0f172a',
                        borderRadius: 8,
                        padding: '4px 10px',
                        cursor: 'pointer',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                      }}
                    >
                      ✕ ESC
                    </button>
                  </ModalTopHeader>

                  <ModalScrollBody>
                    <ModalImgWrap>
                      <Image
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        fill
                        style={{
                          objectFit:
                            selectedProject.title === 'Crowd Detector' ? 'contain' : 'cover',
                          padding: selectedProject.title === 'Crowd Detector' ? '10px' : '0',
                        }}
                      />
                    </ModalImgWrap>

                    <ModalContent>
                      <h3
                        style={{
                          fontSize: '1.55rem',
                          color: theme === 'dark' ? '#f8fafc' : '#0f172a',
                        }}
                      >
                        {selectedProject.title}
                      </h3>
                      <p
                        style={{
                          color: theme === 'dark' ? '#94a3b8' : '#475569',
                          lineHeight: 1.7,
                        }}
                      >
                        {selectedProject.description}
                      </p>
                      {selectedProject.architectureNote && (
                        <div
                          style={{
                            padding: '12px 14px',
                            borderRadius: 12,
                            background:
                              theme === 'dark'
                                ? 'rgba(0, 245, 160, 0.08)'
                                : 'rgba(5, 150, 105, 0.08)',
                            border: '1px solid rgba(0, 245, 160, 0.25)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.8rem',
                            color: theme === 'dark' ? '#cbd5e1' : '#1e293b',
                          }}
                        >
                          <strong>ARCHITECTURE:</strong> {selectedProject.architectureNote}
                        </div>
                      )}
                      <CardTags>
                        {selectedProject.tags.map((t) => (
                          <Tag key={t} $mode={theme}>
                            {t}
                          </Tag>
                        ))}
                      </CardTags>
                      <FooterLinks style={{ marginTop: 10 }}>
                        {selectedProject.demoLink && (
                          <a
                            href={selectedProject.demoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Open Live App ↗
                          </a>
                        )}
                        {selectedProject.codeLink && (
                          <a
                            href={selectedProject.codeLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: '#38bdf8' }}
                          >
                            View Repository &lt;/&gt;
                          </a>
                        )}
                      </FooterLinks>
                    </ModalContent>
                  </ModalScrollBody>
                </ModalCard>
              </ModalBackdrop>
            )}
          </SafeAnimatePresence>,
          document.body
        )}
    </ProjectsSection>
  );
};

export default Projects;
