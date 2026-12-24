"use client";

import { useEffect, useRef, useState } from "react";

const labels = {
  ko: ["시장 소리 재생", "시장 소리 정지", "이 음원을 재생할 수 없습니다."],
  en: ["Play market sound", "Stop market sound", "This audio could not play."],
  tr: ["Pazar sesini oynat", "Pazar sesini durdur", "Bu ses oynatılamadı."],
  ar: ["شغّل أصوات السوق", "أوقف أصوات السوق", "تعذر تشغيل هذا الصوت."],
};

export default function MarketSound({ locale }) {
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [play, stop, error] = labels[locale];

  useEffect(() => {
    function duck(event) {
      if (player.current) player.current.volume = event.detail ? 0.16 : 0.48;
    }
    window.addEventListener("ojimae-dialogue", duck);
    return () => window.removeEventListener("ojimae-dialogue", duck);
  }, []);

  async function start() {
    setFailed(false);
    try {
      if (player.current.volume === 1) player.current.volume = 0.48;
      await player.current.play();
    } catch {
      setFailed(true);
    }
  }

  function toggle() {
    if (player.current.paused) {
      void start();
    } else {
      player.current.pause();
      player.current.currentTime = 0;
    }
  }

  return (
    <div className="market-audio-control">
      <audio ref={player} src="/audio/jagalchi-market.mp3" preload="none" loop
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setFailed(true); }} />
      <button type="button" onClick={toggle} aria-pressed={playing} className="market-audio-button">
        <span aria-hidden="true" className="market-audio-icon">{playing ? "■" : "▶"}</span>
        <span>{playing ? stop : play}</span>
      </button>
      {failed && <p className="market-audio-error" role="status">{error}</p>}
    </div>
  );
}
