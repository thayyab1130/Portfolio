import React, { useEffect, useRef } from 'react';

// ─── Configurable Constants ───────────────────────────────────────────────────
const DOT_SPACING     = 44;     // px between dot home positions
const DOT_RADIUS      = 1.5;    // base dot radius in px
const DOT_OPACITY     = 0.13;   // base dot opacity (dim)
const SPRING_K        = 0.07;   // spring stiffness — higher = snappier return
const SPRING_DAMPING  = 0.74;   // velocity damping — lower = more overshoot
const PTR_RADIUS      = 130;    // px radius of pointer influence
const PUSH_STRENGTH   = 26;     // max dot displacement in px
const DRAG_MULT       = 1.8;    // push radius + strength multiplier while dragging
const TRAIL_MAX       = 22;     // number of trail samples stored
const TRAIL_GLOW_R    = 8;      // radius of each trail glow circle
const SW_SPEED        = 5;      // px/frame shockwave ring expands
const SW_MAX_R        = 340;    // shockwave dies at this radius
const SW_WIDTH        = 44;     // ring thickness that pushes dots
const AMB_AMP         = 1.1;    // px amplitude of ambient drift
const MOBILE_SPACING  = 62;     // larger spacing on screens narrower than 600px
const SETTLE_IDLE_MS  = 3000;   // ms of no pointer before throttle
const SETTLE_FPS      = 12;     // fps to throttle to when settled

// Orange matching --primary hsl(20,95%,58%) = rgb(252,101,13)
const OR = { r: 252, g: 101, b: 13 };
const orStr = (a) => `rgba(${OR.r},${OR.g},${OR.b},${a.toFixed(3)})`;
// ─────────────────────────────────────────────────────────────────────────────

