'use client';

import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { SafeAnimatePresence } from './MotionSafe';
import { ThemeMode } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToggleTheme: (e: React.MouseEvent) => void;
}

interface PaletteCommand {
  id: string;
  cmd: string;
  desc: string;
  category: 'NAVIGATE' | 'SYSTEM' | 'EXTERNAL';
  action: (e: React.MouseEvent) => void;
}

const Backdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 500;
  background: rgba(2, 6, 14, 0.72);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 12vh 20px 20px;
`;

const TerminalModal = styled(motion.div)<{ $mode: ThemeMode }>`
  width: 100%;
  max-width: 640px;
  border-radius: 18px;
  overflow: hidden;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(9, 14, 24, 0.97)' : 'rgba(255, 255, 255, 0.98)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(0, 245, 160, 0.28)' : 'rgba(37, 99, 235, 0.28)')};
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.55), 0 0 40px rgba(0, 245, 160, 0.12);
`;

const TerminalTopBar = styled.div<{ $mode: ThemeMode }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)')};
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: ${props => (props.$mode === 'dark' ? '#94a3b8' : '#475569')};
`;

const WindowDots = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  span {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
`;

const SearchRow = styled.div<{ $mode: ThemeMode }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  border-bottom: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.07)')};
`;

const PromptPrefix = styled.span<{ $mode: ThemeMode }>`
  font-family: var(--font-mono);
  font-size: 0.88rem;
  font-weight: 700;
  color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
`;

const SearchInput = styled.input<{ $mode: ThemeMode }>`
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  font-family: var(--font-mono);
  font-size: 0.95rem;
  color: ${props => (props.$mode === 'dark' ? '#f1f5f9' : '#0f172a')};

  &::placeholder {
    color: ${props => (props.$mode === 'dark' ? '#64748b' : '#94a3b8')};
  }
`;

const CommandList = styled.div`
  max-height: 360px;
  overflow-y: auto;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const CommandRow = styled.button<{ $mode: ThemeMode }>`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 10px;
  border: none;
  background: transparent;
  cursor: pointer;
  text-align: left;
  transition: background 0.15s ease;

  &:hover {
    background: ${props =>
      props.$mode === 'dark' ? 'rgba(0, 245, 160, 0.1)' : 'rgba(5, 150, 105, 0.1)'};
  }
`;

const CmdText = styled.span<{ $mode: ThemeMode }>`
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 600;
  color: ${props => (props.$mode === 'dark' ? '#e2e8f0' : '#0f172a')};
`;

const CmdDesc = styled.span<{ $mode: ThemeMode }>`
  font-size: 0.8rem;
  color: ${props => (props.$mode === 'dark' ? '#94a3b8' : '#64748b')};
`;

const CategoryBadge = styled.span<{ $mode: ThemeMode }>`
  font-family: var(--font-mono);
  font-size: 0.65rem;
  padding: 3px 8px;
  border-radius: 6px;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(59, 130, 246, 0.16)' : 'rgba(37, 99, 235, 0.12)'};
  color: ${props => (props.$mode === 'dark' ? '#60a5fa' : '#2563eb')};
`;

const StatusBar = styled.div<{ $mode: ThemeMode }>`
  padding: 10px 16px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  display: flex;
  justify-content: space-between;
  border-top: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.07)')};
  color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
