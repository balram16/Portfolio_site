'use client';

import React, { useRef } from 'react';
import styled from 'styled-components';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import { ThemeMode } from '../data/portfolioData';

interface AboutProps {
  theme: ThemeMode;
}

const AboutSection = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 120px 50px;
  position: relative;
  overflow: hidden;
  z-index: 2;

  @media (max-width: 768px) {
    padding: 90px 20px;
  }
`;

const KineticWatermark = styled(motion.div)<{ $mode: ThemeMode }>`
  position: absolute;
  top: 50%;
  left: -10%;
  transform: translateY(-50%);
  white-space: nowrap;
  font-family: var(--font-display);
  font-size: clamp(4.5rem, 11vw, 10rem);
  font-weight: 800;
  letter-spacing: 0.04em;
  pointer-events: none;
  user-select: none;
  color: ${props =>
    props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.045)' : 'rgba(37, 99, 235, 0.045)'};
  z-index: 0;
`;

const InnerContainer = styled.div`
  position: relative;
  z-index: 2;
  max-width: 1180px;
  width: 100%;
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 60px;
  align-items: center;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 38px;
  }
`;

const ImageStage = styled(motion.div)`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
`;

const CyberFrame = styled(motion.div)<{ $mode: ThemeMode }>`
  position: relative;
  width: 330px;
  height: 360px;
  border-radius: 22px;
  padding: 10px;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(11, 17, 29, 0.85)' : 'rgba(255, 255, 255, 0.92)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(0, 245, 160, 0.32)' : 'rgba(5, 150, 105, 0.32)')};
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35), 0 0 40px rgba(0, 245, 160, 0.08);

  @media (max-width: 520px) {
    width: 270px;
    height: 300px;
  }
`;

const FrameInner = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  overflow: hidden;
`;

const ScanSweep = styled(motion.div)`
  position: absolute;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent, #00f5a0, #38bdf8, transparent);
  box-shadow: 0 0 14px #00f5a0;
  z-index: 3;
  pointer-events: none;
`;

const HudOverlayBadge = styled.div`
  position: absolute;
  bottom: 12px;
  left: 12px;
  right: 12px;
  z-index: 4;
  padding: 9px 12px;
  border-radius: 10px;
  backdrop-filter: blur(12px);
  background: rgba(3, 5, 8, 0.78);
  border: 1px solid rgba(0, 245, 160, 0.28);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;

  span.status {
    color: #00f5a0;
    font-weight: 700;
  }
`;

const TextColumn = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const ChapterEyebrow = styled.div<{ $mode: ThemeMode }>`
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
`;

const SectionTitle = styled.h2<{ $mode: ThemeMode }>`
  font-size: clamp(2rem, 3.6vw, 2.8rem);
  font-weight: 700;
  line-height: 1.15;
  color: ${props => (props.$mode === 'dark' ? '#f8fafc' : '#0f172a')};
`;

const BioParagraph = styled.p<{ $mode: ThemeMode }>`
  font-size: 1.04rem;
  line-height: 1.8;
  color: ${props => (props.$mode === 'dark' ? '#94a3b8' : '#475569')};

  strong {
    color: ${props => (props.$mode === 'dark' ? '#f1f5f9' : '#0f172a')};
  }
`;

const SpecGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  margin-top: 8px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const SpecBox = styled.div<{ $mode: ThemeMode }>`
  padding: 13px 16px;
  border-radius: 12px;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(11, 17, 29, 0.72)' : 'rgba(255, 255, 255, 0.88)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.14)' : 'rgba(37, 99, 235, 0.14)')};
  display: flex;
  flex-direction: column;
  gap: 2px;

  span.k {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    letter-spacing: 0.08em;
    color: ${props => (props.$mode === 'dark' ? '#38bdf8' : '#2563eb')};
  }
  span.v {
    font-size: 0.94rem;
    font-weight: 600;
    color: ${props => (props.$mode === 'dark' ? '#e2e8f0' : '#0f172a')};
    word-break: break-word;
  }
`;

const About: React.FC<AboutProps> = ({ theme }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 130, damping: 24 });

  const watermarkX = useTransform(smooth, [0, 1], [-220, 220]);
  const frameY = useTransform(smooth, [0, 0.5, 1], [90, 0, -90]);
  const frameRotateY = useTransform(smooth, [0, 0.45, 1], [-24, 0, 18]);
  const frameRotateX = useTransform(smooth, [0, 0.45, 1], [16, 0, -10]);
  const frameScale = useTransform(smooth, [0, 0.4, 0.85, 1], [0.82, 1, 1, 0.9]);
  const textX = useTransform(smooth, [0, 0.42, 1], [70, 0, -40]);
  const textOpacity = useTransform(smooth, [0.05, 0.35, 0.88, 1], [0.2, 1, 1, 0.4]);

  return (
    <AboutSection id="about" ref={sectionRef}>
      <KineticWatermark $mode={theme} style={{ x: watermarkX }}>
        FULL STACK · SPRING BOOT · CLOUD · WEB3
      </KineticWatermark>

      <InnerContainer>
        <ImageStage style={{ y: frameY }}>
          <CyberFrame
            $mode={theme}
            style={{
              rotateY: frameRotateY,
              rotateX: frameRotateX,
              scale: frameScale,
              transformPerspective: 950,
            }}
            whileHover={{ scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <FrameInner>
              <Image
                src="/images/me.jpeg"
                alt="Balram Panigrahi"
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
              <ScanSweep
                animate={{ top: ['0%', '96%', '0%'] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
              />
              <HudOverlayBadge>
                <span>BALRAM.PANIGRAHI</span>
                <span className="status">● ONLINE</span>
              </HudOverlayBadge>
            </FrameInner>
          </CyberFrame>
        </ImageStage>

        <TextColumn style={{ x: textX, opacity: textOpacity }}>
          <ChapterEyebrow $mode={theme}>02 // ABOUT ME</ChapterEyebrow>
          <SectionTitle $mode={theme}>
            Full Stack Engineer crafting secure, scalable software.
          </SectionTitle>
          <BioParagraph $mode={theme}>
            Hello! I&apos;m <strong>Balram Panigrahi</strong>, a passionate full stack and
            blockchain developer specializing in creating secure, scalable, and innovative web
            applications across modern frontends, backend services, and cloud infrastructure.
          </BioParagraph>
          <BioParagraph $mode={theme}>
            With a strong foundation in software engineering — spanning{' '}
            <strong>React / Next.js</strong>, <strong>Spring Boot &amp; Java</strong>,{' '}
            <strong>Node.js</strong>, streaming pipelines, and <strong>Web3</strong> — I strive to
            write clean, efficient, and maintainable code while continuously exploring modern
            architectures.
          </BioParagraph>

          <SpecGrid>
            <SpecBox $mode={theme}>
              <span className="k">NAME</span>
              <span className="v">Balram Panigrahi</span>
            </SpecBox>
            <SpecBox $mode={theme}>
              <span className="k">EMAIL</span>
              <span className="v">panigrahibalram16@gmail.com</span>
            </SpecBox>
            <SpecBox $mode={theme}>
              <span className="k">LOCATION</span>
              <span className="v">Mumbai, India</span>
            </SpecBox>
            <SpecBox $mode={theme}>
              <span className="k">GITHUB</span>
              <span className="v">github.com/balram16</span>
            </SpecBox>
          </SpecGrid>
        </TextColumn>
      </InnerContainer>
    </AboutSection>
  );
};

export default About;
