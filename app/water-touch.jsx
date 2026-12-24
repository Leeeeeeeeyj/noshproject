"use client";

import { useEffect, useRef } from "react";

export default function WaterTouch() {
  const layer = useRef(null);
  useEffect(() => {
    const surface = layer.current;
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const trail = new Set();
    let previous;

    function addDrop(className, x, y) {
      const drop = document.createElement("span");
      drop.className = className;
      drop.style.left = x + "px";
      drop.style.top = y + "px";
      drop.addEventListener("animationend", () => {
        trail.delete(drop);
        drop.remove();
      }, { once: true });
      surface.append(drop);
      return drop;
    }

    function splash(event) {
      if (!event.isPrimary || event.button !== 0 || reduceMotion.matches) return;
      addDrop("water-drop", event.clientX, event.clientY);
    }

    function move(event) {
      if (event.pointerType !== "mouse" || reduceMotion.matches) return;
      const now = performance.now();
      const x = event.clientX;
      const y = event.clientY;
      const recent = previous && now - previous.time < 160 ? previous : null;
      const distance = recent ? Math.hypot(x - recent.x, y - recent.y) : 18;
      if (distance < 14) return;

      const count = Math.min(18, Math.max(1, Math.ceil(distance / 21)));
      for (let index = 1; index <= count; index++) {
        const progress = index / count;
        const drop = addDrop(
          "water-trail-drop",
          recent ? recent.x + (x - recent.x) * progress : x,
          recent ? recent.y + (y - recent.y) * progress : y,
        );
        drop.style.setProperty("--drop-size", (5 + Math.random() * 7) + "px");
        drop.style.setProperty("--drop-drift", (Math.random() * 9 - 4.5) + "px");
        drop.style.setProperty("--drop-fall", (7 + Math.random() * 10) + "px");
        trail.add(drop);
        if (trail.size > 120) {
          const first = trail.values().next().value;
          trail.delete(first);
          first.remove();
        }
      }
      previous = { x, y, time: now };
    }

    window.addEventListener("pointerdown", splash, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", splash);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return <div ref={layer} className="water-surface" aria-hidden="true" />;
}