export default function TechGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── State ─────────────────────────────────────────────────────────────────
    let dots = [];
    let trail = [];
    let shockwaves = [];
    let ptr = { x: -9999, y: -9999 };
    let isDragging = false;
    let lastActive = 0;
    let raf = null;
    let settled = false;
    let lastThrottleTs = 0;

    // ── Canvas setup ──────────────────────────────────────────────────────────
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = window.innerWidth;
      const H = window.innerHeight;
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width  = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDots();
    }

    function buildDots() {
      dots = [];
      const W = window.innerWidth;
      const H = window.innerHeight;
      const sp = W < 600 ? MOBILE_SPACING : DOT_SPACING;
      const cols = Math.ceil(W / sp) + 1;
      const rows = Math.ceil(H / sp) + 1;
      const ox = (W - (cols - 1) * sp) / 2;
      const oy = (H - (rows - 1) * sp) / 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({
            hx: ox + c * sp, hy: oy + r * sp,
            ox: 0, oy: 0, vx: 0, vy: 0,
            gi: c, gj: r,
            inf: 0, // influence 0–1 for draw pass
          });
        }
      }
    }

    // ── Static draw (reduced-motion) ──────────────────────────────────────────
    function drawStatic() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.fillStyle = `rgba(255,255,255,${DOT_OPACITY})`;
      ctx.beginPath();
      for (const d of dots) {
        ctx.moveTo(d.hx + DOT_RADIUS, d.hy);
        ctx.arc(d.hx, d.hy, DOT_RADIUS, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    // ── Main animation loop ───────────────────────────────────────────────────
    function draw(ts) {
      raf = requestAnimationFrame(draw);
      if (document.hidden) return;

      // Throttle frame rate when settled
      if (settled) {
        if (ts - lastThrottleTs < 1000 / SETTLE_FPS) return;
        lastThrottleTs = ts;
      }

      const W = window.innerWidth;
      const H = window.innerHeight;
      ctx.clearRect(0, 0, W, H);

      const radius   = isDragging ? PTR_RADIUS * DRAG_MULT  : PTR_RADIUS;
      const strength = isDragging ? PUSH_STRENGTH * DRAG_MULT : PUSH_STRENGTH;

      // ── Physics update pass ──────────────────────────────────────────────
      let totalKE = 0;

      for (const d of dots) {
        const wx = d.hx + d.ox;
        const wy = d.hy + d.oy;

        // Pointer influence
        const dx = wx - ptr.x;
        const dy = wy - ptr.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        let inf = 0;
        if (dist < radius && dist > 0.5) {
          inf = (1 - dist / radius) ** 2;
          d.vx += (dx / dist) * strength * inf * 0.15;
          d.vy += (dy / dist) * strength * inf * 0.15;
        }
        d.inf = inf;

        // Shockwave forces
        for (const sw of shockwaves) {
          const sdx = wx - sw.x;
          const sdy = wy - sw.y;
          const sdist = Math.sqrt(sdx * sdx + sdy * sdy);
          const ringDist = Math.abs(sdist - sw.r);
          if (ringDist < SW_WIDTH && sdist > 0.5) {
            const fi = (1 - ringDist / SW_WIDTH) ** 2 * sw.opacity;
            d.vx += (sdx / sdist) * fi * 22;
            d.vy += (sdy / sdist) * fi * 22;
          }
        }

        // Ambient drift (sine wave keyed by grid position)
        const phase = d.gi * 0.42 + d.gj * 0.31;
        const aTx = Math.sin(ts * 0.00028 + phase) * AMB_AMP;
        const aTy = Math.cos(ts * 0.00019 + phase * 1.17) * AMB_AMP;
        if (inf < 0.04) {
          d.vx += (aTx - d.ox) * 0.0014;
          d.vy += (aTy - d.oy) * 0.0014;
        }

        // Spring toward home
        d.vx += -SPRING_K * d.ox;
        d.vy += -SPRING_K * d.oy;

        // Damping + integrate
        d.vx *= SPRING_DAMPING;
        d.vy *= SPRING_DAMPING;
        d.ox += d.vx;
        d.oy += d.vy;

        totalKE += d.vx * d.vx + d.vy * d.vy;
      }

      // ── Draw dim dots (single batch) ─────────────────────────────────────
      ctx.shadowBlur = 0;
      ctx.fillStyle = `rgba(255,255,255,${DOT_OPACITY})`;
      ctx.beginPath();
      for (const d of dots) {
        if (d.inf < 0.04) {
          const wx = d.hx + d.ox;
          const wy = d.hy + d.oy;
          ctx.moveTo(wx + DOT_RADIUS, wy);
          ctx.arc(wx, wy, DOT_RADIUS, 0, Math.PI * 2);
        }
      }
      ctx.fill();

      // ── Draw glowing dots (individual, with shadow) ───────────────────────
      for (const d of dots) {
        if (d.inf < 0.04) continue;
        const wx = d.hx + d.ox;
        const wy = d.hy + d.oy;
        const r  = DOT_RADIUS + d.inf * 2.5;
        const op = DOT_OPACITY + d.inf * 0.65;

        ctx.shadowBlur  = 6 + d.inf * 14;
        ctx.shadowColor = orStr(d.inf * 0.85);
        ctx.fillStyle   = orStr(op);
        ctx.beginPath();
        ctx.arc(wx, wy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // ── Draw trail ────────────────────────────────────────────────────────
      const trailMult = isDragging ? 1.6 : 1;
      for (let i = 0; i < trail.length; i++) {
        const t = trail[i];
        const pct = i / trail.length;
        const a  = pct * 0.32 * trailMult;
        const tr = TRAIL_GLOW_R * pct * trailMult;
        if (tr < 0.5) continue;
        const g = ctx.createRadialGradient(t.x, t.y, 0, t.x, t.y, tr);
        g.addColorStop(0, orStr(a));
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.beginPath();
        ctx.arc(t.x, t.y, tr, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      }

      // ── Draw shockwaves ───────────────────────────────────────────────────
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        const prog = sw.r / SW_MAX_R;
        const a = sw.opacity * (1 - prog * 0.6);

        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.strokeStyle = orStr(a * 0.55);
        ctx.lineWidth   = 2;
        ctx.shadowBlur  = 12;
        ctx.shadowColor = orStr(a * 0.4);
        ctx.stroke();
        ctx.shadowBlur  = 0;

        sw.r       += SW_SPEED;
        sw.opacity *= 0.967;
        if (sw.r > SW_MAX_R || sw.opacity < 0.01) shockwaves.splice(i, 1);
      }

      // ── Settle detection ──────────────────────────────────────────────────
      const idleMs = Date.now() - lastActive;
      settled = idleMs > SETTLE_IDLE_MS && totalKE / dots.length < 0.0001;
    }

    // ── Event handlers ────────────────────────────────────────────────────────
    function resume() {
      lastActive = Date.now();
      settled = false;
    }

    function onPointerMove(e) {
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      trail.push({ x: e.clientX, y: e.clientY });
      if (trail.length > TRAIL_MAX) trail.shift();
      resume();
    }

    function onPointerDown(e) {
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      isDragging = true;
      shockwaves.push({ x: e.clientX, y: e.clientY, r: 1, opacity: 1 });
      resume();
    }

    function onPointerUp() {
      isDragging = false;
      trail = [];
    }

    function onResize() {
      resize();
      if (reduced) drawStatic();
    }

    function onVisibility() {
      if (!document.hidden) resume();
    }

    // ── Init ──────────────────────────────────────────────────────────────────
    lastActive = Date.now();
    resize();

    if (reduced) {
      drawStatic();
    } else {
      raf = requestAnimationFrame(draw);
    }

    window.addEventListener('pointermove',      onPointerMove,  { passive: true });
    window.addEventListener('pointerdown',      onPointerDown,  { passive: true });
    window.addEventListener('pointerup',        onPointerUp,    { passive: true });
    window.addEventListener('resize',           onResize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove',      onPointerMove);
      window.removeEventListener('pointerdown',      onPointerDown);
      window.removeEventListener('pointerup',        onPointerUp);
      window.removeEventListener('resize',           onResize);
      document.removeEventListener('visibilitychange', onVisibility);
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
