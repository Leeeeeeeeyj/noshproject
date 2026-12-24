"use client";

import { useRef, useState } from "react";

const labels = {
  ko: ["리플렛 펼치기", "리플렛 접기", "안쪽 면", "바깥 면", "자갈치오지매 3단 리플렛"],
  en: ["Unfold brochure", "Fold brochure", "Inside", "Outside", "Jagalchi Ojimae trifold brochure"],
  tr: ["Broşürü aç", "Broşürü katla", "İç yüz", "Dış yüz", "Jagalchi Ojimae üç panelli broşür"],
  ar: ["افتح الكتيّب", "اطوِ الكتيّب", "الوجه الداخلي", "الوجه الخارجي", "كتيّب جاغالتشي أوجيماي ثلاثي الطيّات"],
};

export default function LeafletFold({ locale }) {
  const [open, setOpen] = useState(false);
  const [inside, setInside] = useState(true);
  const audio = useRef(null);
  const [unfold, fold, insideLabel, outsideLabel, title] = labels[locale];

  function toggle() {
    const paper = audio.current;
    paper.currentTime = 0;
    paper.volume = 0.68;
    void paper.play().catch(() => {});
    setOpen(!open);
  }

  return (
    <div className="leaflet-interactive" data-open={open}>
      <audio ref={audio} src="/audio/leaflet-paper.wav" preload="auto" />
      <button className="leaflet-fold-button" type="button" aria-label={open ? fold : unfold} aria-expanded={open} onClick={toggle}>
        <span className="leaflet-fold-stage" role="img" aria-label={title} dir="ltr"
          style={{ "--leaflet-face": inside ? "url('/image/leaflet-1.jpg')" : "url('/image/leaflet-2.jpg')" }}>
          <span className="leaflet-fold-panel leaflet-fold-left" />
          <span className="leaflet-fold-panel leaflet-fold-middle" />
          <span className="leaflet-fold-panel leaflet-fold-right" />
          <span className="leaflet-fold-cover" />
        </span>
        <span className="leaflet-fold-label">{open ? fold : unfold} <span aria-hidden="true">{open ? "→←" : "←→"}</span></span>
      </button>
      {open && <div className="leaflet-face-controls" role="group" aria-label={title}>
        <button type="button" className="filter" aria-pressed={inside} onClick={() => setInside(true)}>{insideLabel}</button>
        <button type="button" className="filter" aria-pressed={!inside} onClick={() => setInside(false)}>{outsideLabel}</button>
      </div>}
    </div>
  );
}
