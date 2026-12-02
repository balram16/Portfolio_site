'use client';

import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ThemeMode } from '../data/portfolioData';

interface HomeProps {
  theme: ThemeMode;
}

const ScrollTrack = styled.section`
  position: relative;
  min-height: 165vh;
  z-index: 2;

  @media (max-width: 900px) {
    min-height: 125vh;
  }
`;

const StickyStage = styled.div`
  position: sticky;
  top: 0;
  height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 88px 50px 44px;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 82px 20px 32px;
  }
`;

const OrbitalRing = styled(motion.div)<{ $mode: ThemeMode }>`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 680px;
  height: 680px;
  margin-left: -340px;
  margin-top: -340px;
  border-radius: 50%;
  border: 1px dashed
    ${props => (props.$mode === 'dark' ? 'rgba(0, 245, 160, 0.16)' : 'rgba(5, 150, 105, 0.16)')};
  pointer-events: none;
  z-index: 0;

  @media (max-width: 768px) {
    width: 380px;
    height: 380px;
    margin-left: -190px;
    margin-top: -190px;
  }
`;

const ScrollWipeLine = styled(motion.div)<{ $mode: ThemeMode }>`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: ${props =>
    props.$mode === 'dark'
      ? 'linear-gradient(90deg, transparent, #00f5a0, #3b82f6, transparent)'
      : 'linear-gradient(90deg, transparent, #059669, #2563eb, transparent)'};
  box-shadow: 0 0 18px rgba(0, 245, 160, 0.65);
  pointer-events: none;
`;

const HeroInner = styled.div`
  position: relative;
  z-index: 2;
  max-width: 1240px;
  width: 100%;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  gap: 48px;
  align-items: center;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const LeftColumn = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const TelemetryBadge = styled(motion.div)<{ $mode: ThemeMode }>`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  align-self: flex-start;
  padding: 7px 14px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(0, 245, 160, 0.08)' : 'rgba(5, 150, 105, 0.09)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(0, 245, 160, 0.28)' : 'rgba(5, 150, 105, 0.28)')};

  span.dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: currentColor;
    box-shadow: 0 0 10px currentColor;
  }
`;

const HeroName = styled(motion.h1)<{ $mode: ThemeMode }>`
  font-size: clamp(2.6rem, 5.4vw, 4.6rem);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.03em;
  color: ${props => (props.$mode === 'dark' ? '#f8fafc' : '#0f172a')};

  span.gradient {
    display: block;
    background: ${props =>
      props.$mode === 'dark'
        ? 'linear-gradient(120deg, #00f5a0 0%, #06b6d4 45%, #3b82f6 80%, #8b5cf6 100%)'
        : 'linear-gradient(120deg, #059669 0%, #0891b2 45%, #2563eb 85%)'};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const RoleLine = styled(motion.div)<{ $mode: ThemeMode }>`
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: clamp(0.98rem, 1.5vw, 1.18rem);
  font-weight: 600;
  color: ${props => (props.$mode === 'dark' ? '#38bdf8' : '#2563eb')};
`;

const HeroSummary = styled(motion.p)<{ $mode: ThemeMode }>`
  font-size: 1.06rem;
  line-height: 1.75;
  max-width: 580px;
  color: ${props => (props.$mode === 'dark' ? '#94a3b8' : '#475569')};

  strong {
    color: ${props => (props.$mode === 'dark' ? '#f1f5f9' : '#0f172a')};
    font-weight: 600;
  }
`;

const ActionRow = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 4px;
`;

const PrimaryCTA = styled(motion.a)<{ $mode: ThemeMode }>`
  padding: 13px 26px;
  border-radius: 12px;
  font-family: var(--font-mono);
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  background: ${props =>
    props.$mode === 'dark'
      ? 'linear-gradient(135deg, #00f5a0, #06b6d4)'
      : 'linear-gradient(135deg, #059669, #2563eb)'};
  color: ${props => (props.$mode === 'dark' ? '#030508' : '#ffffff')};
  box-shadow: 0 10px 30px rgba(0, 245, 160, 0.25);
`;

const SecondaryCTA = styled(motion.a)<{ $mode: ThemeMode }>`
  padding: 13px 22px;
  border-radius: 12px;
  font-family: var(--font-mono);
  font-size: 0.86rem;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${props => (props.$mode === 'dark' ? '#e2e8f0' : '#0f172a')};
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(15, 23, 42, 0.72)' : 'rgba(255, 255, 255, 0.88)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.25)' : 'rgba(37, 99, 235, 0.25)')};
  backdrop-filter: blur(10px);
