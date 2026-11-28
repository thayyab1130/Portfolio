import React, { useEffect, useRef } from 'react';

// ─── Configurable Constants ───────────────────────────────────────────────────
const COUNT_DESKTOP    = 90;    // particle count on desktop
const COUNT_MOBILE     = 40;    // particle count on mobile
const MAX_DIST         = 150;   // px — max distance to draw a connecting line
const BASE_SPEED       = 0.16;  // px/frame natural drift speed
const DOT_RADIUS       = 2.2;   // base particle radius
const DOT_OPACITY      = 0.30;  // base particle opacity (white)
const LINE_OPACITY     = 0.15;  // max line opacity at zero distance
const PTR_RADIUS       = 115;   // px — pointer influence radius
const PTR_REPEL        = 0.28;  // repel force (keep low — subtle nudge)
const CLICK_RADIUS     = 190;   // px — radius of click shockwave
const CLICK_FORCE      = 0.55;  // velocity impulse on click
const DAMPING          = 0.994; // per-frame velocity damping
const MAX_SPEED        = 1.0;   // px/frame speed cap

// Orange: --primary hsl(20,95%,58%) = rgb(252,101,13)
const OR = { r: 252, g: 101, b: 13 };
const orStr = (a) => `rgba(${OR.r},${OR.g},${OR.b},${a.toFixed(3)})`;
// ─────────────────────────────────────────────────────────────────────────────

export default function TechGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const reduced  = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768 ||
      ('ontouchstart' in window && !window.matchMedia('(pointer:fine)').matches);

    let particles = [];
    let ptr = { x: -9999, y: -9999 };
    let raf = null;
    let W = 0, H = 0;

    // ── Canvas setup ──────────────────────────────────────────────────────────
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width  = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    }

    function buildParticles() {
      const count = isMobile ? COUNT_MOBILE : COUNT_DESKTOP;
      particles = [];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = BASE_SPEED * (0.6 + Math.random() * 0.9);
        particles.push({
          x:  Math.random() * W,
          y:  Math.random() * H,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r:  DOT_RADIUS * (0.7 + Math.random() * 0.5),
        });
      }
    }

    // ── Static draw (reduced-motion) ──────────────────────────────────────────
    function drawStatic() {
      ctx.clearRect(0, 0, W, H);
      // Draw lines between close particles
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x;
          const dy   = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > MAX_DIST) continue;
          const a = (1 - dist / MAX_DIST) * LINE_OPACITY;
          ctx.strokeStyle = `rgba(255,255,255,${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
      // Draw dots
      ctx.fillStyle = `rgba(255,255,255,${DOT_OPACITY})`;
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // ── Main animation loop ───────────────────────────────────────────────────
    function draw() {
      raf = requestAnimationFrame(draw);
      if (document.hidden) return;

      ctx.clearRect(0, 0, W, H);

      // ── Physics ───────────────────────────────────────────────────────────
      for (const p of particles) {
        // Pointer repel
        const dx   = p.x - ptr.x;
        const dy   = p.y - ptr.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < PTR_RADIUS && dist > 0.5) {
          const f = (1 - dist / PTR_RADIUS) ** 2 * PTR_REPEL;
          p.vx += (dx / dist) * f * 0.05;
          p.vy += (dy / dist) * f * 0.05;
        }

        // Damping + speed floor + speed cap
        p.vx *= DAMPING;
        p.vy *= DAMPING;
        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        // Never let a particle fully stop — restore to natural drift speed
        const minSpd = BASE_SPEED * 0.65;
        if (spd < minSpd) {
          if (spd > 0.001) {
            p.vx = (p.vx / spd) * minSpd;
            p.vy = (p.vy / spd) * minSpd;
          } else {
            const a = Math.random() * Math.PI * 2;
            p.vx = Math.cos(a) * minSpd;
            p.vy = Math.sin(a) * minSpd;
          }
        }
        if (spd > MAX_SPEED) { p.vx = (p.vx / spd) * MAX_SPEED; p.vy = (p.vy / spd) * MAX_SPEED; }

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Wrap edges
        if (p.x < -20)    p.x = W + 20;
        if (p.x > W + 20) p.x = -20;
        if (p.y < -20)    p.y = H + 20;
        if (p.y > H + 20) p.y = -20;
      }

      // ── Draw connecting lines ─────────────────────────────────────────────
      ctx.lineWidth = 0.6;
      ctx.shadowBlur = 0;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b    = particles[j];
          const dx   = a.x - b.x;
          const dy   = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > MAX_DIST) continue;

          // Check if either particle is near pointer — tint line orange
          const lineAlpha = (1 - dist / MAX_DIST) * LINE_OPACITY;
          const dax = a.x - ptr.x, day = a.y - ptr.y;
          const dbx = b.x - ptr.x, dby = b.y - ptr.y;
          const infA = Math.sqrt(dax * dax + day * day) < PTR_RADIUS;
          const infB = Math.sqrt(dbx * dbx + dby * dby) < PTR_RADIUS;
          const lineColor = (infA || infB)
            ? orStr(lineAlpha * 1.4)
            : `rgba(255,255,255,${lineAlpha.toFixed(3)})`;

          ctx.strokeStyle = lineColor;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // ── Draw particles ────────────────────────────────────────────────────
      for (const p of particles) {
        let inf = 0;
        const dx   = p.x - ptr.x;
        const dy   = p.y - ptr.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < PTR_RADIUS) inf = (1 - dist / PTR_RADIUS) ** 2;

        if (inf > 0.08) {
          const r = p.r + inf * 2.2;
          ctx.shadowBlur  = 5 + inf * 12;
          ctx.shadowColor = orStr(inf * 0.65);
          ctx.fillStyle   = orStr(DOT_OPACITY + inf * 0.60);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          ctx.fillStyle = `rgba(255,255,255,${DOT_OPACITY})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // ── Event handlers ────────────────────────────────────────────────────────
    function onPointerMove(e) {
      ptr.x = e.clientX;
      ptr.y = e.clientY;
    }

    function onPointerLeave() {
      ptr.x = -9999;
      ptr.y = -9999;
    }

    function onPointerUp(e) {
      if (e.pointerType !== 'mouse') onPointerLeave();
    }

    function onPointerDown(e) {
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      // Shockwave: radial velocity impulse to all nearby particles
      for (const p of particles) {
        const dx   = p.x - e.clientX;
        const dy   = p.y - e.clientY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CLICK_RADIUS && dist > 0.5) {
          const f = (1 - dist / CLICK_RADIUS) ** 2 * CLICK_FORCE;
          p.vx += (dx / dist) * f;
          p.vy += (dy / dist) * f;
        }
      }
    }

    function onResize() {
      resize();
      if (reduced) drawStatic();
    }

    // ── Init ──────────────────────────────────────────────────────────────────
    resize();

    if (reduced) {
      drawStatic();
    } else {
      raf = requestAnimationFrame(draw);
    }

    window.addEventListener('pointermove',   onPointerMove,  { passive: true });
    window.addEventListener('pointerdown',   onPointerDown,  { passive: true });
    window.addEventListener('pointerup',     onPointerUp,    { passive: true });
    window.addEventListener('pointercancel', onPointerUp,    { passive: true });
    window.addEventListener('resize',        onResize);
    document.addEventListener('mouseleave',  onPointerLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove',   onPointerMove);
      window.removeEventListener('pointerdown',   onPointerDown);
      window.removeEventListener('pointerup',     onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize',        onResize);
      document.removeEventListener('mouseleave',  onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  );
}
