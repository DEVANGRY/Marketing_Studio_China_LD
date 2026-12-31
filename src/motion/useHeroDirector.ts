import { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_BEATS } from '../content/vi';

export interface UseHeroDirectorOptions {
  /** Controlled override from LP1 review bar to preview prefers-reduced-motion */
  forceReducedMotion?: boolean;
  /** Disable 1-shot autoplay (e.g. for deterministic static frame capture via ?static=1) */
  disableAutoplay?: boolean;
  /** Optional initial beat index (0..4) for deterministic preview/screenshots */
  initialBeat?: number;
}

const TOTAL_DURATION_MS = 8000;

function computeBeatIndex(elapsedMs: number): number {
  const sec = elapsedMs / 1000;
  for (let i = HERO_BEATS.length - 1; i >= 0; i -= 1) {
    if (sec >= HERO_BEATS[i].startSec) return i;
  }
  return 0;
}

/**
 * Deterministic 8-second Hero choreography engine:
 * - Single-shot playback (never loops infinitely while user is reading).
 * - Respects prefers-reduced-motion, hidden document tab, and explicit user pause.
 * - Updates smooth playhead position via CSS custom property (--hero-progress)
 *   on a DOM ref so frame-level ticks never re-render the React tree!
 */
export function useHeroDirector({
  forceReducedMotion = false,
  disableAutoplay = false,
  initialBeat,
}: UseHeroDirectorOptions = {}) {
  const [systemReducedMotion, setSystemReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const reducedMotion = forceReducedMotion || systemReducedMotion;

  const defaultBeat =
    typeof initialBeat === 'number' && initialBeat >= 0 && initialBeat < HERO_BEATS.length
      ? initialBeat
      : reducedMotion || disableAutoplay
        ? 4
        : 0;

  const [beatIndex, setBeatIndex] = useState<number>(defaultBeat);
  const [isPlaying, setIsPlaying] = useState<boolean>(
    !reducedMotion && !disableAutoplay && typeof initialBeat !== 'number'
  );
  const [hasCompleted, setHasCompleted] = useState<boolean>(
    reducedMotion || disableAutoplay || defaultBeat === 4
  );

  const stageRef = useRef<HTMLDivElement | null>(null);
  const elapsedRef = useRef<number>(HERO_BEATS[defaultBeat].startSec * 1000);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);
  const userPausedRef = useRef<boolean>(false);

  const syncProgressCssVar = useCallback((pct: number) => {
    if (stageRef.current) {
      stageRef.current.style.setProperty('--hero-progress', `${Math.max(0, Math.min(100, pct))}%`);
    }
  }, []);

  // Listen to OS prefers-reduced-motion changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setSystemReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // When reducedMotion flips ON, stop autoplay immediately and land cleanly on the poster state (beat 4)
  useEffect(() => {
    if (reducedMotion) {
      setIsPlaying(false);
      setBeatIndex(4);
      setHasCompleted(true);
      elapsedRef.current = TOTAL_DURATION_MS;
      syncProgressCssVar(100);
    }
  }, [reducedMotion, syncProgressCssVar]);

  // Pause automatically if browser tab becomes hidden; never resume if user manually paused
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        setIsPlaying(false);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Sync CSS var on initial mount / beat jumps
  useEffect(() => {
    syncProgressCssVar(HERO_BEATS[beatIndex].progressPct);
  }, [beatIndex, syncProgressCssVar]);

  // RAF loop (updates CSS custom property directly; only calls setBeatIndex when beat boundary crosses!)
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTsRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastTsRef.current === null) {
        lastTsRef.current = now;
      }
      const dt = Math.min(100, now - lastTsRef.current);
      lastTsRef.current = now;

      const nextElapsed = Math.min(TOTAL_DURATION_MS, elapsedRef.current + dt);
      elapsedRef.current = nextElapsed;

      const pct = (nextElapsed / TOTAL_DURATION_MS) * 100;
      syncProgressCssVar(pct);

      const nextBeat = computeBeatIndex(nextElapsed);
      setBeatIndex((prev) => (prev === nextBeat ? prev : nextBeat));

      if (nextElapsed >= TOTAL_DURATION_MS) {
        setIsPlaying(false);
        setHasCompleted(true);
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTsRef.current = null;
    };
  }, [isPlaying, syncProgressCssVar]);

  const togglePlay = useCallback(() => {
    setIsPlaying((currentlyPlaying) => {
      if (currentlyPlaying) {
        userPausedRef.current = true;
        return false;
      }
      userPausedRef.current = false;
      if (elapsedRef.current >= TOTAL_DURATION_MS) {
        elapsedRef.current = 0;
        setBeatIndex(0);
        setHasCompleted(false);
        syncProgressCssVar(0);
      }
      return true;
    });
  }, [syncProgressCssVar]);

  const replay = useCallback(() => {
    userPausedRef.current = false;
    elapsedRef.current = 0;
    setBeatIndex(0);
    setHasCompleted(false);
    syncProgressCssVar(0);
    setIsPlaying(true);
  }, [syncProgressCssVar]);

  const jumpToBeat = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(HERO_BEATS.length - 1, index));
      userPausedRef.current = true;
      setIsPlaying(false);
      setBeatIndex(clamped);
      setHasCompleted(clamped === HERO_BEATS.length - 1);
      elapsedRef.current = HERO_BEATS[clamped].startSec * 1000;
      syncProgressCssVar(HERO_BEATS[clamped].progressPct);
    },
    [syncProgressCssVar]
  );

  return {
    stageRef,
    beatIndex,
    currentBeat: HERO_BEATS[beatIndex],
    isPlaying,
    hasCompleted,
    reducedMotion,
    togglePlay,
    replay,
    jumpToBeat,
  };
}
