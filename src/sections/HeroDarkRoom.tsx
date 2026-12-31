import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  Menu,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import {
  FEEDBACK_GROUPS,
  HOOK_PRESETS,
  SOURCE_FILM_FRAMES,
  SOURCE_QUOTE_SAMPLE,
} from '../content/demo';
import {
  BRAND_NAME,
  HERO_BEATS,
  HERO_COPY,
  NAV_LINKS,
  type HeadlineVariant,
} from '../content/vi';
import { useHeroDirector } from '../motion/useHeroDirector';
import { HeroLight } from '../motion/HeroLight';

export interface HeroPrototypeProps {
  headlineVariant: HeadlineVariant;
  forceReducedMotion: boolean;
  disableAutoplay: boolean;
  initialBeat?: number;
  /** When true, sticky S00 Navigation is rendered outside HeroDarkRoom */
  hideBuiltInNav?: boolean;
  /** Optional synced hook sentence from S04 Interactive Demo */
  syncedHookText?: string;
  /** Optional callback to jump smoothly to S04 #demo section */
  onJumpToDemo?: () => void;
  /** Optional callback to jump smoothly to S02 #quy-trinh section */
  onJumpToStory?: () => void;
  /** Optional ref attached to primary CTA for sticky nav reveal observer */
  ctaRef?: React.RefObject<HTMLButtonElement>;
}

const MAX_RECOMMENDED_CHARS = 52;

