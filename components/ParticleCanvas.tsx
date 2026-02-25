'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  r: number;
  color: string;
  alpha: number;
}

const COLORS = ['#6c63ff', '#00d4ff', '#ff6b9d', '#ffbe0b', '#06ffa5'];

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let W = 0, H = 0;
    let particles: Particle[] = [];
    const SPEED = 0.38;
    const COUNT = 70;
    const MAX_DIST = 130;

    const resize = () => {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };

    const createParticles = () => {
      particles = Array.from({ length: COUNT }, () => ({
        x:     Math.random() * W,
        y:     Math.random() * H,
        vx:    (Math.random() - 0.5) * SPEED * 2,
        vy:    (Math.random() - 0.5) * SPEED * 2,
        r:     1.5 + Math.random() * 1.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: 0.35 + Math.random() * 0.4,
      }));
    };

    let mouse = { x: -9999, y: -9999 };
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    canvas.parentElement?.addEventListener('mousemove', onMouseMove);

    const hexAlpha = (a: number) => Math.round(a * 255).toString(16).padStart(2, '0');

    const animate = () => {
      ctx.clearRect(0, 0, W, H);

      // Connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x;
          const dy   = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const s = 1 - dist / MAX_DIST;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(108,99,255,${s * 0.14})`;
            ctx.lineWidth   = s * 0.8;
            ctx.stroke();
          }
        }
      }

      // Dots + mouse repulsion
      particles.forEach(p => {
        // Mouse repulsion
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          const f = (110 - dist) / 110;
          p.vx += (dx / dist) * f * 0.35;
          p.vy += (dy / dist) * f * 0.35;
        }
        // Dampen
        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (spd > SPEED * 3) { p.vx *= 0.97; p.vy *= 0.97; }
        else if (spd > SPEED) { p.vx *= 0.995; p.vy *= 0.995; }

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + hexAlpha(p.alpha);
        ctx.fill();
      });

      animId = requestAnimationFrame(animate);
    };

    resize();
    createParticles();
    window.addEventListener('resize', () => { resize(); createParticles(); });
    animate();

    return () => {
      cancelAnimationFrame(animId);
      canvas.parentElement?.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
