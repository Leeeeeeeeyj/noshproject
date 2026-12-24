"use client";

import { useEffect, useState } from "react";

const chapters = [
  ["intro", "처음"],
  ["campaign", "캠페인"],
  ["feature", "김스낵 선물세트"],
  ["products", "모든 제품"],
  ["leaflet", "리플렛"],
  ["story", "브랜드 이야기"],
];

export default function Chapters({ t }) {
  const [active, setActive] = useState("intro");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    }, { rootMargin: "-45% 0px -45% 0px" });

    for (const [id] of chapters) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="chapter-nav" aria-label={t("캠페인 섹션")}>
      {chapters.map(([id, label]) => (
        <a key={id} href={"#" + id} aria-label={t(label)} aria-current={active === id ? "location" : undefined}>
          <span aria-hidden="true">{t(label)}</span>
        </a>
      ))}
    </nav>
  );
}
