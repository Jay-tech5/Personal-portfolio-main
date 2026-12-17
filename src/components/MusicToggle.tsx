import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const TRACK = "/attack-on-titan-theme.mp3";

let audio: HTMLAudioElement | null = null;

function getAudio() {
  if (!audio) {
    audio = new Audio(TRACK);
    audio.loop = true;
    audio.preload = "none";
  }
  return audio;
}

export function MusicToggle({
  dock = false,
  tabIndex = 0,
}: {
  dock?: boolean;
  tabIndex?: number;
}) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = getAudio();
    const sync = () => setPlaying(!element.paused);
    element.addEventListener("play", sync);
    element.addEventListener("pause", sync);
    sync();
    return () => {
      element.removeEventListener("play", sync);
      element.removeEventListener("pause", sync);
    };
  }, []);

  async function toggle() {
    const element = getAudio();
    if (!element.paused) {
      element.pause();
      return;
    }
    try {
      await element.play();
    } catch {
      setPlaying(false);
    }
  }

  const Icon = playing ? Pause : Play;

  return (
    <button
      type="button"
      tabIndex={tabIndex}
      aria-hidden={tabIndex < 0 ? true : undefined}
      aria-label={playing ? "Pause music" : "Play music"}
      aria-pressed={playing}
      data-music-toggle=""
      onClick={toggle}
      className={
        dock
          ? "theme-toggle inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#1a1a1a]/95 text-neutral-200 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md"
          : "theme-toggle intro-action inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
      }
    >
      <Icon aria-hidden className="h-4 w-4" />
    </button>
  );
}