`;

const ConsoleShell = styled(motion.div)<{ $mode: ThemeMode }>`
  border-radius: 18px;
  overflow: hidden;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(8, 13, 24, 0.88)' : 'rgba(15, 23, 42, 0.96)'};
  border: 1px solid rgba(56, 189, 248, 0.24);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.5), 0 0 40px rgba(6, 182, 212, 0.12);
  backdrop-filter: blur(18px);
  color: #e2e8f0;
`;

const ConsoleTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`;

const Dots = styled.div`
  display: flex;
  gap: 7px;
  span {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
`;

const TabRow = styled.div`
  display: flex;
  gap: 6px;
  padding: 10px 14px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  overflow-x: auto;
`;

const ConsoleTab = styled.button<{ $active: boolean }>`
  background: ${props => (props.$active ? 'rgba(0, 245, 160, 0.12)' : 'transparent')};
  color: ${props => (props.$active ? '#00f5a0' : '#94a3b8')};
  border: none;
  border-bottom: 2px solid ${props => (props.$active ? '#00f5a0' : 'transparent')};
  padding: 8px 12px;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  border-radius: 8px 8px 0 0;
`;

const ConsoleBody = styled.div`
  padding: 20px;
  font-family: var(--font-mono);
  font-size: 0.79rem;
  line-height: 1.72;
  min-height: 270px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const ScrollIndicator = styled(motion.a)<{ $mode: ThemeMode }>`
  position: absolute;
  bottom: 22px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  text-decoration: none;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
