"use client";
import { useEffect, useRef } from "react";

// Цас болон салютыг нэг canvas дээр зурна. burst тоо өөрчлөгдөхөд салют буудна.
export default function Sky({ burst, party }) {
  const ref = useRef(null);
  const sparks = useRef([]);

  const explode = () => {
    const x = innerWidth * (0.15 + Math.random() * 0.7);
    const y = innerHeight * (0.12 + Math.random() * 0.4);
    const hue = Math.random() * 360;
    for (let i = 0; i < 80; i++) {
      const a = (Math.PI * 2 * i) / 80;
      const v = 1.5 + Math.random() * 3.5;
      sparks.current.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, hue });
    }
  };

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let frame;
    const resize = () => {
      const d = window.devicePixelRatio || 1;
      canvas.width = innerWidth * d;
      canvas.height = innerHeight * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    resize();
    addEventListener("resize", resize);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const flakes = Array.from({ length: calm ? 30 : 130 }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: 0.8 + Math.random() * 2.4,
      s: 0.3 + Math.random() * 0.9,
    }));
    const draw = (t) => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.fillStyle = "rgba(255,255,255,.8)";
      for (const f of flakes) {
        f.y += f.s;
        f.x += Math.sin(t / 1400 + f.r * 9) * 0.35;
        if (f.y > innerHeight) { f.y = -5; f.x = Math.random() * innerWidth; }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      sparks.current = sparks.current.filter((p) => p.life > 0);
      for (const p of sparks.current) {
        p.x += p.vx; p.y += p.vy;
        p.vx *= 0.98; p.vy = p.vy * 0.98 + 0.04;
        p.life -= 0.012;
        ctx.fillStyle = `hsla(${p.hue},100%,70%,${Math.max(p.life, 0)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", resize); };
  }, []);

  useEffect(() => {
    if (!burst) return;
    const ids = [0, 250, 500].map((ms) => setTimeout(explode, ms));
    return () => ids.forEach(clearTimeout);
  }, [burst]);

  useEffect(() => {
    if (!party) return;
    const id = setInterval(explode, 650);
    return () => clearInterval(id);
  }, [party]);

  return <canvas ref={ref} className="sky" aria-hidden="true" />;
}
