"use client";

import { useEffect, useRef } from "react";

const fronds = Array.from({ length: 15 }, (_, index) => ({
  "--left": (index * 47 % 101) + "%",
  "--height": (90 + index * 29 % 190) + "px",
  "--width": (19 + index * 13 % 38) + "px",
  "--delay": (index * 0.09) + "s",
  "--sway": (3 + index % 5) + "s",
  "--angle": ((index % 5) * 9 - 18) + "deg",
}));

function Ocean() {
  return (
    <div className="ocean" aria-hidden="true">
      <div className="ocean-water" />
      <div className="ocean-light" />
      <div className="ocean-particles" />
      <div className="ocean-bed">
        {fronds.map((style, index) => (
          <span className="ocean-sprout" key={index} style={style}><span /></span>
        ))}
      </div>
    </div>
  );
}



export default function Campaign({ t }) {
  const section = useRef(null);

  useEffect(() => {
    const element = section.current;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function update() {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (innerHeight - rect.top) / (innerHeight * .78)));
      const scale = reducedMotion.matches ? 1 : .88 + .33 * (1 - (1 - progress) ** 2);
      element.style.setProperty("--ensemble-zoom", String(scale));
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section id="campaign" className="campaign-ensemble" ref={section} aria-label={t("자갈치오지매 제품 캠페인")}>
      <Ocean />
      <div className="shell ensemble-inner">
        <p className="eyebrow">JAGALCHI OJIMAE</p>
        <img className="ensemble-group" src="/image/hanbok-group-hd.webp" alt={t("?????? ?? ???")} width="2172" height="724" loading="lazy" />
        <a className="button" href="#feature">{t("제품 둘러보기")} <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