`;

const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
}) => {
  const [query, setQuery] = useState('');
  const [feedback, setFeedback] = useState('balram@sys:~$ type a command or click to execute');

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setFeedback('balram@sys:~$ type a command or click to execute');
    }
  }, [isOpen]);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    onClose();
  };

  const commands: PaletteCommand[] = useMemo(
    () => [
      {
        id: 'sec-projects',
        cmd: 'cd ~/projects',
        desc: 'View SecureIAM, Swift Claim, SwapSewa & Web3 builds',
        category: 'NAVIGATE',
        action: () => jumpTo('projects'),
      },
      {
        id: 'sec-exp',
        cmd: 'cat ~/experience',
        desc: 'Neosol Energy & Internship Timeline',
        category: 'NAVIGATE',
        action: () => jumpTo('experience'),
      },
      {
        id: 'sec-skills',
        cmd: 'ls ~/skills --spring-boot',
        desc: 'Spring Boot, Java, React 19, Kafka, AWS & Web3',
        category: 'NAVIGATE',
        action: () => jumpTo('skills'),
      },
      {
        id: 'sec-about',
        cmd: 'whoami',
        desc: 'Developer profile & background',
        category: 'NAVIGATE',
        action: () => jumpTo('about'),
      },
      {
        id: 'sec-contact',
        cmd: 'ssh uplink@balram',
        desc: 'Jump to encrypted contact uplink',
        category: 'NAVIGATE',
        action: () => jumpTo('contact'),
      },
      {
        id: 'live-secureiam',
        cmd: 'open https://secure-iam.vercel.app/',
        desc: 'Launch SecureIAM Zero-Trust Enterprise Console',
        category: 'EXTERNAL',
        action: () => {
          window.open('https://secure-iam.vercel.app/', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'gh-secureiam',
        cmd: 'git clone balram16/SecureIAM',
        desc: 'View SecureIAM repository on GitHub',
        category: 'EXTERNAL',
        action: () => {
          window.open('https://github.com/balram16/SecureIAM', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'resume',
        cmd: 'open ~/Balram_Resume2.pdf',
        desc: 'Open downloadable PDF resume',
        category: 'EXTERNAL',
        action: () => {
          window.open('/Balram Resume2.pdf', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'copy-email',
        cmd: 'pbcopy panigrahibalram16@gmail.com',
        desc: 'Copy developer email to clipboard',
        category: 'SYSTEM',
        action: () => {
          navigator.clipboard?.writeText('panigrahibalram16@gmail.com');
          setFeedback('✓ copied panigrahibalram16@gmail.com to clipboard');
        },
      },
      {
        id: 'toggle-theme',
        cmd: `theme --mode=${theme === 'dark' ? 'blueprint-light' : 'obsidian-dark'}`,
        desc: 'Trigger radial shockwave theme transition',
        category: 'SYSTEM',
        action: (e: React.MouseEvent) => {
          onToggleTheme(e);
          onClose();
        },
      },
    ],
    [theme]
  );

  const filtered = commands.filter(
    (c) =>
      c.cmd.toLowerCase().includes(query.toLowerCase()) ||
      c.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SafeAnimatePresence>
      {isOpen && (
        <Backdrop
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <TerminalModal
            $mode={theme}
            initial={{ opacity: 0, scale: 0.94, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <TerminalTopBar $mode={theme}>
              <WindowDots>
                <span style={{ background: '#ef4444' }} />
                <span style={{ background: '#f59e0b' }} />
                <span style={{ background: '#10b981' }} />
              </WindowDots>
              <span>BALRAM.SYS // COMMAND PALETTE</span>
              <span>ESC to close</span>
            </TerminalTopBar>

            <SearchRow $mode={theme}>
              <PromptPrefix $mode={theme}>&gt;_</PromptPrefix>
              <SearchInput
                $mode={theme}
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, SecureIAM, Spring Boot, resume..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filtered.length > 0) {
                    filtered[0].action(e as unknown as React.MouseEvent);
                  }
                }}
              />
            </SearchRow>

            <CommandList>
              {filtered.map((item) => (
                <CommandRow key={item.id} $mode={theme} onClick={item.action}>
                  <div>
                    <CmdText $mode={theme}>{item.cmd}</CmdText>
                    <br />
                    <CmdDesc $mode={theme}>{item.desc}</CmdDesc>
                  </div>
                  <CategoryBadge $mode={theme}>{item.category}</CategoryBadge>
                </CommandRow>
              ))}
              {filtered.length === 0 && (
                <div style={{ padding: '20px', textAlign: 'center', opacity: 0.6, fontFamily: 'var(--font-mono)' }}>
                  command not found: &quot;{query}&quot;
                </div>
              )}
            </CommandList>

            <StatusBar $mode={theme}>
              <span>{feedback}</span>
              <span>↵ Enter to run</span>
            </StatusBar>
          </TerminalModal>
        </Backdrop>
      )}
    </SafeAnimatePresence>
  );
};

export default CommandPalette;
