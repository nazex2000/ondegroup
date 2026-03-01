"use client";

import { useRef, useEffect, useCallback } from "react";

const PARTICLE_COUNT = 80;
const CONNECT_DISTANCE = 120;
const PARTICLE_RADIUS = 1.2;
const MOUSE_INFLUENCE = 0.02;
const LINE_OPACITY = 0.12;
const ACCENT_COLOR = "99, 102, 241"; // indigo-500

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
}

function throttle<T extends (...args: unknown[]) => void>(fn: T, delay: number): T {
  let last = 0;
  let timeout: ReturnType<typeof setTimeout> | null = null;
  return ((...args: Parameters<T>) => {
    const now = Date.now();
    const remaining = delay - (now - last);
    if (remaining <= 0) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      last = now;
      fn(...args);
    } else if (!timeout) {
      timeout = setTimeout(() => {
        last = Date.now();
        timeout = null;
        fn(...args);
      }, remaining);
    }
  }) as T;
}

export function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const prefersReducedMotionRef = useRef(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotionRef.current = mq.matches;
    const h = () => { prefersReducedMotionRef.current = mq.matches; };
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  const initParticles = useCallback((width: number, height: number): Particle[] => {
    return Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0,
      baseX: 0,
      baseY: 0,
    })).map((p) => ({
      ...p,
      baseX: p.x,
      baseY: p.y,
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setSize = () => {
      const dpr = Math.min(window.devicePixelRatio ?? 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particlesRef.current = initParticles(w, h);
    };

    setSize();
    window.addEventListener("resize", setSize);

    const handleMouseMove = throttle((e: unknown) => {
      const ev = e as MouseEvent;
      mouseRef.current = { x: ev.clientX, y: ev.clientY };
    }, 50);
    window.addEventListener("mousemove", (e: MouseEvent) => handleMouseMove(e));

    const draw = () => {
      const w = canvas.style.width ? parseInt(canvas.style.width, 10) : window.innerWidth;
      const h = canvas.style.height ? parseInt(canvas.style.height, 10) : window.innerHeight;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const particles = particlesRef.current;
      const t = performance.now() * 0.001;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200 && dist > 0) {
          const force = (200 - dist) / 200 * MOUSE_INFLUENCE;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
        if (!prefersReducedMotionRef.current) {
          p.vx += 0.06 * Math.sin(t * 0.5 + i * 0.7);
          p.vy += 0.04 * Math.cos(t * 0.4 + i * 0.5 + 1);
        }
        p.vx += (p.baseX - p.x) * 0.005;
        p.vy += (p.baseY - p.y) * 0.005;
        p.vx *= 0.92;
        p.vy *= 0.92;
        p.x += p.vx;
        p.y += p.vy;
        p.x = Math.max(0, Math.min(w, p.x));
        p.y = Math.max(0, Math.min(h, p.y));
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECT_DISTANCE) {
            const alpha = (1 - dist / CONNECT_DISTANCE) * LINE_OPACITY;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${ACCENT_COLOR}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = `rgba(${ACCENT_COLOR}, 0.8)`;
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, PARTICLE_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", setSize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden
      style={{ background: "transparent" }}
    />
  );
}
