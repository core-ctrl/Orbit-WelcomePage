"use client";

import React, { useEffect, useRef } from "react";

const CHARS = ["·", ":", "+", "*", "/", ""];

/**
 * Cursor-reactive monospace character dither field.
 * Pauses when offscreen, throttles smoothly, and respects prefers-reduced-motion.
 */
export default function DitherField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let rafId = 0;
    let dirty = true;

    const pointer = { x: -9999, y: -9999, active: false };
    const smoothPointer = { x: -9999, y: -9999 };

    function resize() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty = true;
    }

    function drawFrame(time: number) {
      if (!ctx || width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      const cell = width < 640 ? 26 : 24;
      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);

      if (pointer.active && !reducedMotion) {
        smoothPointer.x += (pointer.x - smoothPointer.x) * 0.14;
        smoothPointer.y += (pointer.y - smoothPointer.y) * 0.14;
      }

      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const radius = width < 640 ? 120 : 185;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * cell + cell * 0.5;
          const y = r * cell + cell * 0.5;

          // Deterministic pseudo-noise baseline
          const seed = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
          const baseNoise = seed - Math.floor(seed);

          // Skip ~45% of cells to preserve clean breathing space
          if (baseNoise < 0.45) continue;

          let distFactor = 0;
          if (pointer.active && !reducedMotion) {
            const dx = x - smoothPointer.x;
            const dy = y - smoothPointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < radius) {
              distFactor = 1 - dist / radius;
            }
          }

          const pulse = reducedMotion
            ? 0
            : Math.sin(time * 0.0014 + c * 0.35 + r * 0.25) * 0.5 + 0.5;

          let charIndex = 0;
          if (distFactor > 0.68) {
            charIndex = baseNoise > 0.86 ? 5 : 3; // subtle '' near cursor core
          } else if (distFactor > 0.3) {
            charIndex = 2;
          } else if (baseNoise > 0.85) {
            charIndex = 1;
          }

          const isSignalChar = charIndex === 5;
          if (isSignalChar) {
            ctx.fillStyle = `rgba(255, 59, 29, ${(0.28 + distFactor * 0.55).toFixed(2)})`;
          } else {
            const alpha =
              0.05 + baseNoise * 0.06 + pulse * 0.02 + distFactor * 0.22;
            ctx.fillStyle = `rgba(243, 240, 234, ${Math.min(0.4, alpha).toFixed(2)})`;
          }

          ctx.fillText(CHARS[charIndex], x, y);
        }
      }
    }

    function loop(time: number) {
      if (isVisible && (dirty || pointer.active) && !reducedMotion) {
        drawFrame(time);
        // Keep settling until smoothPointer catches up
        const settled =
          Math.abs(pointer.x - smoothPointer.x) < 0.5 &&
          Math.abs(pointer.y - smoothPointer.y) < 0.5;
        if (settled && !pointer.active) {
          dirty = false;
        }
      }
      if (isVisible && !reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !reducedMotion) {
          dirty = true;
          rafId = window.requestAnimationFrame(loop);
        } else {
          window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );

    function onPointerMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      if (!pointer.active) {
        smoothPointer.x = pointer.x;
        smoothPointer.y = pointer.y;
      }
      pointer.active = true;
      dirty = true;
    }

    function onPointerLeave() {
      pointer.active = false;
      dirty = true;
    }

    resize();
    drawFrame(0);
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