`;

const Home: React.FC<HomeProps> = ({ theme }) => {
  const trackRef = useRef<HTMLElement | null>(null);
  const [activeTab, setActiveTab] = useState<'profile' | 'spring'>('profile');

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  const leftX = useTransform(smooth, [0.05, 0.85], [0, -140]);
  const leftY = useTransform(smooth, [0.05, 0.85], [0, -50]);
  const leftOpacity = useTransform(smooth, [0.05, 0.65, 0.92], [1, 0.75, 0]);
  const leftScale = useTransform(smooth, [0.05, 0.85], [1, 0.88]);

  const consoleX = useTransform(smooth, [0.05, 0.85], [0, 140]);
  const consoleRotateY = useTransform(smooth, [0.05, 0.5, 0.85], [0, -10, -22]);
  const consoleScale = useTransform(smooth, [0.05, 0.4, 0.85], [1, 1.06, 0.86]);
  const consoleOpacity = useTransform(smooth, [0.05, 0.68, 0.94], [1, 0.85, 0]);

  const ringRotate = useTransform(smooth, [0, 1], [0, 160]);
  const ringScale = useTransform(smooth, [0, 0.6, 1], [0.85, 1.35, 1.75]);
  const ringOpacity = useTransform(smooth, [0, 0.4, 0.9], [0.45, 0.8, 0]);
  const wipeScaleX = useTransform(smooth, [0.25, 0.85], [0, 1]);

  return (
    <ScrollTrack id="home" ref={trackRef}>
      <StickyStage>
        <OrbitalRing
          $mode={theme}
          style={{ rotate: ringRotate, scale: ringScale, opacity: ringOpacity }}
        />

        <HeroInner>
          <LeftColumn
            style={{
              x: leftX,
              y: leftY,
              opacity: leftOpacity,
              scale: leftScale,
            }}
          >
            <TelemetryBadge
              $mode={theme}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="dot" />
              <span>FULL STACK · SPRING BOOT · CLOUD · WEB3</span>
            </TelemetryBadge>

            <HeroName
              $mode={theme}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              Balram
              <span className="gradient">Panigrahi.</span>
            </HeroName>

            <RoleLine
              $mode={theme}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
            >
              <span style={{ opacity: 0.6 }}>&gt;_</span>
              <span>Software Engineer</span>
            </RoleLine>

            <HeroSummary
              $mode={theme}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
            >
              I build exceptional digital experiences with a focus on{' '}
              <strong>high performance</strong>, <strong>clean architecture</strong>, and{' '}
              <strong>scalable systems</strong> — from React &amp; Spring Boot to cloud automation
              and Web3.
            </HeroSummary>

            <ActionRow
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
            >
              <PrimaryCTA
                $mode={theme}
                href="/Balram Resume2.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <span>Resume</span>
                <span>↓</span>
              </PrimaryCTA>

              <SecondaryCTA
                $mode={theme}
                href="#projects"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <span>Explore Projects</span>
                <span>↗</span>
              </SecondaryCTA>

              <SecondaryCTA
                $mode={theme}
                href="#contact"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <span>Contact Me</span>
              </SecondaryCTA>
            </ActionRow>
          </LeftColumn>

          <ConsoleShell
            $mode={theme}
            style={{
              x: consoleX,
              rotateY: consoleRotateY,
              scale: consoleScale,
              opacity: consoleOpacity,
              transformPerspective: 1100,
            }}
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            <ConsoleTop>
              <Dots>
                <span style={{ background: '#ef4444' }} />
                <span style={{ background: '#f59e0b' }} />
                <span style={{ background: '#00f5a0' }} />
              </Dots>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#94a3b8' }}>
                balram.dev // workspace
              </span>
            </ConsoleTop>

            <TabRow>
              <ConsoleTab $active={activeTab === 'profile'} onClick={() => setActiveTab('profile')}>
                engineer.ts
              </ConsoleTab>
              <ConsoleTab $active={activeTab === 'spring'} onClick={() => setActiveTab('spring')}>
                AuthController.java
              </ConsoleTab>
            </TabRow>

            <ConsoleBody>
              {activeTab === 'profile' && (
                <>
                  <pre style={{ color: '#cbd5e1', whiteSpace: 'pre-wrap', margin: 0 }}>
{`export const engineer = {
  name: `}<span style={{ color: '#00f5a0' }}>&quot;Balram Panigrahi&quot;</span>{`,
  role: `}<span style={{ color: '#38bdf8' }}>&quot;Software Engineer&quot;</span>{`,
  stack: [
    "React 19", "Next.js", "Redux Toolkit",
    "Spring Boot", "Java 17 & Maven", "AWS"
  ],
  focus: "Scalable Web, Backend & Cloud"
};`}
                  </pre>
                  <div style={{ color: '#00f5a0', fontSize: '0.72rem', marginTop: 12 }}>
                    ✓ Scroll down to scrub scenes · Press ⌘K for command palette
                  </div>
                </>
              )}

              {activeTab === 'spring' && (
                <>
                  <pre style={{ color: '#cbd5e1', whiteSpace: 'pre-wrap', margin: 0 }}>
{`@RestController
@RequestMapping("/api/v1/services")
public class CoreServiceController {
  @PreAuthorize("hasRole('ENGINEER')")
  @GetMapping("/health")
  public ResponseEntity<Status> status() {
    return ResponseEntity.ok(`}<span style={{ color: '#00f5a0' }}>Status.OPTIMAL</span>{`);
  }
}`}
                  </pre>
                  <div style={{ color: '#38bdf8', fontSize: '0.72rem', marginTop: 12 }}>
                    ✓ Spring Boot · Spring Security · Maven · JPA / Hibernate
                  </div>
                </>
              )}
            </ConsoleBody>
          </ConsoleShell>
        </HeroInner>

        <ScrollIndicator
          href="#about"
          $mode={theme}
          style={{ opacity: leftOpacity }}
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span>SCROLL TO PLAY SEQUENCE</span>
          <span>↓</span>
        </ScrollIndicator>

        <ScrollWipeLine $mode={theme} style={{ scaleX: wipeScaleX }} />
      </StickyStage>
    </ScrollTrack>
  );
};

export default Home;
