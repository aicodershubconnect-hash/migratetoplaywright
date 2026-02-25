'use client';

import { useEffect, useRef } from 'react';

/* ── Test data ── */
const SUITES = [
  {
    name: 'Login Flow',
    browser: 'Chromium',
    tests: [
      { name: 'valid credentials login',      pass: true,  duration: 1243 },
      { name: 'invalid password shows error', pass: true,  duration: 856  },
      { name: 'redirect to dashboard',        pass: true,  duration: 432  },
      { name: 'session persistence check',    pass: false, duration: 2134 },
    ],
  },
  {
    name: 'Checkout Process',
    browser: 'Firefox',
    tests: [
      { name: 'add item to cart',           pass: true,  duration: 673  },
      { name: 'apply discount code',        pass: true,  duration: 1102 },
      { name: 'complete card payment',      pass: true,  duration: 3241 },
      { name: 'order confirmation email',   pass: true,  duration: 2156 },
    ],
  },
  {
    name: 'API Integration',
    browser: 'WebKit',
    tests: [
      { name: 'GET /api/users returns 200', pass: true,  duration: 234  },
      { name: 'POST /api/auth validates',   pass: true,  duration: 189  },
      { name: 'DELETE needs auth token',    pass: true,  duration: 156  },
      { name: 'rate limiting on login',     pass: false, duration: 5123 },
    ],
  },
  {
    name: 'Mobile Viewport',
    browser: 'Mobile Chrome',
    tests: [
      { name: 'nav menu collapses',      pass: true,  duration: 567 },
      { name: 'forms usable on touch',   pass: true,  duration: 892 },
      { name: 'images are responsive',   pass: true,  duration: 345 },
      { name: 'swipe gestures work',     pass: true,  duration: 712 },
    ],
  },
  {
    name: 'Performance Tests',
    browser: 'k6 · 500 VUs',
    tests: [
      { name: '500 VUs concurrent load',    pass: true,  duration: 30000 },
      { name: 'p95 response < 200ms',       pass: true,  duration: 30000 },
      { name: 'zero errors under load',     pass: false, duration: 30000 },
      { name: 'throughput > 2000 rps',      pass: true,  duration: 30000 },
    ],
  },
  {
    name: 'User Registration',
    browser: 'Chromium',
    tests: [
      { name: 'successful registration',   pass: true,  duration: 2341 },
      { name: 'email validation works',    pass: true,  duration: 678  },
      { name: 'duplicate email rejected',  pass: true,  duration: 543  },
      { name: 'password strength check',   pass: true,  duration: 432  },
    ],
  },
  {
    name: 'Search & Filter',
    browser: 'Firefox',
    tests: [
      { name: 'search returns results',    pass: true,  duration: 912 },
      { name: 'filter by category',        pass: true,  duration: 654 },
      { name: 'empty search shows hint',   pass: true,  duration: 321 },
      { name: 'search auto-complete',      pass: false, duration: 1432 },
    ],
  },
  {
    name: 'Payment Gateway',
    browser: 'Chromium',
    tests: [
      { name: 'Stripe card payment',       pass: true,  duration: 4532 },
      { name: 'PayPal redirect flow',      pass: true,  duration: 3821 },
      { name: 'refund processing',         pass: true,  duration: 2341 },
      { name: 'webhook signature valid',   pass: true,  duration: 156  },
    ],
  },
];

interface TestWindow {
  x: number; y: number; w: number;
  opacity: number;
  phase: 0 | 1 | 2;       // 0=enter 1=active 2=exit
  phaseTimer: number;
  suite: string;
  browser: string;
  tests: { name: string; pass: boolean; duration: number }[];
  revealedTests: number;
  revealTimer: number;
  vx: number; vy: number;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function TestingAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let W = 0, H = 0;
    const windows: TestWindow[] = [];

    const resize = () => {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };

    const spawn = () => {
      const s  = SUITES[Math.floor(Math.random() * SUITES.length)];
      const ww = 260 + Math.random() * 80;
      const margin = 60;
      windows.push({
        x: margin + Math.random() * Math.max(W - ww - margin * 2, 0),
        y: margin + Math.random() * Math.max(H - 220 - margin * 2, 0),
        w: ww,
        opacity: 0,
        phase: 0,
        phaseTimer: 0,
        suite: s.name,
        browser: s.browser,
        tests: s.tests.map(t => ({ ...t })),
        revealedTests: 0,
        revealTimer: 0,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -0.08 - Math.random() * 0.06,
      });
    };

