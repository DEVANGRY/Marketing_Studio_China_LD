import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  Menu,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  FEEDBACK_GROUPS,
  HOOK_PRESETS,
  SOURCE_QUOTE_SAMPLE,
} from '../content/demo';
import {
  BRAND_NAME,
  HERO_BEATS,
  HERO_COPY,
  NAV_LINKS,
} from '../content/vi';
import { useHeroDirector } from '../motion/useHeroDirector';
import type { HeroPrototypeProps } from './HeroDarkRoom';

type MobilePanel = 'source' | 'script' | 'stage';

export const HeroEditorialMotion: React.FC<HeroPrototypeProps> = ({
  headlineVariant,
  forceReducedMotion,
  disableAutoplay,
  initialBeat,
}) => {
  const copy = HERO_COPY[headlineVariant];
  const director = useHeroDirector({
    forceReducedMotion,
    disableAutoplay,
    initialBeat,
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [quickEditOpen, setQuickEditOpen] = useState(false);
  const [studioFocus, setStudioFocus] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<MobilePanel>('stage');
  const [activePresetId, setActivePresetId] = useState<string>(HOOK_PRESETS[0].id);
  const [hookText, setHookText] = useState<string>(HOOK_PRESETS[0].hookText);
  const [isComposing, setIsComposing] = useState(false);
  const [stageHookText, setStageHookText] = useState<string>(HOOK_PRESETS[0].hookText);

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const editInputRef = useRef<HTMLInputElement>(null);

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

  useEffect(() => {
    if (isComposing) return;
    const id = window.setTimeout(() => {
      setStageHookText(hookText.trim() || HOOK_PRESETS[0].hookText);
    }, 120);
    return () => window.clearTimeout(id);
  }, [hookText, isComposing]);

  const activePreset = HOOK_PRESETS.find((p) => p.id === activePresetId) ?? HOOK_PRESETS[0];
  const showTableExpanded = director.beatIndex >= 3 || activePreset.showTableFirst;

  const handleOpenQuickEdit = () => {
    setQuickEditOpen(true);
    setMobilePanel('stage');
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
    <div
      className={`hero-b-shell theme-b ${studioFocus ? 'hero-b-shell--studio-focus' : ''}`}
    >
      <a className="skip-link" href="#noi-dung-chinh">
        Bỏ qua thanh điều hướng
      </a>

      {/* Editorial Paper Navigation */}
      <header className="hero-b-nav">
        <div className="hero-b-container hero-b-nav__inner">
          <a href="#top" className="wordmark">
            <span className="wordmark__mark" aria-hidden="true" />
            <span>{BRAND_NAME}</span>
          </a>

          <nav className="hero-b-nav__links" aria-label="Điều hướng chính">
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

          <span className="hero-b-folio tabular">
            HƯỚNG B · TẠP CHÍ CHUYỂN ĐỘNG · {director.currentBeat.timecode}
          </span>

          <button
            ref={menuBtnRef}
            type="button"
            className="hero-b-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-b"
            aria-label={menuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {menuOpen ? (
        <nav
          id="mobile-menu-b"
          className="mobile-menu-a"
          style={{
            background: studioFocus ? '#15191a' : '#faf8f2',
            borderColor: studioFocus ? '#32393a' : '#ccc7b8',
          }}
          aria-label="Menu di động"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{ color: 'inherit', borderColor: 'rgba(128,128,128,0.25)' }}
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

      {/* Broadsheet Editorial Hero */}
      <main id="noi-dung-chinh" className="hero-b-main">
        <div className="hero-b-container">
          <div className="broadsheet-header">
            <h1 className="broadsheet-h1">
              <span>{copy.line1}</span>
              <span className="broadsheet-h1__indent">{copy.line2}</span>
            </h1>

            <p className="broadsheet-lead">
              {copy.subcopy}{' '}
              <span style={{ display: 'block', marginTop: 6, fontSize: 13 }}>
                {copy.honestyNote}
              </span>
            </p>

            <div className="broadsheet-actions">
              <button
                type="button"
                className="btn-b-primary"
                onClick={handleOpenQuickEdit}
              >
                <Sparkles size={16} aria-hidden="true" />
                {copy.primaryCta}
              </button>
              <a
                href="#quy-trinh"
                className="btn-b-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  director.replay();
                }}
              >
                {copy.secondaryCta}
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          {quickEditOpen ? (
            <section
              id="demo"
              aria-label="Thử sửa câu mở đầu trực tiếp"
              className="broadsheet-edit-bar"
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {HOOK_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className="preset-pill-b"
                    aria-pressed={activePresetId === preset.id}
                    onClick={() => handleSelectPreset(preset.id)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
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
                aria-label="Nhập câu mở đầu tiếng Việt"
                className="broadsheet-edit-bar__input"
              />
              <button
                type="button"
                className="ctrl-btn-b"
                onClick={() => handleSelectPreset(HOOK_PRESETS[0].id)}
              >
                Đặt lại
              </button>
            </section>
          ) : null}

          {/* 3-Frame Editorial Triptych (Same Moment, 3 Asymmetric Crops) */}
          <div ref={director.stageRef} className="triptych-wrap">
            {/* Mobile Triptych Switcher */}
            <div className="triptych-tabs-mobile" role="tablist" aria-label="Chọn khung hình minh họa">
              {(
                [
                  ['source', '01 Nguồn'],
                  ['script', '02 Lời Việt'],
                  ['stage', '03 Cảnh 9:16'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={mobilePanel === id}
                  className={`preset-pill-b ${mobilePanel === id ? 'ctrl-btn-b--active' : ''}`}
                  style={{ flex: 1 }}
                  onClick={() => setMobilePanel(id)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div
              className={`triptych-grid ${studioFocus ? 'triptych-grid--studio-focus' : ''}`}
            >
              {/* Frame 01 · Nguồn (4:3) */}
              <article
                className={`triptych-col ${director.beatIndex <= 1 ? 'triptych-col--active' : ''} ${
                  mobilePanel !== 'source' ? 'triptych-col--mobile-hidden' : ''
                }`}
              >
                <div className="triptych-col__label">
                  <span>01 · NGUỒN (4:3)</span>
                  <span className="tabular">{SOURCE_QUOTE_SAMPLE.timecode}</span>
                </div>
                <div className="b-source-crop">
                  <div className="b-source-crop__line" aria-hidden="true" />
                  <div className="b-msg-stack">
                    {FEEDBACK_GROUPS.map((row) => (
                      <div key={row.customer} className="b-msg-item">
                        <strong>{row.customer}:</strong> {row.snippet}
                      </div>
                    ))}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 11,
                      fontFamily: 'var(--font-mono)',
                      opacity: 0.78,
                    }}
                  >
                    <span>Thao tác chép bảng tính</span>
                    <span>Mốc 00:02</span>
                  </div>
                </div>
              </article>

              {/* Frame 02 · Lời Việt (1:1 Manuscript) */}
              <article
                className={`triptych-col ${director.beatIndex === 2 ? 'triptych-col--active' : ''} ${
                  mobilePanel !== 'script' ? 'triptych-col--mobile-hidden' : ''
                }`}
              >
                <div className="triptych-col__label">
                  <span>02 · LỜI VIỆT (1:1)</span>
                  <span>BÁM MỐC NGUỒN</span>
                </div>
                <div className="b-script-sheet">
                  <div className="b-script-sheet__quote">{SOURCE_QUOTE_SAMPLE.originalRaw}</div>
                  <div>
                    <p className="b-script-sheet__strike">{SOURCE_QUOTE_SAMPLE.draftLongVi}</p>
                    <p className="b-script-sheet__final">“{stageHookText}”</p>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: studioFocus ? '#b5bec0' : '#4f5759',
                      borderTop: '1px solid rgba(128,128,128,0.25)',
                      paddingTop: 10,
                    }}
                  >
                    {SOURCE_QUOTE_SAMPLE.humanNote}
                  </div>
                </div>
              </article>

              {/* Frame 03 · Cảnh dựng (9:16 Dark Studio Portal) */}
              <article
                className={`triptych-col ${director.beatIndex >= 3 ? 'triptych-col--active' : ''} ${
                  mobilePanel !== 'stage' ? 'triptych-col--mobile-hidden' : ''
                }`}
              >
                <div className="triptych-col__label">
                  <span>03 · CẢNH DỰNG (9:16)</span>
                  <span style={{ color: studioFocus ? '#79f2ce' : '#0c785c', fontWeight: 700 }}>
                    STUDIO TỐI
                  </span>
                </div>

                <div className="b-studio-portal" aria-label="Cảnh dựng dọc 9:16 nền Studio tối">
                  <div className="vertical-stage__top">
                    <span className="vertical-stage__pill">9:16 · MOTION</span>
                    <span className="tabular">{director.currentBeat.timecode}</span>
                  </div>

                  <div className="vertical-stage__body">
                    <div className="vertical-stage__kicker">{activePreset.stageKicker}</div>
                    <p className="vertical-stage__hook" style={{ fontSize: 20 }}>
                      {stageHookText}
                    </p>
                    <div className="vertical-stage__table">
                      {FEEDBACK_GROUPS.map((row) => (
                        <div
                          key={row.customer}
                          className={`feedback-row ${
                            showTableExpanded ? 'feedback-row--highlight' : 'feedback-row--dim'
                          }`}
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
                    <span className="vertical-stage__human">Cảnh quay thật: Gate 3</span>
                    <span className="tabular">3 nhóm</span>
                  </div>
                </div>
              </article>
            </div>

            {/* Triptych Transport + Scroll-to-Dark Studio Preview Toggle */}
            <div className="triptych-controls" id="quy-trinh">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                <button
                  type="button"
                  className="ctrl-btn-b"
                  onClick={director.togglePlay}
                  aria-label={director.isPlaying ? 'Tạm dừng' : 'Phát'}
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
                  className="ctrl-btn-b"
                  onClick={director.replay}
                  aria-label="Phát lại từ đầu"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={`ctrl-btn-b ${studioFocus ? 'ctrl-btn-b--active' : ''}`}
                  aria-pressed={studioFocus}
                  onClick={() => setStudioFocus((s) => !s)}
                >
                  {studioFocus ? (
                    <>
                      <Sun size={14} aria-hidden="true" />
                      Về nền giấy sáng
                    </>
                  ) : (
                    <>
                      <Moon size={14} aria-hidden="true" />
                      Thử chuyển nền Studio tối
                    </>
                  )}
                </button>
              </div>

              <div className="beat-pills" role="group" aria-label="Chọn mốc thời gian">
                {HERO_BEATS.map((beat, idx) => (
                  <button
                    key={beat.id}
                    type="button"
                    className="beat-pill-b tabular"
                    aria-current={director.beatIndex === idx ? 'step' : undefined}
                    onClick={() => director.jumpToBeat(idx)}
                  >
                    {beat.timecode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
