'use client';

import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { ThemeMode } from '../data/portfolioData';

interface CinematicCanvasProps {
  theme: ThemeMode;
  activeChapterIndex: number;
}

const CanvasElement = styled.canvas`
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 0;
`;

interface Particle {
  x: number;
  y: number;
  z: number;
  size: number;
  speed: number;
  tint: number;
}

// 3D Octahedron + Cube hybrid vertices & edges for live scroll-scrubbed wireframe
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_VERTS: [number, number, number][] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
];

const VERTS = RAW_VERTS.map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len] as [number, number, number];
});

const EDGES: [number, number][] = [];
for (let i = 0; i < VERTS.length; i++) {
  for (let j = i + 1; j < VERTS.length; j++) {
    const d = Math.hypot(
      VERTS[i][0] - VERTS[j][0],
      VERTS[i][1] - VERTS[j][1],
      VERTS[i][2] - VERTS[j][2]
    );
    if (d < 1.15) EDGES.push([i, j]);
  }
}

const CHAPTER_PALETTES_DARK = [
  ['0, 245, 160', '59, 130, 246'],   // 01 Home: Emerald + Electric Blue
  ['6, 182, 212', '59, 130, 246'],   // 02 About: Cyan + Blue
  ['139, 92, 246', '0, 245, 160'],   // 03 Skills: Violet + Emerald
  ['56, 189, 248', '16, 185, 129'],  // 04 Experience: Sky + Emerald
  ['0, 245, 160', '59, 130, 246'],   // 05 Projects: SecureIAM Zero Trust
  ['99, 102, 241', '6, 182, 212'],   // 06 Contact: Indigo + Cyan
];

const CHAPTER_PALETTES_LIGHT = [
  ['5, 150, 105', '37, 99, 235'],
  ['8, 145, 178', '37, 99, 235'],
  ['124, 58, 237', '5, 150, 105'],
  ['2, 132, 199', '5, 150, 105'],
  ['5, 150, 105', '37, 99, 235'],
  ['79, 70, 229', '8, 145, 178'],
];

