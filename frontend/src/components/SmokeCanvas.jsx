import { useEffect, useRef } from "react";

// Soft drifting smoke. Cheap: one pre-rendered blurry sprite drawn ~28 times.
// - follows the theme colour (CSS vars --smoke / --smoke-alpha)
// - gently pushed by the pointer
// - pauses when off-screen or the tab is hidden
// - draws a single still frame when the user prefers reduced motion
const COUNT = 28;

const SmokeCanvas = ({ className = "" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999 };
    let sprite = null;
    let alpha = 0.2;

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      const [r, g, b] = cs.getPropertyValue("--smoke").trim().split(/\s+/).map(Number);
      alpha = parseFloat(cs.getPropertyValue("--smoke-alpha")) || 0.2;
      const s = document.createElement("canvas");
      s.width = s.height = 256;
      const c = s.getContext("2d");
      const grad = c.createRadialGradient(128, 128, 0, 128, 128, 128);
      grad.addColorStop(0, `rgba(${r},${g},${b},1)`);
      grad.addColorStop(0.45, `rgba(${r},${g},${b},0.45)`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      c.fillStyle = grad;
      c.fillRect(0, 0, 256, 256);
      sprite = s;
    };

    const rand = (a, b) => a + Math.random() * (b - a);
    let puffs = [];
    const spawn = (initial) => ({
      x: rand(-0.1, 1.1) * w,
      y: initial ? rand(0, h * 1.2) : h + rand(40, 200),
      r: rand(140, 380),
      vx: rand(-0.12, 0.12),
      vy: rand(-0.32, -0.08),
      a: rand(0.5, 1),
      rot: rand(0, Math.PI * 2),
      vr: rand(-0.0015, 0.0015),
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = w < 640 ? Math.round(COUNT * 0.6) : COUNT;
      puffs = Array.from({ length: n }, () => spawn(true));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of puffs) {
        ctx.save();
        ctx.globalAlpha = alpha * p.a;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.drawImage(sprite, -p.r, -p.r, p.r * 2, p.r * 2);
        ctx.restore();
      }
    };

    const step = () => {
      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 40000) {
          const d = Math.sqrt(d2) || 1;
          const push = (1 - d / 200) * 0.9;
          p.x += (dx / d) * push;
          p.y += (dy / d) * push;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y < -p.r) puffs[i] = spawn(false);
      }
    };

    const loop = () => {
      if (visible && !document.hidden) {
        step();
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };

    readColors();
    resize();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw();
    });
    ro.observe(canvas);

    // Re-tint when the theme changes
    const mo = new MutationObserver(() => {
      readColors();
      if (reduce) draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    if (reduce) {
      draw();
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerleave", onLeave);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
};

export default SmokeCanvas;
