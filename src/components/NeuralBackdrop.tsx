import { useEffect, useRef } from 'react';

export function NeuralBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorGlowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const cursorGlow = cursorGlowRef.current;
    const handlePointerMove = (e: PointerEvent) => {
      if (!cursorGlow) return;
      cursorGlow.style.opacity = '1';
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const canvas = canvasRef.current;
    if (!canvas) {
      return () => window.removeEventListener('pointermove', handlePointerMove);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => window.removeEventListener('pointermove', handlePointerMove);
    }

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodeCount = Math.min(36, Math.max(14, Math.floor(width / 38)));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.5 + 1,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let animationFrameId = 0;
    const renderNeuralNet = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 229, 255, 0.45)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(37, 99, 235, ${(0.22 * (1 - dist / 150)).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      animationFrameId = window.requestAnimationFrame(renderNeuralNet);
    };

    animationFrameId = window.requestAnimationFrame(renderNeuralNet);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-60"
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 neural-grid-bg pointer-events-none z-0"
        aria-hidden="true"
      />
      <div
        className="fixed -top-40 -left-40 w-96 h-96 rounded-full bg-electric-blue/15 blur-3xl pointer-events-none z-0"
        aria-hidden="true"
      />
      <div
        className="fixed top-1/3 -right-40 w-96 h-96 rounded-full bg-soft-violet/10 blur-3xl pointer-events-none z-0"
        aria-hidden="true"
      />
      <div
        ref={cursorGlowRef}
        className="hidden lg:block fixed w-72 h-72 rounded-full bg-neon-cyan/10 blur-3xl pointer-events-none z-10 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 opacity-0"
        aria-hidden="true"
      />
      <div
        className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-electric-blue via-neon-cyan to-soft-violet z-50"
        aria-hidden="true"
      />
    </>
  );
}
