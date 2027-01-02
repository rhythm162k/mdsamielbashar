import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../utils/motion";

const TARGET_SELECTOR = [
  ".btn",
  ".nav-links",
  ".theme-toggle",
  ".snow-toggle",
  ".menu-btn",
  ".hero-pill",
  ".about-badge",
  ".resume-card",
  ".form-card",
  ".panel-more-btn",
].join(",");

const BUCKET_PX = 6;
const MAX_DEPTH = 9;
const BRUSH_RADIUS = 30;
const PUSH_RADIUS = 68;

function makeFlake(w, h, randomY = false) {
  return {
    x: Math.random() * w,
    y: randomY ? Math.random() * h : -10 - Math.random() * 40,
    r: 1.3 + Math.random() * 2.2,
    vy: 0.55 + Math.random() * 0.9,
    vx: (Math.random() - 0.5) * 0.35,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.45 + Math.random() * 0.5,
  };
}

// Taper snow near rounded pill/card corners so caps hug the top edge naturally.
function edgeFactor(i, len, insetRatio) {
  if (len <= 2) return 1;
  const edge = Math.max(1, Math.floor(len * insetRatio));
  if (i < edge) return (i + 0.5) / edge;
  if (i >= len - edge) return (len - i - 0.5) / edge;
  return 1;
}

// Compute vertical drop along a rounded top-left / top-right corner so snow hugs the border curve.
function cornerDrop(x, rect, rTL, rTR) {
  if (rTL > 0 && x < rect.left + rTL) {
    const dx = rect.left + rTL - x;
    return rTL - Math.sqrt(Math.max(0, rTL * rTL - dx * dx));
  }
  if (rTR > 0 && x > rect.right - rTR) {
    const dx = x - (rect.right - rTR);
    return rTR - Math.sqrt(Math.max(0, rTR * rTR - dx * dx));
  }
  return 0;
}