const CinematicCanvas: React.FC<CinematicCanvasProps> = ({ theme, activeChapterIndex }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    theme,
    chapter: activeChapterIndex,
    mouseX: 0.5,
    mouseY: 0.5,
    targetMouseX: 0.5,
    targetMouseY: 0.5,
    scrollY: 0,
    smoothScroll: 0,
    prevScrollY: 0,
    scrollVelocity: 0,
  });

  useEffect(() => {
    stateRef.current.theme = theme;
    stateRef.current.chapter = activeChapterIndex;
  }, [theme, activeChapterIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particleCount = width < 768 ? 60 : 120;
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      x: (Math.random() - 0.5) * 2.4,
      y: (Math.random() - 0.5) * 2.4,
      z: Math.random(),
      size: 1 + Math.random() * 1.9,
      speed: 0.0008 + Math.random() * 0.0016,
      tint: i % 2,
    }));

    const onMouseMove = (e: MouseEvent) => {
      stateRef.current.targetMouseX = e.clientX / Math.max(1, width);
      stateRef.current.targetMouseY = e.clientY / Math.max(1, height);
    };

    const onScroll = () => {
      stateRef.current.scrollY = window.scrollY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    let time = 0;

    const render = () => {
      const s = stateRef.current;
      s.mouseX += (s.targetMouseX - s.mouseX) * 0.065;
      s.mouseY += (s.targetMouseY - s.mouseY) * 0.065;
      s.smoothScroll += (s.scrollY - s.smoothScroll) * 0.08;

      const deltaScroll = s.scrollY - s.prevScrollY;
      s.prevScrollY = s.scrollY;
      s.scrollVelocity = s.scrollVelocity * 0.86 + deltaScroll * 0.14;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
      const scrollProgress = Math.min(1, Math.max(0, s.smoothScroll / maxScroll));

      const palettes = s.theme === 'dark' ? CHAPTER_PALETTES_DARK : CHAPTER_PALETTES_LIGHT;
      const [c1, c2] = palettes[s.chapter % palettes.length];
      const baseAlpha = s.theme === 'dark' ? 1 : 0.72;

      ctx.clearRect(0, 0, width, height);

      // Ambient chapter spotlight that sweeps smoothly as you scroll
      const ox = width * (0.2 + Math.sin(scrollProgress * Math.PI * 2) * 0.3 + 0.3) + (s.mouseX - 0.5) * 90;
      const oy = height * (0.3 + Math.cos(scrollProgress * Math.PI * 1.5) * 0.2) + (s.mouseY - 0.5) * 70;
      const grad = ctx.createRadialGradient(ox, oy, 10, ox, oy, Math.max(width, height) * 0.6);
      grad.addColorStop(0, `rgba(${c1}, ${s.theme === 'dark' ? 0.14 : 0.09})`);
      grad.addColorStop(0.5, `rgba(${c2}, ${s.theme === 'dark' ? 0.055 : 0.035})`);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Scroll-scrubbed 3D Wireframe Icosahedron rotating continuously with scroll
      const cx = width * (0.5 + (s.mouseX - 0.5) * 0.09 + Math.sin(scrollProgress * Math.PI * 3) * 0.14);
      const cy = height * (0.5 + (s.mouseY - 0.5) * 0.09);
      const scale3D = Math.min(width, height) * (0.26 + Math.sin(scrollProgress * Math.PI * 2) * 0.07);

      const rotY = time * 0.18 + scrollProgress * Math.PI * 3.4 + (s.mouseX - 0.5) * 0.8;
      const rotX = time * 0.11 + scrollProgress * Math.PI * 2.1 + (s.mouseY - 0.5) * 0.6;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = VERTS.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        const dist = 3.2 - z2;
        const factor = (scale3D * 2.2) / dist;
        return { sx: cx + x1 * factor, sy: cy + y2 * factor, depth: z2 };
      });

      ctx.lineWidth = 1;
      for (let i = 0; i < EDGES.length; i++) {
        const [a, b] = EDGES[i];
        const pa = projected[a];
        const pb = projected[b];
        const edgeAlpha = (s.theme === 'dark' ? 0.18 : 0.12) * (0.5 + ((pa.depth + pb.depth) * 0.25));
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.strokeStyle = `rgba(${i % 2 === 0 ? c1 : c2}, ${Math.max(0.04, edgeAlpha)})`;
        ctx.stroke();
      }

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c1}, ${s.theme === 'dark' ? 0.42 : 0.28})`;
        ctx.fill();
      }

      // 3D Starfield / Warp Particles reacting directly to scroll velocity
      const warpFactor = Math.min(0.085, Math.abs(s.scrollVelocity) * 0.0014);
      const screenPoints: { sx: number; sy: number; tint: number }[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.z -= p.speed + warpFactor;
          if (p.z <= 0.04) {
            p.z = 1;
            p.x = (Math.random() - 0.5) * 2.4;
            p.y = (Math.random() - 0.5) * 2.4;
          }
        }

        const parallaxX = (s.mouseX - 0.5) * 0.2;
        const parallaxY = (s.mouseY - 0.5) * 0.2 + (scrollProgress - 0.5) * 0.16;
        const perspective = 1 / p.z;
        const sx = width * 0.5 + (p.x - parallaxX) * width * 0.46 * perspective;
        const sy = height * 0.5 + (p.y - parallaxY) * height * 0.46 * perspective;

        if (sx < -50 || sx > width + 50 || sy < -50 || sy > height + 50) continue;

        const alpha = Math.min(1, (1 - p.z) * 1.15) * baseAlpha;
        const color = p.tint === 0 ? c1 : c2;
        screenPoints.push({ sx, sy, tint: p.tint });

        if (Math.abs(s.scrollVelocity) > 2.2 && !prefersReduced) {
          const prevPersp = 1 / Math.min(1, p.z + 0.035 + warpFactor * 1.8);
          const px = width * 0.5 + (p.x - parallaxX) * width * 0.46 * prevPersp;
          const py = height * 0.5 + (p.y - parallaxY) * height * 0.46 * prevPersp;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = `rgba(${color}, ${alpha * 0.78})`;
          ctx.lineWidth = p.size * (1.1 - p.z * 0.4);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(0.8, p.size * (1.1 - p.z * 0.6)), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${color}, ${alpha * 0.75})`;
          ctx.fill();
        }
      }

      const cursorPx = s.mouseX * width;
      const cursorPy = s.mouseY * height;
      ctx.lineWidth = 0.75;
      for (let i = 0; i < screenPoints.length; i++) {
        const pt = screenPoints[i];
        const dx = pt.sx - cursorPx;
        const dy = pt.sy - cursorPy;
        const distSq = dx * dx + dy * dy;
        if (distSq < 28000) {
          const lineAlpha = (1 - Math.sqrt(distSq) / 168) * (s.theme === 'dark' ? 0.36 : 0.22);
          ctx.beginPath();
          ctx.moveTo(pt.sx, pt.sy);
          ctx.lineTo(cursorPx, cursorPy);
          ctx.strokeStyle = `rgba(${pt.tint === 0 ? c1 : c2}, ${lineAlpha})`;
          ctx.stroke();
        }
      }

      time += 0.016;
      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return <CanvasElement ref={canvasRef} aria-hidden="true" />;
};

export default CinematicCanvas;
