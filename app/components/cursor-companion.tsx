"use client";

import { useEffect, useRef } from "react";

export default function CursorCompanion() {
  const companionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!companionRef.current || reducedMotion.matches) {
      return;
    }

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    function moveCompanion(event: PointerEvent) {
      if (event.pointerType !== "mouse") {
        return;
      }

      pointerX = event.clientX;
      pointerY = event.clientY;

      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        const companion = companionRef.current;

        if (!companion) {
          return;
        }

        companion.style.setProperty("--cursor-x", `${pointerX}px`);
        companion.style.setProperty("--cursor-y", `${pointerY}px`);
        companion.dataset.visible = "true";
        frame = 0;
      });
    }

    function hideCompanion() {
      const companion = companionRef.current;

      if (companion) {
        companion.dataset.visible = "false";
      }
    }

    window.addEventListener("pointermove", moveCompanion, { passive: true });
    document.documentElement.addEventListener("pointerleave", hideCompanion);

    return () => {
      window.removeEventListener("pointermove", moveCompanion);
      document.documentElement.removeEventListener("pointerleave", hideCompanion);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="cursor-companion" ref={companionRef} aria-hidden="true">
      <span className="cursor-companion__halo" />
      <span className="cursor-companion__orbit">
        <span className="cursor-companion__satellite" />
      </span>
      <span className="cursor-companion__core" />
    </div>
  );
}
