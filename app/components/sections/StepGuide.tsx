"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import { siteConfig } from "@/app/lib/site";
import { useReducedMotion } from "@/app/lib/useReducedMotion";
import Reveal from "@/app/components/ui/Reveal";
import Highlight from "@/app/components/ui/Highlight";

/*
 * "Start billing in four steps": step list on the left, a phone with one
 * short video per step on the right. The videos play one after another as a
 * single 52-second walkthrough with YouTube-style controls (seek bar split by
 * step, play/pause, next, sound, time, full screen).
 *
 * - Plays muted while on screen, pauses when scrolled away or the tab is hidden.
 * - Clicking a step jumps to its video; when a video ends the next step starts,
 *   and after step 4 it goes back to step 1.
 * - Mouse: controls show on hover, click the video to pause. Touch: tap to show.
 *   Keys (player focused): K / Space, M, F, left/right arrows.
 * - Users who prefer reduced motion start paused.
 * Files: public/videos/steps/*.mp4, posters in public/images/steps/*.jpg
 * Background: public/images/steps/shop-bg.jpg, "Inside of a grocery store in
 * West Bengal" by Billjones94 (Wikimedia Commons, CC BY-SA 4.0). The licence
 * needs the credit line shown on the panel; drop it if you swap in your own photo.
 */

const STEPS = [
  {
    slug: "step-01-download-app",
    title: "Download the app",
    text: `Find ${siteConfig.name} on Google Play and get started.`,
    duration: 10, // seconds, must match the video file
  },
  {
    slug: "step-02-business-products",
    title: "Add business & products",
    text: "Set up your business details and create your product catalogue.",
    duration: 18,
  },
  {
    slug: "step-03-create-bill",
    title: "Make the bill",
    text: "Select products, apply discounts and create a bill in a few taps.",
    duration: 14,
  },
  {
    slug: "step-04-send-print",
    title: "Send or print",
    text: "Share invoices on WhatsApp or print using a supported POS printer.",
    duration: 10,
  },
];

// Where each step starts on the combined timeline, and the total length
const START = STEPS.map((_, i) => STEPS.slice(0, i).reduce((sum, s) => sum + s.duration, 0));
const TOTAL = START[STEPS.length - 1] + STEPS[STEPS.length - 1].duration;
const HIDE_CONTROLS_AFTER = 2500; // ms

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

const controlButton =
  "grid size-7 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white";

// For browser values that never change (the server always sees `false`)
const noSubscribe = () => () => {};

function PlayIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PauseIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
      <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
    </svg>
  );
}

