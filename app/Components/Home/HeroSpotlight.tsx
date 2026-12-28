"use client";
import { useEffect, useRef } from "react";

/**
 * A soft lime glow that trails the cursor across the hero.
 * Purely decorative: fine pointers only, eased toward the pointer every frame
 * (so it has momentum instead of snapping), and writes transform directly.
 */
function HeroSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spot = ref.current;
    const host = spot?.parentElement;
    if (!spot || !host) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return;

    let targetX = host.clientWidth * 0.7;
    let targetY = host.clientHeight * 0.3;
    let x = targetX;
    let y = targetY;
    let frame = 0;

    const tick = () => {
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(targetX - x) > 0.5 || Math.abs(targetY - y) > 0.5) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      spot.dataset.active = "true";
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      spot.dataset.active = "false";
    };

    spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={ref} className="home-spot" aria-hidden="true" />;
}

export default HeroSpotlight;