export default function SnowOverlay({ theme }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const flakeCount = w < 640 ? 52 : 90;
    const flakes = Array.from({ length: flakeCount }, () => makeFlake(w, h, true));
    const puffs = []; // displaced snow particles when brushed off by cursor/finger

    // Per-element snow heightmaps
    const caps = new Map();
    let targets = [];

    const syncTargets = () => {
      targets = [...document.querySelectorAll(TARGET_SELECTOR)];
    };
    syncTargets();

    const getCap = (el, rect) => {
      const cs = getComputedStyle(el);
      const rTL = Math.min(
        parseFloat(cs.borderTopLeftRadius) || 0,
        rect.width * 0.45,
        rect.height * 0.48,
      );
      const rTR = Math.min(
        parseFloat(cs.borderTopRightRadius) || 0,
        rect.width * 0.45,
        rect.height * 0.48,
      );
      const spanLeft = rTL * 0.55;
      const spanRight = rTR * 0.55;
      const spanW = Math.max(8, rect.width - spanLeft - spanRight);
      const cols = Math.max(5, Math.round(spanW / BUCKET_PX));
      let cap = caps.get(el);
      if (!cap || Math.abs(cap.cols - cols) > 2) {
        cap = {
          cols,
          depths: new Float32Array(cols),
          total: 0,
          rTL,
          rTR,
          spanLeft,
          spanRight,
        };
        caps.set(el, cap);
      }
      return cap;
    };

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };

    const updatePointer = (e) => {
      const nx = e.clientX;
      const ny = e.clientY;
      pointer.vx = Math.max(-14, Math.min(14, nx - (pointer.active ? pointer.x : nx)));
      pointer.vy = Math.max(-14, Math.min(14, ny - (pointer.active ? pointer.y : ny)));
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
    };

    const clearPointer = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("pointerdown", updatePointer, { passive: true });
    window.addEventListener("pointerup", clearPointer, { passive: true });
    window.addEventListener("pointercancel", clearPointer, { passive: true });

    let frame = 0;
    let raf = 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) return;

      frame += 1;
      if (frame % 45 === 0) syncTargets();

      ctx.clearRect(0, 0, w, h);

      const isDark = themeRef.current === "dark";
      const flakeFill = isDark ? "244, 244, 241" : "255, 255, 255";
      const flakeStroke = isDark ? null : "rgba(6, 36, 63, 0.16)";
      const capFill = isDark
        ? "rgba(244, 244, 241, 0.92)"
        : "rgba(255, 255, 255, 0.96)";
      const capShadow = isDark
        ? "rgba(199, 234, 70, 0.16)"
        : "rgba(6, 36, 63, 0.16)";

      // 1. Collect visible surface rects & handle cursor/finger brush-off
      const menuOpen = Boolean(document.querySelector(".menu.open"));
      const navEl = document.querySelector("header.nav");
      const navBottom =
        navEl && !menuOpen ? Math.max(0, navEl.getBoundingClientRect().bottom) : 0;
      const visible = [];
      for (const el of targets) {
        if (menuOpen && !el.closest(".menu.open")) continue;
        if (el.closest('[aria-hidden="true"]')) continue;
        const expand = el.closest(".panel-expand");
        if (expand && expand.getBoundingClientRect().height < 2) continue;
        const cs = getComputedStyle(el);
        if (
          cs.visibility === "hidden" ||
          cs.display === "none" ||
          parseFloat(cs.opacity) < 0.05
        ) {
          continue;
        }
        const rect = el.getBoundingClientRect();
        const isNavEl = Boolean(el.closest("header.nav"));
        if (!isNavEl && rect.top < navBottom - MAX_DEPTH - 4) continue;
        if (
          rect.width < 24 ||
          rect.height < 16 ||
          rect.bottom < 0 ||
          rect.top > h ||
          rect.right < 0 ||
          rect.left > w
        ) {
          continue;
        }
        const cap = getCap(el, rect);
        const startX = rect.left + cap.spanLeft;
        const endX = rect.right - cap.spanRight;
        const spanW = endX - startX;
        if (spanW < 8) continue;
        const colW = spanW / cap.cols;

        // Brush off snow where cursor or finger passes over the top edge
        if (pointer.active && cap.total > 0.1 && Math.abs(pointer.y - rect.top) <= BRUSH_RADIUS) {
          if (pointer.x >= startX - BRUSH_RADIUS && pointer.x <= endX + BRUSH_RADIUS) {
            for (let i = 0; i < cap.cols; i++) {
              const bx = startX + (i + 0.5) * colW;
              const by = rect.top + cornerDrop(bx, rect, cap.rTL, cap.rTR);
              const dx = bx - pointer.x;
              const dy = by - pointer.y;
              const dist = Math.hypot(dx, dy);
              if (dist < BRUSH_RADIUS && cap.depths[i] > 0.25) {
                const cleared = cap.depths[i];
                const factor = 1 - dist / BRUSH_RADIUS;
                const remove = cleared * Math.min(1, factor * 1.15);
                cap.depths[i] -= remove;
                cap.total = Math.max(0, cap.total - remove);

                if (puffs.length < 90 && remove > 0.45) {
                  puffs.push({
                    x: bx,
                    y: by - 2,
                    vx: pointer.vx * 0.35 + (Math.random() - 0.5) * 2.2,
                    vy: -1.1 - Math.random() * 1.8 + pointer.vy * 0.2,
                    r: 1.4 + Math.random() * 1.6,
                    alpha: 0.85,
                  });
                }
              }
            }
          }
        }

        visible.push({ rect, cap, startX, endX, colW, isNavEl });
      }

      // 2. Update & draw falling snowflakes
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.025;
        f.x += f.vx + Math.sin(f.phase) * 0.28;
        f.y += f.vy;

        // Gentle cursor / finger swirl on falling flakes
        if (pointer.active) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < PUSH_RADIUS) {
            const force = (1 - dist / PUSH_RADIUS) * 2.2;
            f.x += (dx / dist) * force + pointer.vx * 0.08;
            f.y += (dy / dist) * force * 0.45;
          }
        }

        // Check landing on visible surfaces (respecting rounded corner curve)
        let landed = false;
        if (f.vy > 0 && f.y > 4) {
          for (let j = 0; j < visible.length; j++) {
            const { rect, cap, startX, endX, colW } = visible[j];
            if (f.x >= startX && f.x <= endX) {
              const surfaceY = rect.top + cornerDrop(f.x, rect, cap.rTL, cap.rTR);
              if (f.y >= surfaceY - 2 && f.y <= surfaceY + 6) {
                const col = Math.min(
                  cap.cols - 1,
                  Math.max(0, Math.floor((f.x - startX) / colW)),
                );
                const maxHere = MAX_DEPTH * edgeFactor(col, cap.cols, 0.2);
                if (cap.depths[col] < maxHere) {
                  const add = Math.min(1.35, maxHere - cap.depths[col]);
                  cap.depths[col] += add;
                  cap.total += add;
                  if (col > 0) {
                    const spread = add * 0.35;
                    cap.depths[col - 1] = Math.min(MAX_DEPTH, cap.depths[col - 1] + spread);
                    cap.total += spread;
                  }
                  if (col < cap.cols - 1) {
                    const spread = add * 0.35;
                    cap.depths[col + 1] = Math.min(MAX_DEPTH, cap.depths[col + 1] + spread);
                    cap.total += spread;
                  }
                  landed = true;
                  break;
                }
              }
            }
          }
        }

        if (landed || f.y > h + 12 || f.x < -20 || f.x > w + 20) {
          flakes[i] = makeFlake(w, h, false);
          continue;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${flakeFill}, ${f.alpha})`;
        ctx.fill();
        if (flakeStroke) {
          ctx.lineWidth = 0.6;
          ctx.strokeStyle = flakeStroke;
          ctx.stroke();
        }
      }

      // 3. Draw settled snow caps hugging the rounded top edge of tracked surfaces
      for (let j = 0; j < visible.length; j++) {
        const { rect, cap, startX, endX, colW, isNavEl } = visible[j];
        if (cap.total < 0.4) continue;

        ctx.save();
        if (!isNavEl && navBottom > 0) {
          ctx.beginPath();
          ctx.rect(0, navBottom, w, h - navBottom);
          ctx.clip();
        }
        ctx.beginPath();
        const startBaseY = rect.top + 1 + cornerDrop(startX, rect, cap.rTL, cap.rTR);
        const endBaseY = rect.top + 1 + cornerDrop(endX, rect, cap.rTL, cap.rTR);
        ctx.moveTo(startX, startBaseY);

        for (let i = 0; i < cap.cols; i++) {
          const x = startX + (i + 0.5) * colW;
          const baseY = rect.top + 1 + cornerDrop(x, rect, cap.rTL, cap.rTR);
          const y = baseY - cap.depths[i];
          if (i === 0) {
            ctx.lineTo(x, y);
          } else {
            const px = startX + (i - 0.5) * colW;
            const pBaseY = rect.top + 1 + cornerDrop(px, rect, cap.rTL, cap.rTR);
            const py = pBaseY - cap.depths[i - 1];
            ctx.quadraticCurveTo(px, py, (px + x) * 0.5, (py + y) * 0.5);
          }
        }

        ctx.lineTo(endX, endBaseY);
        if (cap.rTR > 0 || cap.rTL > 0) {
          // Trace back along the rounded bottom edge so the cap sits flush on the curve
          for (let i = cap.cols - 1; i >= 0; i--) {
            const x = startX + (i + 0.5) * colW;
            const baseY = rect.top + 1 + cornerDrop(x, rect, cap.rTL, cap.rTR);
            ctx.lineTo(x, baseY);
          }
        }
        ctx.closePath();

        ctx.shadowColor = capShadow;
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 1.5;
        ctx.fillStyle = capFill;
        ctx.fill();
        ctx.restore();
      }

      // 4. Update & draw brushed-off snow puffs
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.alpha -= 0.032;
        if (p.alpha <= 0) {
          puffs.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${flakeFill}, ${p.alpha})`;
        ctx.fill();
      }

      pointer.vx *= 0.8;
      pointer.vy *= 0.8;
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("pointerdown", updatePointer);
      window.removeEventListener("pointerup", clearPointer);
      window.removeEventListener("pointercancel", clearPointer);
    };
  }, []);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 150,
        pointerEvents: "none",
      }}
    />
  );
}