export default function StepGuide() {
  const playerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // Read inside timers and pointer handlers, so kept in refs as well as state
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);

  const [index, setIndex] = useState(0); // current step
  const [time, setTime] = useState(0); // position on the combined timeline (s)
  // null until the user presses play/pause: reduced-motion users start paused
  const [pauseChoice, setPauseChoice] = useState<boolean | null>(null);
  const reducedMotion = useReducedMotion();
  const userPaused = pauseChoice ?? reducedMotion;
  const canFullscreen = useSyncExternalStore(noSubscribe, () => document.fullscreenEnabled, () => false);
  const [sound, setSound] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const [controlsShown, setControlsShown] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Controls stay up while paused
  const controlsVisible = controlsShown || userPaused;

  function setUserPaused(paused: boolean) {
    pausedRef.current = paused;
    setPauseChoice(paused);
  }

  useEffect(() => {
    pausedRef.current = userPaused;
  }, [userPaused]);

  function hideControls(force = false) {
    clearTimeout(hideTimer.current);
    if (!force) {
      if (pausedRef.current || draggingRef.current) return;
      if (controlsRef.current?.querySelector(":focus-visible")) return;
    }
    setControlsShown(false);
  }

  function showControls() {
    clearTimeout(hideTimer.current);
    setControlsShown(true);
    if (!pausedRef.current && !draggingRef.current) {
      hideTimer.current = setTimeout(() => hideControls(), HIDE_CONTROLS_AFTER);
    }
  }

  // Switch to step `i`, starting `at` seconds into its video
  function goTo(i: number, at = 0) {
    videoRefs.current.forEach((v, n) => {
      if (v && n !== i) v.pause();
    });
    const video = videoRefs.current[i];
    if (video) video.currentTime = at; // before metadata loads this sets the start position
    setIndex(i);
    setTime(START[i] + at);
  }

  function seekTo(t: number) {
    t = Math.min(TOTAL - 0.1, Math.max(0, t));
    let i = STEPS.length - 1;
    while (START[i] > t) i--;
    if (i === index) {
      const video = videoRefs.current[i];
      if (video) video.currentTime = t - START[i];
      setTime(t);
    } else {
      goTo(i, t - START[i]);
    }
  }

  function currentTime() {
    return START[index] + (videoRefs.current[index]?.currentTime ?? 0);
  }

  function togglePlay() {
    setUserPaused(!pausedRef.current);
    showControls();
  }

  function toggleSound() {
    setSound((s) => !s);
    showControls();
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else playerRef.current?.requestFullscreen();
  }

  function playStep(i: number) {
    setUserPaused(false);
    goTo(i);
  }

  // One place that decides whether the current video should be playing
  useEffect(() => {
    const video = videoRefs.current[index];
    if (!video) return;
    let stale = false;
    video.muted = !sound;
    if (inView && !userPaused && !pageHidden) {
      video.play().catch((err: DOMException) => {
        if (stale || err.name !== "NotAllowedError") return;
        // Autoplay blocked: drop sound first, then fall back to paused
        if (sound) setSound(false);
        else setUserPaused(true);
      });
    } else {
      video.pause();
    }
    return () => {
      stale = true;
    };
  }, [index, inView, userPaused, sound, pageHidden]);

  // Move the progress bar smoothly while the video plays
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      const video = videoRefs.current[index];
      if (video && !draggingRef.current) setTime(START[index] + video.currentTime);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, index]);

  // Browser state: tab visibility, full screen, on screen
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onVisibility = () => setPageHidden(document.hidden);
    const onFullscreen = () => setIsFullscreen(document.fullscreenElement === player);
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("fullscreenchange", onFullscreen);

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting || document.fullscreenElement === player),
      { threshold: 0.25 }
    );
    observer.observe(player);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("fullscreenchange", onFullscreen);
      clearTimeout(hideTimer.current);
    };
  }, []);

  // Mouse: click toggles play. Touch: tap shows or hides the controls.
  function onVideoPointerUp(e: PointerEvent<HTMLVideoElement>) {
    if (e.pointerType === "mouse") {
      if (e.button === 0) togglePlay();
    } else if (controlsVisible) {
      hideControls(true);
    } else {
      showControls();
    }
  }

  function onVideoDoubleClick() {
    // The two clicks already toggled play twice, so playback is unchanged
    if (canFullscreen) toggleFullscreen();
  }

  function seekFromPointer(e: PointerEvent) {
    const track = trackRef.current;
    if (!track) return;
    const r = track.getBoundingClientRect();
    seekTo(((e.clientX - r.left) / r.width) * TOTAL);
  }

  function onSeekStart(e: PointerEvent<HTMLDivElement>) {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    seekFromPointer(e);
    showControls();
  }

  function onSeekEnd() {
    draggingRef.current = false;
    showControls();
  }

  function onPlayerKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const onButton = (e.target as HTMLElement).tagName === "BUTTON";
    const key = e.key.toLowerCase();
    if (key === "k" || (key === " " && !onButton)) togglePlay();
    else if (key === "m") toggleSound();
    else if (key === "f" && canFullscreen) toggleFullscreen();
    else if (key === "arrowright") seekTo(currentTime() + 5);
    else if (key === "arrowleft") seekTo(currentTime() - 5);
    else return;
    e.preventDefault();
    showControls();
  }

  return (
    <section id="get-started" className="bg-white px-5 py-16 lg:py-24" aria-labelledby="steps-title">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
        {/* Left: steps */}
        <div>
          {/* Heading: same style as Why Choose Us */}
          <Reveal className="mb-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">How it works</p>
            <h2 id="steps-title" className="mt-6 text-3xl font-bold tracking-tight text-balance text-zinc-900 sm:text-5xl">
              Start billing in{" "}
              <Highlight>four steps</Highlight>
            </h2>
            <p className="mt-6 text-lg text-balance text-zinc-600">
              Install the app, add your products, and send your first bill in minutes. Watch how it works.
            </p>
          </Reveal>

          <ol className="space-y-2">
            {STEPS.map((step, i) => (
              <li key={step.slug} className="relative">
                <button
                  type="button"
                  onClick={() => playStep(i)}
                  aria-current={i === index ? "step" : undefined}
                  className="group relative flex w-full cursor-pointer gap-5 rounded-[14px] border border-transparent p-4 text-left transition-colors hover:bg-[#F6F6F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-[current=step]:border-[#F5CBB6] aria-[current=step]:bg-[#FFF4EC] aria-[current=step]:shadow-[0_6px_20px_rgba(0,0,0,0.05)]"
                >
                  <span
                    className={`relative z-10 grid size-7 shrink-0 place-items-center rounded-full border text-sm font-bold ${
                      i <= index ? "border-primary bg-primary text-white" : "border-[#D9D9D9] bg-white text-[#626262]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  {/* Line down to the next number once this step is done */}
                  {i < index && (
                    <span aria-hidden="true" className="absolute top-[50px] bottom-2 left-[29px] w-0.5 rounded-full bg-primary" />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-semibold text-[#171717] lg:text-lg">{step.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-[#626262] max-md:hidden max-md:group-aria-[current=step]:block">
                      {step.text}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <a
            href={siteConfig.appDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-lg font-semibold text-white transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-5-5m5 5l5-5" className="motion-safe:animate-arrow-drop" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 20h14" />
            </svg>
            Download App
          </a>
        </div>

        {/* Right: phone with the walkthrough videos */}
        <div
          className="relative isolate overflow-hidden rounded-3xl p-5 lg:p-7"
          onPointerMove={(e) => e.pointerType === "mouse" && showControls()}
          onMouseLeave={() => hideControls()}
        >
          {/* Blurred shop photo behind the phone (scaled up so the blur has no soft edges) */}
          <Image
            src="/images/steps/shop-bg.jpg"
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="-z-10 scale-110 object-cover blur-md"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/15" />

          <div className="mx-auto w-full max-w-[clamp(240px,calc((100svh-150px)*0.45),280px)]">
            <div className="rounded-[40px] bg-[#1B1B1B] p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
              <div
                ref={playerRef}
                tabIndex={-1}
                onKeyDown={onPlayerKeyDown}
                className={`relative aspect-[720/1600] overflow-hidden rounded-[30px] select-none ${
                  isFullscreen ? "bg-black" : "bg-white"
                }`}
              >
                {STEPS.map((step, i) => (
                  <video
                    key={step.slug}
                    ref={(el) => {
                      videoRefs.current[i] = el;
                    }}
                    muted
                    playsInline
                    preload={i === index || i === (index + 1) % STEPS.length ? "auto" : "metadata"}
                    poster={`/images/steps/${step.slug}.jpg`}
                    aria-label={step.title}
                    onEnded={() => i === index && goTo((i + 1) % STEPS.length)}
                    onPlaying={() => i === index && setPlaying(true)}
                    onPause={() => i === index && setPlaying(false)}
                    onSeeked={(e) => i === index && !draggingRef.current && setTime(START[i] + e.currentTarget.currentTime)}
                    onPointerUp={onVideoPointerUp}
                    onDoubleClick={onVideoDoubleClick}
                    className={`absolute inset-0 h-full w-full ${isFullscreen ? "object-contain" : "object-cover"} ${
                      i === index ? "" : "invisible"
                    }`}
                  >
                    <source src={`/videos/steps/${step.slug}.mp4`} type="video/mp4" />
                  </video>
                ))}

                {/* Controls */}
                <div
                  ref={controlsRef}
                  onFocus={showControls}
                  className={`pointer-events-none absolute inset-0 z-10 text-white transition-opacity duration-200 motion-reduce:transition-none ${
                    controlsVisible ? "visible opacity-100" : "invisible opacity-0"
                  }`}
                >
                  {/* Big centre button, touch screens only */}
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={userPaused ? "Play" : "Pause"}
                    className="pointer-events-auto absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/60 pointer-fine:hidden focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {userPaused ? <PlayIcon className="size-8" /> : <PauseIcon className="size-8" />}
                  </button>

                  <div className="pointer-events-auto absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/70 to-transparent px-3 pt-10 pb-3">
                    {/* Seek bar, one segment per step */}
                    <div
                      role="slider"
                      tabIndex={0}
                      aria-label="Seek"
                      aria-valuemin={0}
                      aria-valuemax={TOTAL}
                      aria-valuenow={Math.floor(time)}
                      aria-valuetext={`${clock(time)} of ${clock(TOTAL)}`}
                      onPointerDown={onSeekStart}
                      onPointerMove={(e) => draggingRef.current && seekFromPointer(e)}
                      onPointerUp={onSeekEnd}
                      onPointerCancel={onSeekEnd}
                      className="group/seek flex h-5 cursor-pointer touch-none items-center px-1"
                    >
                      <div ref={trackRef} className="relative flex h-1 w-full gap-0.5 group-hover/seek:h-1.5">
                        {STEPS.map((step, i) => (
                          <span key={step.slug} className="relative h-full overflow-hidden bg-white/35" style={{ flex: step.duration }}>
                            <span
                              className="block h-full bg-primary"
                              style={{ width: `${clamp01((time - START[i]) / step.duration) * 100}%` }}
                            />
                          </span>
                        ))}
                        <span
                          className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
                          style={{ left: `${(time / TOTAL) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center">
                      <button type="button" onClick={togglePlay} aria-label={userPaused ? "Play" : "Pause"} className={controlButton}>
                        {userPaused ? <PlayIcon className="size-5" /> : <PauseIcon className="size-5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playStep((index + 1) % STEPS.length);
                          showControls();
                        }}
                        aria-label="Next step"
                        className={controlButton}
                      >
                        <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                          <path d="M6 6l8.5 6L6 18zM16 6h2v12h-2z" />
                        </svg>
                      </button>
                      <button type="button" onClick={toggleSound} aria-label={sound ? "Mute" : "Unmute"} className={controlButton}>
                        <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                          {sound ? (
                            <path d="M4 9v6h4l5 5V4L8 9zm11.5-1v8a5 5 0 0 0 0-8z" />
                          ) : (
                            <path d="M4 9v6h4l5 5V4L8 9zm12.6 3 3-3-1.1-1.1-3 3-3-3v2.2l1.9 1.9-1.9 1.9v2.2l3-3 3 3 1.1-1.1z" />
                          )}
                        </svg>
                      </button>
                      <span className="ml-1 text-[10px] font-medium whitespace-nowrap tabular-nums">
                        {clock(time)} / {clock(TOTAL)}
                      </span>
                      {canFullscreen && (
                        <button
                          type="button"
                          onClick={toggleFullscreen}
                          aria-label={isFullscreen ? "Exit full screen" : "Full screen"}
                          className={`${controlButton} ml-auto`}
                        >
                          <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                            <path d="M5 5h5v2H7v3H5zm9 0h5v5h-2V7h-3zM5 14h2v3h3v2H5zm12 0h2v5h-5v-2h3z" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

         
        </div>
      </div>
    </section>
  );
}
