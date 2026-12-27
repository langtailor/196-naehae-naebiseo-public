"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type VideoSources = readonly (readonly [src: string, type: string])[];

const videos = {
  wanted: {
    label: "시상식 장면 영상",
    poster: "https://media.langtailor.com/2026/12/project-showcase/e24702b103ab-wanted-poster-redacted.webp",
    sources: [
      ["https://media.langtailor.com/2026/12/project-showcase/f99c274772c0-wanted-redacted.webm", "video/webm"],
      ["https://media.langtailor.com/2026/12/project-showcase/e1e5aab0ae78-wanted-redacted.mp4", "video/mp4"],
    ],
  },
  kdt: {
    label: "프로젝트 수상 현장 영상",
    poster: "https://media.langtailor.com/2026/10/project-showcase/52410765a798-poster.webp",
    sources: [
      ["https://media.langtailor.com/2026/10/project-showcase/7c7efa5758e8-showcase.webm", "video/webm"],
      ["https://media.langtailor.com/2026/10/project-showcase/7318bb891f4e-showcase.mp4", "video/mp4"],
    ],
  },
} as const;

export function ShowcaseVideo({ event }: { event: keyof typeof videos }) {
  const { label, poster, sources } = videos[event];
  const { videoRef, playing, togglePlayback } = useVideoPlayback(sources);

  return (
    <figure aria-label={label} className="min-w-0">
      <video ref={videoRef} muted playsInline preload="none" width={720} height={412} poster={poster}
        aria-label={`${label} — 무음 영상`} className="block aspect-[720/412] w-full rounded-2xl object-contain" />
      <button type="button" onClick={togglePlayback} className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-xs text-primary">
        {playing ? <Pause aria-hidden size={14} /> : <Play aria-hidden size={14} />}
        {playing ? "영상 일시정지" : "영상 재생"}
      </button>
    </figure>
  );
}

function useVideoPlayback(sources: VideoSources) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const intent = useRef<"play" | "pause" | null>(null);
  const [playing, setPlaying] = useState(false);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused && !video.ended) {
      intent.current = "pause";
      video.pause();
      return;
    }
    intent.current = "play";
    loadSources(video, sources);
    video.currentTime = 0;
    // Call play during the click so browser user activation is still available.
    play(video);
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      const allowed = intent.current === "play" || (intent.current === null && !motion.matches);
      if (!visible || document.hidden || !allowed) {
        video.pause();
      } else if (video.paused && !video.ended) {
        loadSources(video, sources);
        play(video);
      }
    };
    const updatePlaying = () => setPlaying(!video.paused && !video.ended);
    const events = ["play", "pause", "ended", "error"];
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
      sync();
    }, { threshold: [0, 0.1] });

    events.forEach(event => video.addEventListener(event, updatePlaying));
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      events.forEach(event => video.removeEventListener(event, updatePlaying));
      video.pause();
    };
  }, [sources]);

  return { videoRef, playing, togglePlayback };
}

function loadSources(video: HTMLVideoElement, sources: VideoSources) {
  if (video.querySelector("source")) return;
  for (const [src, type] of sources) {
    const source = document.createElement("source");
    source.src = src;
    source.type = type;
    video.appendChild(source);
  }
  video.load();
}

function play(video: HTMLVideoElement) {
  void video.play().catch(() => { /* The poster and manual playback remain available. */ });
}
