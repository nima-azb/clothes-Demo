"use client";

import * as React from "react";
import { toPersianDigits } from "@/design-system";

const SESSION_KEY = "store-preloader-seen-v1";
const PLAYBACK_RATE = 2.3;
const FALLBACK_TIMEOUT_MS = 4500;
const ZOOM_PHASE_START = 0.62;
const FADE_PHASE_START = 0.68;

/**
 * Video-backed editorial jacket preloader.
 * Plays /videos/loading-example.mp4 at 2.3x speed (~3.3s total) once per
 * session or on hard reload, syncing the Persian 00 -> 100 counter to the
 * zipper opening and smoothly revealing the live site as the camera zooms in.
 */
export function JacketPreloader() {
  const [done, setDone] = React.useState(false);
  const [countText, setCountText] = React.useState(() => toPersianDigits("00"));

  const overlayRef = React.useRef<HTMLDivElement>(null);
  const videoWrapRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const counterRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const navEntry = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const isReload = navEntry?.type === "reload";
    const alreadySeen =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(SESSION_KEY) === "1";

    if (prefersReducedMotion || (alreadySeen && !isReload)) {
      const id = window.requestAnimationFrame(() => setDone(true));
      return () => window.cancelAnimationFrame(id);
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const video = videoRef.current;
    let rafId = 0;
    let lastShown = -1;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
      setDone(true);
    };

    const fallbackTimer = window.setTimeout(finish, FALLBACK_TIMEOUT_MS);

    if (video) {
      video.playbackRate = PLAYBACK_RATE;
      video.play().catch(() => {
        // Autoplay blocked — exit cleanly via short timeout
        window.setTimeout(finish, 300);
      });
    }

    const tick = () => {
      if (finished) return;

      if (video && video.duration > 0 && Number.isFinite(video.duration)) {
        const p = Math.min(1, video.currentTime / video.duration);

        // Counter completes right as the zipper finishes opening and zoom starts
        const countRatio = Math.min(1, p / ZOOM_PHASE_START);
        const easedCount = 1 - Math.pow(1 - countRatio, 2);
        const shownPct = Math.min(100, Math.round(easedCount * 100));

        if (shownPct !== lastShown) {
          lastShown = shownPct;
          setCountText(toPersianDigits(String(shownPct).padStart(2, "0")));
        }

        // Fade out counter cleanly as the zoom-in begins
        if (counterRef.current) {
          const counterAlpha =
            p < ZOOM_PHASE_START
              ? 1
              : Math.max(0, 1 - (p - ZOOM_PHASE_START) / 0.14);
          counterRef.current.style.opacity = `${counterAlpha}`;
          counterRef.current.style.transform = `translate3d(0, ${
            p >= ZOOM_PHASE_START ? (p - ZOOM_PHASE_START) * 90 : 0
          }px, 0)`;
        }

        // Subtle matching scale + crossfade into the website during the zoom-in frames
        if (p >= FADE_PHASE_START) {
          const fadeT = Math.min(
            1,
            (p - FADE_PHASE_START) / (1 - FADE_PHASE_START)
          );
          const smoothFade = fadeT * fadeT * (3 - 2 * fadeT);

          if (videoWrapRef.current) {
            const extraScale = 1 + smoothFade * 0.18;
            videoWrapRef.current.style.transform = `scale3d(${extraScale}, ${extraScale}, 1)`;
          }
          if (overlayRef.current) {
            overlayRef.current.style.opacity = `${1 - smoothFade}`;
          }
        }

        if (p >= 0.99 || video.ended) {
          finish();
          return;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      finished = true;
      window.clearTimeout(fallbackTimer);
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      dir="ltr"
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden bg-[#171918] flex items-center justify-center will-change-[opacity]"
    >
      {/* Full-bleed Jacket Zipper Video */}
      <div
        ref={videoWrapRef}
        className="relative w-full h-full flex items-center justify-center will-change-transform"
      >
        <video
          ref={videoRef}
          src="/videos/loading-example.mp4"
          muted
          playsInline
          autoPlay
          preload="auto"
          className="h-full w-full object-cover"
        />
        {/* Subtle bottom vignette so counter remains crisp */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
      </div>

      {/* Editorial Persian Counter & Store Signature */}
      <div
        ref={counterRef}
        className="absolute bottom-8 sm:bottom-12 inset-x-0 flex flex-col items-center will-change-[transform,opacity]"
      >
        <div className="flex items-baseline gap-3">
          <span
            dir="rtl"
            className="text-4xl sm:text-5xl font-light tabular-nums tracking-tight text-[#f6f3ee]"
          >
            {countText}
          </span>
          <span className="text-xs tracking-[0.22em] text-[#c8a46b] font-medium uppercase">
            استور · STORE ATELIER
          </span>
        </div>
      </div>
    </div>
  );
}
