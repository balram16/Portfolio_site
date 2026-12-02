'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { SafeAnimatePresence } from './MotionSafe';
import { SCENE_CHAPTERS, ThemeMode } from '../data/portfolioData';

interface HeaderProps {
  theme: ThemeMode;
  toggleTheme?: (e: React.MouseEvent) => void;
  activeChapterIndex: number;
  onOpenCommandPalette: () => void;
}

const HeaderContainer = styled(motion.header)<{ $mode: ThemeMode }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 14px 42px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 120;
  backdrop-filter: blur(16px);
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(3, 5, 8, 0.72)' : 'rgba(244, 247, 251, 0.78)'};
  border-bottom: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.12)' : 'rgba(37, 99, 235, 0.12)')};
  transition: background 0.4s ease, border-color 0.4s ease;

  @media (max-width: 768px) {
    padding: 12px 18px;
  }
`;

const LogoLink = styled(motion.a)<{ $mode: ThemeMode }>`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  cursor: pointer;
`;

const LogoMonogram = styled.span<{ $mode: ThemeMode }>`
  font-family: var(--font-mono);
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.04em;
  background: ${props =>
    props.$mode === 'dark'
      ? 'linear-gradient(135deg, #00f5a0, #3b82f6)'
      : 'linear-gradient(135deg, #059669, #2563eb)'};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const StatusTag = styled.span<{ $mode: ThemeMode }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  letter-spacing: 0.06em;
  color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(0, 245, 160, 0.08)' : 'rgba(5, 150, 105, 0.09)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(0, 245, 160, 0.25)' : 'rgba(5, 150, 105, 0.25)')};

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    box-shadow: 0 0 8px currentColor;
  }

  @media (max-width: 520px) {
    display: none;
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 6px;

  @media (max-width: 900px) {
    display: none;
  }
`;

const NavPillWrap = styled.div<{ $mode: ThemeMode }>`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(15, 23, 42, 0.65)' : 'rgba(226, 232, 240, 0.65)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(255, 255, 255, 0.07)' : 'rgba(15, 23, 42, 0.07)')};
  margin-right: 10px;
`;

const NavLink = styled.a<{ $active: boolean; $mode: ThemeMode }>`
  position: relative;
  padding: 6px 14px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  text-decoration: none;
  color: ${props =>
    props.$active
      ? props.$mode === 'dark'
        ? '#030508'
        : '#ffffff'
      : props.$mode === 'dark'
      ? '#cbd5e1'
      : '#334155'};
  transition: color 0.2s ease;
  z-index: 1;

  &:hover {
    color: ${props =>
      props.$active
        ? props.$mode === 'dark'
          ? '#030508'
          : '#ffffff'
        : props.$mode === 'dark'
        ? '#00f5a0'
        : '#059669'};
  }
`;

const ActiveNavBackdrop = styled(motion.span)<{ $mode: ThemeMode }>`
  position: absolute;
  inset: 0;
  border-radius: 999px;
  z-index: -1;
  background: ${props =>
    props.$mode === 'dark'
      ? 'linear-gradient(135deg, #00f5a0, #06b6d4)'
      : 'linear-gradient(135deg, #059669, #2563eb)'};
  box-shadow: 0 2px 14px rgba(0, 245, 160, 0.35);
`;

const ActionsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const CmdButton = styled(motion.button)<{ $mode: ThemeMode }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border-radius: 10px;
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.9)'};
  color: ${props => (props.$mode === 'dark' ? '#e2e8f0' : '#0f172a')};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.22)' : 'rgba(37, 99, 235, 0.22)')};

  @media (max-width: 900px) {
    display: none;
  }
`;

const ThemeToggleButton = styled(motion.button)<{ $mode: ThemeMode }>`
  position: relative;
  width: 62px;
  height: 32px;
  border-radius: 999px;
  padding: 3px;
  cursor: pointer;
  display: flex;
  align-items: center;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(10, 16, 28, 0.92)' : 'rgba(241, 245, 249, 0.95)'};
  border: 1.5px solid
    ${props => (props.$mode === 'dark' ? 'rgba(0, 245, 160, 0.35)' : 'rgba(15, 23, 42, 0.16)')};
  box-shadow: ${props =>
    props.$mode === 'dark'
      ? '0 0 14px rgba(0, 245, 160, 0.14)'
      : '0 2px 8px rgba(15, 23, 42, 0.08)'};
`;

const ToggleThumb = styled(motion.div)<{ $mode: ThemeMode }>`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props =>
    props.$mode === 'dark'
      ? 'linear-gradient(135deg, #00f5a0, #06b6d4)'
      : 'linear-gradient(135deg, #1e293b, #334155)'};
  color: ${props => (props.$mode === 'dark' ? '#030508' : '#f8fafc')};
  box-shadow: ${props =>
    props.$mode === 'dark'
      ? '0 0 10px rgba(0, 245, 160, 0.45)'
      : '0 2px 6px rgba(15, 23, 42, 0.22)'};
`;

const MobileMenuButton = styled(motion.button)<{ $mode: ThemeMode }>`
  display: none;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.9)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.25)' : 'rgba(37, 99, 235, 0.25)')};
  border-radius: 10px;
  width: 38px;
  height: 38px;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${props => (props.$mode === 'dark' ? '#f1f5f9' : '#0f172a')};

  @media (max-width: 900px) {
    display: inline-flex;
  }
`;

const MobileDrawer = styled(motion.div)<{ $mode: ThemeMode }>`
  position: fixed;
  top: 66px;
  right: 16px;
  left: 16px;
  z-index: 115;
  padding: 20px;
  border-radius: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  backdrop-filter: blur(20px);
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(8, 13, 22, 0.96)' : 'rgba(255, 255, 255, 0.97)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(0, 245, 160, 0.25)' : 'rgba(37, 99, 235, 0.2)')};
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
`;

const MobileNavLink = styled.a<{ $active: boolean; $mode: ThemeMode }>`
  padding: 12px 16px;
  border-radius: 12px;
  font-family: var(--font-mono);
  font-size: 0.92rem;
  font-weight: 600;
  text-decoration: none;
  display: flex;
  justify-content: space-between;
  color: ${props =>
    props.$active
      ? props.$mode === 'dark'
        ? '#00f5a0'
        : '#059669'
      : props.$mode === 'dark'
      ? '#e2e8f0'
      : '#0f172a'};
  background: ${props =>
    props.$active
      ? props.$mode === 'dark'
        ? 'rgba(0, 245, 160, 0.1)'
        : 'rgba(5, 150, 105, 0.1)'
      : 'transparent'};
`;

const Header: React.FC<HeaderProps> = ({
  theme,
  toggleTheme,
  activeChapterIndex,
  onOpenCommandPalette,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <HeaderContainer
        $mode={theme}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      >
        <LogoLink href="#home" $mode={theme} whileHover={{ scale: 1.03 }}>
          <LogoMonogram $mode={theme}>&lt;BP /&gt;</LogoMonogram>
          <StatusTag $mode={theme}>SYSTEMS.LIVE</StatusTag>
        </LogoLink>

        <Nav>
          <NavPillWrap $mode={theme}>
            {SCENE_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeChapterIndex;
              return (
                <NavLink
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  $active={isActive}
                  $mode={theme}
                >
                  {isActive && (
                    <ActiveNavBackdrop
                      $mode={theme}
                      layoutId="activeNavGlow"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  )}
                  {chapter.shortLabel}
                </NavLink>
              );
            })}
          </NavPillWrap>
        </Nav>

        <ActionsRow>
          <CmdButton
            $mode={theme}
            onClick={onOpenCommandPalette}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            title="Command Palette (Ctrl+K)"
          >
            <span>&gt;_</span>
            <span style={{ opacity: 0.75 }}>⌘K</span>
          </CmdButton>

          {toggleTheme && (
            <ThemeToggleButton
              $mode={theme}
              onClick={toggleTheme}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              aria-label="Toggle theme"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <ToggleThumb
                $mode={theme}
                animate={{ x: theme === 'dark' ? 30 : 0 }}
                transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              >
                {theme === 'dark' ? (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <circle cx="12" cy="12" r="4.5" fill="currentColor" />
                    <line x1="12" y1="2" x2="12" y2="4.5" />
                    <line x1="12" y1="19.5" x2="12" y2="22" />
                    <line x1="4.93" y1="4.93" x2="6.7" y2="6.7" />
                    <line x1="17.3" y1="17.3" x2="19.07" y2="19.07" />
                    <line x1="2" y1="12" x2="4.5" y2="12" />
                    <line x1="19.5" y1="12" x2="22" y2="12" />
                  </svg>
                )}
              </ToggleThumb>
            </ThemeToggleButton>
          )}

          <MobileMenuButton
            $mode={theme}
            onClick={() => setMobileMenuOpen((v) => !v)}
            whileTap={{ scale: 0.92 }}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </MobileMenuButton>
        </ActionsRow>
      </HeaderContainer>

      <SafeAnimatePresence>
        {mobileMenuOpen && (
          <MobileDrawer
            $mode={theme}
            initial={{ opacity: 0, y: -18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            {SCENE_CHAPTERS.map((chapter, idx) => (
              <MobileNavLink
                key={chapter.id}
                href={`#${chapter.id}`}
                $active={idx === activeChapterIndex}
                $mode={theme}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>{chapter.label}</span>
                <span>↗</span>
              </MobileNavLink>
            ))}
            <MobileNavLink
              as="button"
              href="#cmd"
              $active={false}
              $mode={theme}
              style={{ border: 'none', textAlign: 'left', cursor: 'pointer' }}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCommandPalette();
              }}
            >
              <span>&gt;_ OPEN TERMINAL PALETTE</span>
              <span>⌘K</span>
            </MobileNavLink>
          </MobileDrawer>
        )}
      </SafeAnimatePresence>
    </>
  );
};

export default Header;
