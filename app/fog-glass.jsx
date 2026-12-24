"use client";

import { useEffect, useRef } from "react";

const INTRO_MS = 3000;
const WIPE_MS = 2140;
const FADE_START_MS = 1860;
const VISIT_KEY = "ojimae-fog-intro-circle-seen";

function makeBrush() {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 128;
  const ctx = sprite.getContext("2d");
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(0,0,0,1)");
  gradient.addColorStop(.45, "rgba(0,0,0,1)");
  gradient.addColorStop(.72, "rgba(0,0,0,.8)");
  gradient.addColorStop(1, "transparent");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  return sprite;
}

function wipePosition(progress, width, height) {
  const t = Math.min(1, Math.max(0, progress));
  const angle = .81 + t * Math.PI * 2.25;
  const drift = Math.sin(t * Math.PI * 5) * .026;
  const reach = .92 + Math.sin(t * Math.PI) * .11;
  return {
    x: width * (.5 + Math.cos(angle) * .29 * reach + drift),
    y: height * (.52 + Math.sin(angle) * .28 * reach - drift),
    rotation: 11 * Math.sin(angle - .2),
  };
}

export default function FogGlass() {
  const canvasRef = useRef(null);
  const gloveRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const glove = gloveRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const layer = document.createElement("canvas");
    const fog = layer.getContext("2d");
    if (!fog) return;
    const wipeBrush = makeBrush();
    let width, height, scale;
    let frame = 0;
    let lastWipeTime = 0;
    let running = false;
    let seenIntro = false;
    try { seenIntro = sessionStorage.getItem(VISIT_KEY) === "1"; } catch {}
    let introStarted = !seenIntro && !reducedMotion.matches ? performance.now() : null;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = layer.width = Math.round(width * scale);
      canvas.height = layer.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      fog.setTransform(scale, 0, 0, scale, 0, 0);
      fog.globalCompositeOperation = "source-over";
      const haze = fog.createLinearGradient(0, 0, width * .78, height);
      haze.addColorStop(0, "rgba(222,242,244,.88)");
      haze.addColorStop(.44, "rgba(235,247,245,.77)");
      haze.addColorStop(1, "rgba(188,223,228,.84)");
      fog.fillStyle = haze;
      fog.fillRect(0, 0, width, height);
      lastWipeTime = 0;
      schedule();
    }

    function eraseUntil(elapsed) {
      const end = Math.max(0, Math.min(WIPE_MS, elapsed));
      const radius = Math.max(65, Math.min(width, height) * .17);
      fog.globalCompositeOperation = "destination-out";
      const step = Math.min(6, WIPE_MS * radius / (36 * (width + height)));
      for (let time = lastWipeTime; time <= end; time += step) {
        const point = wipePosition(time / WIPE_MS, width, height);
        fog.drawImage(wipeBrush, point.x - radius, point.y - radius, radius * 2, radius * 2);
      }
      lastWipeTime = end;
    }

    function finishIntro() {
      introStarted = null;
      glove.hidden = true;
      canvas.dataset.intro = "complete";
      try { sessionStorage.setItem(VISIT_KEY, "1"); } catch {}
    }

    function draw(now) {
      running = false;
      ctx.clearRect(0, 0, width, height);
      if (reducedMotion.matches) {
        if (introStarted !== null) finishIntro();
        return;
      }
      if (introStarted !== null) {
        canvas.dataset.intro = "running";
        const elapsed = Math.max(0, now - introStarted);
        if (elapsed >= INTRO_MS) {
          finishIntro();
        } else {
          eraseUntil(elapsed);
          const remainder = Math.max(0, (elapsed - FADE_START_MS) / (INTRO_MS - FADE_START_MS));
          ctx.globalAlpha = (1 - remainder) ** 1.5;
          ctx.drawImage(layer, 0, 0, width, height);
          const point = wipePosition(elapsed / WIPE_MS, width, height);
          glove.hidden = elapsed > WIPE_MS + 240;
          glove.style.left = point.x + "px";
          glove.style.top = point.y + "px";
          const gloveFade = Math.max(0, 1 - Math.max(0, elapsed - WIPE_MS) / 240);
          glove.style.opacity = String(Math.min(1, elapsed / 120) * gloveFade);
          glove.style.transform = "translate(-43%, -39%) rotate(" + point.rotation + "deg)";
        }
      }
      ctx.globalAlpha = 1;
      if (introStarted !== null) schedule();
    }

    function schedule() {
      if (!running) {
        running = true;
        frame = requestAnimationFrame(draw);
      }
    }

    resize();
    window.addEventListener("resize", resize);
    reducedMotion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div className="fog-glass" aria-hidden="true">
      <canvas ref={canvasRef} className="fog-glass-canvas" />
      <img ref={gloveRef} className="fog-wipe-glove" src="/image/fog-wipe-glove.webp" alt="" fetchPriority="high" hidden />
    </div>
  );
}