export const HeroDarkRoom: React.FC<HeroPrototypeProps> = ({
  headlineVariant,
  forceReducedMotion,
  disableAutoplay,
  initialBeat,
  hideBuiltInNav = false,
  syncedHookText,
  onJumpToDemo,
  onJumpToStory,
  ctaRef,
}) => {
  const copy = HERO_COPY[headlineVariant];
  const director = useHeroDirector({
    forceReducedMotion,
    disableAutoplay,
    initialBeat,
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [quickEditOpen, setQuickEditOpen] = useState(false);
  const [activePresetId, setActivePresetId] = useState<string>(HOOK_PRESETS[0].id);
  const [hookText, setHookText] = useState<string>(HOOK_PRESETS[0].hookText);
  const [isComposing, setIsComposing] = useState(false);
  const [stageHookText, setStageHookText] = useState<string>(HOOK_PRESETS[0].hookText);

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const editInputRef = useRef<HTMLInputElement>(null);

  // Escape closes mobile menu and restores focus
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Debounced live hook update respecting Vietnamese IME composition
  useEffect(() => {
    if (isComposing) return;
    const id = window.setTimeout(() => {
      setStageHookText(hookText.trim() || HOOK_PRESETS[0].hookText);
    }, 120);
    return () => window.clearTimeout(id);
  }, [hookText, isComposing]);

  // Sync external S04 demo hook edits into Hero stage smoothly
  useEffect(() => {
    if (syncedHookText && syncedHookText.trim()) {
      setStageHookText(syncedHookText.trim());
      setHookText(syncedHookText.trim());
    }
  }, [syncedHookText]);

  const activePreset = HOOK_PRESETS.find((p) => p.id === activePresetId) ?? HOOK_PRESETS[0];
  const showTableExpanded = director.beatIndex >= 3 || activePreset.showTableFirst;
  const showRewrittenHook = director.beatIndex >= 2;
  const charCount = hookText.trim().length;

  const handleOpenQuickEdit = () => {
    if (onJumpToDemo) {
      onJumpToDemo();
      return;
    }
    setQuickEditOpen(true);
    director.jumpToBeat(3);
    window.setTimeout(() => editInputRef.current?.focus(), 20);
  };

  const handleSelectPreset = (presetId: string) => {
    const found = HOOK_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePresetId(found.id);
    setHookText(found.hookText);
    setStageHookText(found.hookText);
    director.jumpToBeat(3);
  };

  return (
    <div className="hero-a-shell" ref={shellRef}
      data-light={director.reducedMotion ? 'still' : director.isPlaying ? 'playing' : 'idle'}>
      <HeroLight shell={shellRef} reduced={director.reducedMotion} />
      {!hideBuiltInNav ? (
        <a className="skip-link" href="#noi-dung-chinh">
          Bỏ qua thanh điều hướng
        </a>
      ) : null}

      {/* S00 · Built-in Nav when rendered standalone */}
      {!hideBuiltInNav ? (
        <>
          <header className="hero-a-nav">
            <div className="hero-a-container hero-a-nav__inner">
              <a href="#top" className="wordmark">
                <span className="wordmark__mark" aria-hidden="true" />
                <span>{BRAND_NAME}</span>
              </a>

              <nav className="hero-a-nav__links" aria-label="Điều hướng chính">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      if (link.href === '#demo') {
                        e.preventDefault();
                        handleOpenQuickEdit();
                      }
                    }}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="hero-a-nav__status">
                <span className="hero-a-nav__dot" aria-hidden="true" />
                <span className="tabular">HƯỚNG A · BÀN DỰNG</span>
              </div>

              <button
                ref={menuBtnRef}
                type="button"
                className="hero-a-menu-btn"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu-a"
                aria-label={menuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
                onClick={() => setMenuOpen((o) => !o)}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </header>

          {menuOpen ? (
            <nav id="mobile-menu-a" className="mobile-menu-a" aria-label="Menu di động">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    setMenuOpen(false);
                    if (link.href === '#demo') {
                      e.preventDefault();
                      handleOpenQuickEdit();
                    }
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          ) : null}
        </>
      ) : null}

      {/* S01 · Asymmetric 12-Column Cutting-Room Hero */}
      <section
        id={hideBuiltInNav ? undefined : 'noi-dung-chinh'}
        aria-label="Giới thiệu Marketing Agent"
        className="hero-a-main"
      >
        <div className="hero-a-container">
          <div className="hero-a-grid">
            {/* Left 5 Columns: Promise + Single Mint CTA + Inline Quick-Try */}
            <div>
              <div className="hero-a-eyebrow">
                <span className="tabular">{director.currentBeat.timecode}</span>
                <span className="hero-a-eyebrow__sep" aria-hidden="true">
                  /
                </span>
                <span className="hero-a-eyebrow__sub">
                  {director.currentBeat.shortLabel} · Kịch bản dọc 9:16
                </span>
              </div>

              <h1 className="hero-a-h1">
                <span>{copy.line1}</span>
                {' '}
                <span className="hero-a-h1__accent">{copy.line2}</span>
              </h1>

              <p className="hero-a-sub">{copy.subcopy}</p>

              <div className="hero-a-actions">
                <button
                  ref={ctaRef}
                  type="button"
                  className="btn-a-primary"
                  onClick={handleOpenQuickEdit}
                >
                  <Sparkles size={16} aria-hidden="true" />
                  {copy.primaryCta}
                </button>
                <a
                  href="#quy-trinh"
                  className="btn-a-secondary"
                  onClick={(e) => {
                    if (onJumpToStory) {
                      e.preventDefault();
                      onJumpToStory();
                    } else {
                      e.preventDefault();
                      director.replay();
                    }
                  }}
                >
                  {copy.secondaryCta}
                  <ArrowDown size={15} aria-hidden="true" />
                </a>
              </div>

              <p className="hero-a-honesty">{copy.honestyNote}</p>

              {quickEditOpen ? (
                <section
                  id="demo"
                  aria-label="Thử sửa câu mở đầu trực tiếp trên Hero"
                  className="hero-a-quick-edit"
                >
                  <div className="hero-a-quick-edit__top">
                    <span>Thử đổi câu mở đầu (cập nhật ngay khung 9:16)</span>
                    <button
                      type="button"
                      className="preset-pill-a"
                      onClick={() => handleSelectPreset(HOOK_PRESETS[0].id)}
                    >
                      Đặt lại
                    </button>
                  </div>

                  <div className="hero-a-quick-edit__presets" role="group" aria-label="Mẫu câu mở đầu">
                    {HOOK_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        className="preset-pill-a"
                        aria-pressed={activePresetId === preset.id}
                        onClick={() => handleSelectPreset(preset.id)}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <label>
                    <span className="skip-link">Câu mở đầu của bạn</span>
                    <input
                      ref={editInputRef}
                      type="text"
                      spellCheck={false}
                      value={hookText}
                      onCompositionStart={() => setIsComposing(true)}
                      onCompositionEnd={(e) => {
                        setIsComposing(false);
                        setHookText(e.currentTarget.value);
                      }}
                      onChange={(e) => setHookText(e.target.value)}
                      placeholder="Nhập câu mở đầu tiếng Việt của bạn…"
                      className="hero-a-quick-edit__input"
                    />
                  </label>

                  <div className="hero-a-quick-edit__meta">
                    <span className="tabular">
                      {charCount} ký tự
                      {charCount > MAX_RECOMMENDED_CHARS
                        ? ' · Hơi dài cho khung 9:16 (không tự cắt chữ)'
                        : ' · Vừa vùng an toàn 9:16'}
                    </span>
                    <button
                      type="button"
                      className="preset-pill-a"
                      onClick={() => director.replay()}
                    >
                      Phát cảnh của tôi
                    </button>
                  </div>
                </section>
              ) : null}
            </div>

            {/* Right 7 Columns: Signature Cutting-Room Spatial Artifact */}
            <div ref={director.stageRef} className="cutting-stage">
              <div className="cutting-stage__canvas">
                {/* Layer 1: Horizontal Filmstrip Behind Frame */}
                <div className="filmstrip-track" aria-label="Dải khung hình nguồn tham khảo">
                  <div className="filmstrip-track__header">
                    <span>NGUỒN MẪU · 00:00 → 00:08</span>
                    <span className="tabular">{director.currentBeat.timecode}</span>
                  </div>
                  <div className="filmstrip-frames">
                    {SOURCE_FILM_FRAMES.map((frame) => {
                      const active = frame.activeAtBeats.includes(director.beatIndex);
                      return (
                        <div
                          key={frame.id}
                          className={`film-frame ${active ? 'film-frame--active' : ''}`}
                        >
                          <span className="film-frame__tc tabular">{frame.timecode}</span>
                          <div>
                            <div className="film-frame__title">{frame.label}</div>
                            <div className="film-frame__sub">{frame.detail}</div>
                          </div>
                        </div>
                      );
                    })}
                    <div className="filmstrip-playhead" aria-hidden="true" />
                  </div>
                </div>

                {/* Layer 2: Floating Vietnamese Script Bridge Reaching Outside Frame */}
                <div className="script-bridge" aria-live="polite">
                  <div className="script-bridge__meta">
                    <span className="tabular">NGUỒN {SOURCE_QUOTE_SAMPLE.timecode}</span>
                    <span className="script-bridge__badge">
                      {showRewrittenHook ? 'Lời Việt đã rút gọn' : 'Đang đối chiếu nguồn'}
                    </span>
                  </div>
                  <p className="script-bridge__old">
                    {showRewrittenHook
                      ? SOURCE_QUOTE_SAMPLE.draftLongVi
                      : SOURCE_QUOTE_SAMPLE.originalRaw}
                  </p>
                  <p className="script-bridge__new">
                    {showRewrittenHook ? `“${stageHookText}”` : SOURCE_QUOTE_SAMPLE.draftLongVi}
                  </p>
                  <span className="script-bridge__connector" aria-hidden="true" />
                </div>

                {/* Layer 3: Sculptural 9:16 Vertical Stage with Viewfinder Brackets */}
                <div className="vertical-stage-wrap">
                  <span className="bracket bracket--tl" aria-hidden="true" />
                  <span className="bracket bracket--tr" aria-hidden="true" />
                  <span className="bracket bracket--bl" aria-hidden="true" />
                  <span className="bracket bracket--br" aria-hidden="true" />

                  <div className="vertical-stage" aria-label="Khung xem trước video dọc 9:16">
                    <div className="vertical-stage__top">
                      <span className="vertical-stage__pill">9:16 · XEM TRƯỚC</span>
                      <span className="tabular">{director.currentBeat.timecode}</span>
                    </div>

                    <div className="vertical-stage__body">
                      <div className="vertical-stage__kicker">{activePreset.stageKicker}</div>
                      <p className="vertical-stage__hook">{stageHookText}</p>

                      <div className="vertical-stage__table">
                        {FEEDBACK_GROUPS.map((row, idx) => (
                          <div
                            key={row.customer}
                            className={`feedback-row ${
                              showTableExpanded ? 'feedback-row--highlight' : 'feedback-row--dim'
                            }`}
                            style={{
                              transitionDelay: director.reducedMotion ? '0ms' : `${idx * 60}ms`,
                            }}
                          >
                            <span className="feedback-row__text">{row.snippet}</span>
                            <span className={`feedback-tag feedback-tag--${row.tone}`}>
                              {row.tag}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="vertical-stage__footer">
                      <span className="vertical-stage__human">Cảnh quay thật: Bạn duyệt</span>
                      <span className="tabular">3 nhóm</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Minimal Editorial Playback Controls */}
              <div className="stage-controls">
                <div className="stage-controls__btns">
                  <button
                    type="button"
                    className="ctrl-btn-a"
                    onClick={director.togglePlay}
                    aria-label={director.isPlaying ? 'Tạm dừng đoạn minh họa' : 'Phát đoạn minh họa'}
                  >
                    {director.isPlaying ? (
                      <>
                        <Pause size={14} aria-hidden="true" />
                        Tạm dừng
                      </>
                    ) : (
                      <>
                        <Play size={14} aria-hidden="true" />
                        {director.hasCompleted ? 'Phát lại' : 'Phát'}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    className="ctrl-btn-a"
                    onClick={director.replay}
                    aria-label="Phát lại từ giây 0"
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                  </button>
                </div>

                <div className="beat-pills" role="group" aria-label="Chọn mốc thời gian 8 giây">
                  {HERO_BEATS.map((beat, idx) => (
                    <button
                      key={beat.id}
                      type="button"
                      className="beat-pill-a tabular"
                      aria-current={director.beatIndex === idx ? 'step' : undefined}
                      onClick={() => director.jumpToBeat(idx)}
                    >
                      {beat.timecode}
                    </button>
                  ))}
                </div>
              </div>

              <p className="stage-caption">
                <strong style={{ color: '#f5fbff' }}>{director.currentBeat.shortLabel}:</strong>{' '}
                {director.currentBeat.caption}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
