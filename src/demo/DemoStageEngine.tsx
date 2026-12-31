import React, { useEffect, useRef, useState } from 'react';
import { Grid, Pause, Play, RotateCcw } from 'lucide-react';
import { FEEDBACK_GROUPS } from '../content/demo';

export interface DemoStageEngineProps {
  hookText: string;
  stageKicker: string;
  showTableFirst: boolean;
  playNonce: number;
  reducedMotion: boolean;
  onMeasureOverflow?: (overflows: boolean) => void;
}

const DEMO_DURATION_MS = 6000;

/**
 * Self-contained lazy-loaded 6-second interactive 9:16 stage for S04.
 * Runs 100% locally in browser, respects prefers-reduced-motion & hidden tabs,
 * and measures actual text height so long Vietnamese strings never silently clip.
 */
export const DemoStageEngine: React.FC<DemoStageEngineProps> = ({
  hookText,
  stageKicker,
  showTableFirst,
  playNonce,
  reducedMotion,
  onMeasureOverflow,
}) => {
  const [elapsedMs, setElapsedMs] = useState<number>(DEMO_DURATION_MS);
  const [playing, setPlaying] = useState<boolean>(false);
  const [showSafeZone, setShowSafeZone] = useState<boolean>(false);

  const hookHeadingRef = useRef<HTMLParagraphElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);

  // Measure actual rendered height of the user's hook inside the 9:16 safe area
  useEffect(() => {
    const el = hookHeadingRef.current;
    if (!el || !onMeasureOverflow) return;
    const isTooTall = el.scrollHeight > 118 || hookText.trim().length > 62;
    onMeasureOverflow(isTooTall);
  }, [hookText, onMeasureOverflow]);

  // Trigger clean playback from 0.0s whenever user clicks "Phát cảnh của tôi"
  useEffect(() => {
    if (playNonce === 0) return;
    if (reducedMotion) {
      setPlaying(false);
      setElapsedMs(DEMO_DURATION_MS);
      return;
    }
    setElapsedMs(0);
    setPlaying(true);
  }, [playNonce, reducedMotion]);

  // Pause cleanly when tab hides
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    if (!playing) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTsRef.current = null;
      return;
    }

    const step = (now: number) => {
      if (lastTsRef.current === null) lastTsRef.current = now;
      const dt = Math.min(100, now - lastTsRef.current);
      lastTsRef.current = now;
      setElapsedMs((prev) => {
        const next = Math.min(DEMO_DURATION_MS, prev + dt);
        if (next >= DEMO_DURATION_MS) {
          setPlaying(false);
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTsRef.current = null;
    };
  }, [playing]);

  const sec = elapsedMs / 1000;
  const pct = (elapsedMs / DEMO_DURATION_MS) * 100;
  const hookVisible = reducedMotion || sec >= 0.45 || !playing;
  const tableVisible = reducedMotion || showTableFirst || sec >= 2.2 || !playing;
  const displayHook = hookText.trim() || 'Bạn vẫn chép từng phản hồi?';

  const handleTogglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (elapsedMs >= DEMO_DURATION_MS) {
      setElapsedMs(0);
    }
    setPlaying(true);
  };

  return (
    <div className="demo-stage-col">
      <div className="demo-phone-wrap">
        <span className="bracket bracket--tl" aria-hidden="true" />
        <span className="bracket bracket--tr" aria-hidden="true" />
        <span className="bracket bracket--bl" aria-hidden="true" />
        <span className="bracket bracket--br" aria-hidden="true" />

        <div className="demo-phone" aria-label="Khung xem trước hoạt cảnh dọc 9:16 của bạn">
          {showSafeZone ? (
            <div className="demo-safe-zone" aria-hidden="true">
              <div className="demo-safe-zone__top" />
              <div className="demo-safe-zone__bottom" />
              <div className="demo-safe-zone__right" />
            </div>
          ) : null}

          <div className="vertical-stage__top">
            <span className="vertical-stage__pill">9:16 · DEMO MẪU</span>
            <span className="tabular">00:0{sec.toFixed(1)}</span>
          </div>

          <div className="vertical-stage__body" style={{ zIndex: 2 }}>
            {showTableFirst ? (
              <>
                <div className="vertical-stage__kicker">{stageKicker}</div>
                <div className="vertical-stage__table">
                  {FEEDBACK_GROUPS.map((row) => (
                    <div
                      key={row.customer}
                      className={`feedback-row ${
                        tableVisible ? 'feedback-row--highlight' : 'feedback-row--dim'
                      }`}
                    >
                      <span className="feedback-row__text">{row.snippet}</span>
                      <span className={`feedback-tag feedback-tag--${row.tone}`}>{row.tag}</span>
                    </div>
                  ))}
                </div>
                <p
                  ref={hookHeadingRef}
                  className="vertical-stage__hook"
                  style={{
                    fontSize: displayHook.length > 48 ? 19 : 22,
                    opacity: hookVisible ? 1 : 0.25,
                    transform: hookVisible ? 'translateY(0)' : 'translateY(10px)',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayHook}
                </p>
              </>
            ) : (
              <>
                <div className="vertical-stage__kicker">{stageKicker}</div>
                <p
                  ref={hookHeadingRef}
                  className="vertical-stage__hook"
                  style={{
                    fontSize: displayHook.length > 48 ? 19 : 24,
                    opacity: hookVisible ? 1 : 0.25,
                    transform: hookVisible ? 'translateY(0)' : 'translateY(10px)',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayHook}
                </p>
                <div className="vertical-stage__table">
                  {FEEDBACK_GROUPS.map((row, idx) => (
                    <div
                      key={row.customer}
                      className={`feedback-row ${
                        tableVisible ? 'feedback-row--highlight' : 'feedback-row--dim'
                      }`}
                      style={{
                        transitionDelay: reducedMotion ? '0ms' : `${idx * 70}ms`,
                      }}
                    >
                      <span className="feedback-row__text">{row.snippet}</span>
                      <span className={`feedback-tag feedback-tag--${row.tone}`}>{row.tag}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="vertical-stage__footer">
            <span className="vertical-stage__human">Cảnh tiếp theo: Bạn quay thật</span>
            <span className="tabular">6,0s</span>
          </div>
        </div>
      </div>

      {/* Progress bar & controls */}
      <div className="demo-progress-bar" aria-hidden="true">
        <div className="demo-progress-bar__fill" style={{ width: `${pct}%` }} />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
        <button type="button" className="ctrl-btn-a" onClick={handleTogglePlay}>
          {playing ? (
            <>
              <Pause size={14} aria-hidden="true" />
              Tạm dừng
            </>
          ) : (
            <>
              <Play size={14} aria-hidden="true" />
              {elapsedMs >= DEMO_DURATION_MS ? 'Phát lại' : 'Phát'}
            </>
          )}
        </button>
        <button
          type="button"
          className="ctrl-btn-a"
          onClick={() => {
            setElapsedMs(0);
            setPlaying(true);
          }}
          aria-label="Phát lại cảnh demo từ đầu"
        >
          <RotateCcw size={14} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="ctrl-btn-a"
          aria-pressed={showSafeZone}
          onClick={() => setShowSafeZone((s) => !s)}
          style={
            showSafeZone
              ? { borderColor: 'var(--a-amber)', color: 'var(--a-amber)' }
              : undefined
          }
        >
          <Grid size={14} aria-hidden="true" />
          Khung an toàn 9:16
        </button>
      </div>
    </div>
  );
};

export default DemoStageEngine;
