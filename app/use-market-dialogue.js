"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const files = ["vendor-welcome", "teyze-question", "vendor-answer", "teyze-order"];

function notifySpeech(playing) {
  window.dispatchEvent(new CustomEvent("ojimae-dialogue", { detail: playing }));
}

export default function useMarketDialogue(story) {
  const player = useRef(null);
  const enabled = useRef(false);
  const current = useRef(-1);
  const [playing, setPlaying] = useState(-1);
  const [failed, setFailed] = useState(-1);

  const stop = useCallback(() => {
    player.current?.pause();
    setPlaying(-1);
    notifySpeech(false);
  }, []);

  const play = useCallback(async (index) => {
    const media = player.current;
    media.pause();
    current.current = index;
    setFailed(-1);
    media.src = "/audio/dialogue/" + files[index] + ".wav";
    try {
      await media.play();
    } catch (error) {
      if (error.name !== "AbortError" && current.current === index) setFailed(index);
    }
  }, []);

  useEffect(() => {
    const section = story.current;
    const beats = [...section.querySelectorAll(".market-beat")];
    const observer = new IntersectionObserver(() => {
      if (!enabled.current) return;
      const middle = window.innerHeight / 2;
      const index = beats.findIndex((beat) => {
        const bounds = beat.getBoundingClientRect();
        return bounds.top <= middle && bounds.bottom > middle;
      });
      if (index === -1) {
        if (current.current > -1) {
          current.current = -1;
          stop();
        }
      } else if (index !== current.current) {
        void play(index);
      }
    }, { rootMargin: "-49% 0px -49% 0px" });
    beats.forEach((beat) => observer.observe(beat));
    return () => {
      observer.disconnect();
      notifySpeech(false);
    };
  }, [story, play, stop]);

  function toggle(index) {
    if (playing === index) {
      enabled.current = false;
      stop();
    } else {
      enabled.current = true;
      void play(index);
    }
  }

  const audio = {
    ref: player,
    preload: "none",
    onPlaying: () => { setPlaying(current.current); notifySpeech(true); },
    onPause: () => { setPlaying(-1); notifySpeech(false); },
    onEnded: () => { setPlaying(-1); notifySpeech(false); },
    onError: () => { setFailed(current.current); setPlaying(-1); notifySpeech(false); },
  };

  return { audio, playing, failed, toggle };
}