    const drawWindow = (win: TestWindow) => {
      const { x, y, w, opacity, suite, browser, tests, revealedTests } = win;
      const PD   = 14;
      const LH   = 22;
      const HEAD = 40;
      const FOOT = 32;
      const rows = Math.min(revealedTests + 1, tests.length);
      const contentH = rows * LH + PD * 2;
      const h = HEAD + contentH + FOOT;

      ctx.save();
      ctx.globalAlpha = opacity * 0.25;

      // Window bg
      ctx.fillStyle = 'rgba(10,10,22,0.95)';
      roundRect(ctx, x, y, w, h, 11);
      ctx.fill();

      // Border
      ctx.strokeStyle = 'rgba(108,99,255,0.55)';
      ctx.lineWidth   = 1;
      roundRect(ctx, x, y, w, h, 11);
      ctx.stroke();

      // Header fill
      ctx.fillStyle = 'rgba(108,99,255,0.18)';
      ctx.beginPath();
      ctx.moveTo(x + 11, y);
      ctx.lineTo(x + w - 11, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + 11);
      ctx.lineTo(x + w, y + HEAD);
      ctx.lineTo(x, y + HEAD);
      ctx.lineTo(x, y + 11);
      ctx.quadraticCurveTo(x, y, x + 11, y);
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = opacity * 0.75;

      // Browser label
      ctx.fillStyle = 'rgba(152,152,184,0.9)';
      ctx.font = '500 10px monospace';
      ctx.fillText(browser, x + PD, y + 14);

      // Suite name
      ctx.fillStyle = '#00d4ff';
      ctx.font = '600 12px sans-serif';
      const suiteTxt = suite.length > 22 ? suite.slice(0, 20) + '…' : suite;
      ctx.fillText(suiteTxt, x + PD, y + 30);

      // Running dot (pulse simulation — always green while phase < 2)
      const dotOpacity = win.phase === 2 ? 0.3 : 1;
      ctx.globalAlpha = opacity * 0.75 * dotOpacity;
      ctx.fillStyle = '#06ffa5';
      ctx.beginPath();
      ctx.arc(x + w - PD - 4, y + 20, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = opacity * 0.75;

      // Separator
      ctx.strokeStyle = 'rgba(108,99,255,0.25)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(x + 10, y + HEAD);
      ctx.lineTo(x + w - 10, y + HEAD);
      ctx.stroke();

      // Test rows
      for (let i = 0; i < Math.min(revealedTests, tests.length); i++) {
        const t  = tests[i];
        const ty = y + HEAD + PD + i * LH + LH * 0.7;

        ctx.font = '600 11px monospace';
        if (t.pass) {
          ctx.fillStyle = '#06ffa5';
          ctx.fillText('✓', x + PD, ty);
        } else {
          ctx.fillStyle = '#ff6b9d';
          ctx.fillText('✗', x + PD, ty);
        }

        ctx.fillStyle = 'rgba(152,152,184,0.85)';
        ctx.font = '400 10.5px monospace';
        const tname = t.name.length > 26 ? t.name.slice(0, 24) + '…' : t.name;
        ctx.fillText(tname, x + PD + 16, ty);

        ctx.fillStyle = 'rgba(90,90,122,0.8)';
        ctx.font = '400 9.5px monospace';
        const ms  = t.duration;
        const dur = ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${ms}ms`;
        ctx.fillText(dur, x + w - PD - 28, ty);
      }

      // Running indicator for next test
      if (revealedTests < tests.length) {
        const ty = y + HEAD + PD + revealedTests * LH + LH * 0.7;
        ctx.fillStyle = 'rgba(108,99,255,0.9)';
        ctx.font = '600 11px monospace';
        ctx.fillText('⟳', x + PD, ty);
        ctx.fillStyle = 'rgba(90,90,122,0.7)';
        ctx.font = 'italic 10px monospace';
        ctx.fillText('running…', x + PD + 16, ty);
      }

      // Footer separator
      const footY = y + HEAD + contentH;
      ctx.strokeStyle = 'rgba(108,99,255,0.2)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(x + 10, footY);
      ctx.lineTo(x + w - 10, footY);
      ctx.stroke();

      // Footer stats
      const passed = tests.slice(0, revealedTests).filter(t => t.pass).length;
      const failed = tests.slice(0, revealedTests).filter(t => !t.pass).length;
      ctx.font = '500 10px monospace';
      let statsX = x + PD;
      if (passed > 0) {
        ctx.fillStyle = '#06ffa5';
        ctx.fillText(`${passed} passed`, statsX, footY + 20);
        statsX += ctx.measureText(`${passed} passed`).width + 8;
      }
      if (failed > 0) {
        ctx.fillStyle = '#ff6b9d';
        ctx.fillText(`${failed} failed`, statsX, footY + 20);
      }
      if (passed === 0 && failed === 0) {
        ctx.fillStyle = 'rgba(90,90,122,0.6)';
        ctx.fillText('initializing…', statsX, footY + 20);
      }

      ctx.restore();
    };

    let spawnTimer  = 0;
    const SPAWN_INT = 100; // frames between spawns

    // Pre-seed a few windows
    const preSeeds = [1, 3, 5].map(d => () => spawn());
    preSeeds.forEach((fn, i) => setTimeout(fn, i * 700));

    const animate = () => {
      ctx.clearRect(0, 0, W, H);
      spawnTimer++;

      if (spawnTimer >= SPAWN_INT && windows.length < 7) {
        spawn();
        spawnTimer = 0;
      }

      for (let i = windows.length - 1; i >= 0; i--) {
        const win = windows[i];
        win.x += win.vx;
        win.y += win.vy;

        switch (win.phase) {
          case 0:
            win.opacity = Math.min(win.opacity + 0.018, 1);
            if (win.opacity >= 1) win.phase = 1;
            break;
          case 1:
            win.revealTimer++;
            if (win.revealTimer >= 45 && win.revealedTests < win.tests.length) {
              win.revealedTests++;
              win.revealTimer = 0;
            }
            if (win.revealedTests >= win.tests.length) {
              win.phaseTimer++;
              if (win.phaseTimer > 160) win.phase = 2;
            }
            break;
          case 2:
            win.opacity -= 0.013;
            if (win.opacity <= 0) { windows.splice(i, 1); continue; }
            break;
        }

        drawWindow(win);
      }

      animId = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener('resize', resize);
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
