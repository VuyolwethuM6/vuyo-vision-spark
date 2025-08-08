import { useEffect, useRef, useState } from "react";

// Subtle modern custom cursor: accent-colored core with smooth trailing aura
// - Grows on hover over interactive elements
// - Respects prefers-reduced-motion and touch devices

const INTERACTIVE_SELECTOR = [
  "a",
  "button",
  "[role=button]",
  "input[type=submit]",
  "input[type=button]",
  "label",
  "summary",
  ".btn",
  ".btn-gradient",
  "[data-cursor=hover]",
].join(",");

export default function CustomCursor() {
  const isTouchDevice = typeof window !== "undefined" && "ontouchstart" in window;
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);

  const targetX = useRef(0);
  const targetY = useRef(0);
  const auraX = useRef(0);
  const auraY = useRef(0);
  const rafId = useRef<number | null>(null);

  const coreScaleRef = useRef(1);
  const auraScaleRef = useRef(1);

  const [isHover, setIsHover] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    if (isTouchDevice) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.body.classList.add("has-custom-cursor");

    const setCoreTransform = (x: number, y: number) => {
      if (!cursorRef.current) return;
      cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${coreScaleRef.current})`;
    };

    const setAuraTransform = (x: number, y: number) => {
      if (!auraRef.current) return;
      auraRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${auraScaleRef.current})`;
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX.current = e.clientX;
      targetY.current = e.clientY;
      setCoreTransform(targetX.current, targetY.current);
      if (reduceMotion) setAuraTransform(targetX.current, targetY.current);
    };

    const onMouseEnter = () => setIsHidden(false);
    const onMouseLeave = () => setIsHidden(true);
    const onMouseDown = () => setIsActive(true);
    const onMouseUp = () => setIsActive(false);

    const onMouseOver = (e: MouseEvent) => {
      const el = e.target as Element | null;
      if (!el) return;
      const interactive = el.closest(INTERACTIVE_SELECTOR);
      const textInput = el.closest("input, textarea, select, [contenteditable=true]");
      setIsHover(Boolean(interactive));
      setIsHidden(Boolean(textInput));
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseenter", onMouseEnter);
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseover", onMouseOver);

    if (!reduceMotion) {
      const tick = () => {
        // Smooth trailing for aura
        auraX.current += (targetX.current - auraX.current) * 0.15;
        auraY.current += (targetY.current - auraY.current) * 0.15;
        setAuraTransform(auraX.current, auraY.current);
        rafId.current = requestAnimationFrame(tick);
      };
      rafId.current = requestAnimationFrame(tick);
    }

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseenter", onMouseEnter);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseover", onMouseOver);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [isTouchDevice]);

  useEffect(() => {
    // Keep scale values in refs to be read inside rAF without re-rendering
    const coreScale = isHover ? 1.6 : isActive ? 0.95 : 1;
    const auraScale = isHover ? 1.8 : isActive ? 0.98 : 1;
    coreScaleRef.current = coreScale;
    auraScaleRef.current = auraScale;
  }, [isHover, isActive]);

  if (isTouchDevice) return null;

  const baseOpacity = isHidden ? 0 : 1;

  return (
    <>
      {/* Aura */}
      <div
        ref={auraRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 36,
          height: 36,
          borderRadius: "9999px",
          background: "hsl(var(--accent) / 0.18)",
          boxShadow: "0 0 40px hsl(var(--accent) / 0.25)",
          mixBlendMode: "screen",
          pointerEvents: "none",
          zIndex: 9998,
          opacity: baseOpacity,
          transition: "opacity 300ms ease",
          willChange: "transform, opacity",
        }}
      />
      {/* Core */}
      <div
        ref={cursorRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 12,
          height: 12,
          borderRadius: "9999px",
          background: "hsl(var(--accent) / 0.7)",
          border: "2px solid hsl(var(--accent))",
          boxShadow: "0 0 0 3px hsl(var(--accent) / 0.2)",
          pointerEvents: "none",
          zIndex: 9999,
          opacity: baseOpacity,
          transition: "opacity 200ms ease",
          willChange: "transform, opacity",
        }}
      />
    </>
  );
}

