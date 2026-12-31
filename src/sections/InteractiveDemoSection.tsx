import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import { AlertTriangle, Play, RotateCcw } from 'lucide-react';
import { FEEDBACK_GROUPS, HOOK_PRESETS, SOURCE_QUOTE_SAMPLE } from '../content/demo';

const LazyDemoStageEngine = lazy(() => import('../demo/DemoStageEngine'));

interface DemoErrorBoundaryProps {
  fallbackText: string;
  children: React.ReactNode;
}

interface DemoErrorBoundaryState {
  hasError: boolean;
}

/**
 * Fallback guarantees user's exact typed sentence stays visible even if interactive player fails.
 */
class DemoErrorBoundary extends Component<DemoErrorBoundaryProps, DemoErrorBoundaryState> {
  state: DemoErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): DemoErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="demo-stage-col">
          <div className="demo-phone-wrap">
            <div className="demo-phone" aria-label="Bản xem tĩnh câu mở đầu của bạn">
              <div className="vertical-stage__top">
                <span className="vertical-stage__pill">XEM TĨNH</span>
                <span>9:16</span>
              </div>
              <div className="vertical-stage__body">
                <p className="vertical-stage__hook">{this.props.fallbackText}</p>
                <div className="vertical-stage__table">
                  {FEEDBACK_GROUPS.map((row) => (
                    <div key={row.customer} className="feedback-row feedback-row--highlight">
                      <span className="feedback-row__text">{row.snippet}</span>
                      <span className={`feedback-tag feedback-tag--${row.tone}`}>{row.tag}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                type="button"
                className="ctrl-btn-a"
                onClick={() => this.setState({ hasError: false })}
              >
                Thử tải lại trình xem
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

interface InteractiveDemoSectionProps {
  sectionRef: React.RefObject<HTMLElement>;
  hookText: string;
  reducedMotion: boolean;
  onHookChange: (nextText: string, markInteracted: boolean) => void;
}

export const InteractiveDemoSection: React.FC<InteractiveDemoSectionProps> = ({
  sectionRef,
  hookText,
  reducedMotion,
  onHookChange,
}) => {
  const [activePresetId, setActivePresetId] = useState<string>(HOOK_PRESETS[0].id);
  const [draftInput, setDraftInput] = useState<string>(hookText);
  const [isComposing, setIsComposing] = useState<boolean>(false);
  const [playNonce, setPlayNonce] = useState<number>(0);
  const [isOverflowing, setIsOverflowing] = useState<boolean>(false);
  const [liveStatus, setLiveStatus] = useState<string>('');

  // Debounced preview update (140ms) honoring Vietnamese IME composition
  useEffect(() => {
    if (isComposing) return;
    const id = window.setTimeout(() => {
      const cleaned = draftInput.trim() || HOOK_PRESETS[0].hookText;
      onHookChange(cleaned, draftInput.trim() !== HOOK_PRESETS[0].hookText);
    }, 140);
    return () => window.clearTimeout(id);
  }, [draftInput, isComposing, onHookChange]);

  const activePreset = HOOK_PRESETS.find((p) => p.id === activePresetId) ?? HOOK_PRESETS[0];
  const charCount = draftInput.trim().length;

  const handleSelectPreset = (presetId: string) => {
    const found = HOOK_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePresetId(found.id);
    setDraftInput(found.hookText);
    onHookChange(found.hookText, true);
    setPlayNonce((n) => n + 1);
    setLiveStatus(`Đã chọn mẫu “${found.label}” và cập nhật khung xem trước 9:16.`);
  };

  const handleReset = () => {
    const def = HOOK_PRESETS[0];
    setActivePresetId(def.id);
    setDraftInput(def.hookText);
    onHookChange(def.hookText, false);
    setLiveStatus('Đã đặt lại câu mở đầu mặc định.');
  };

  return (
    <section
      id="demo"
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="demo-heading"
      className="lp-section lp-section--deep"
    >
      <div className="lp-container">
        <div className="lp-eyebrow">
          <span>S04 · DEMO TRỰC TIẾP TRONG TRÌNH DUYỆT</span>
        </div>
        <h2 id="demo-heading" className="lp-h2">
          Thử viết câu mở đầu của bạn.
        </h2>
        <p className="lp-lead">
          Đổi một câu để xem cách nó xuất hiện trong video. Bản thử dùng dữ liệu mẫu ngay trên trình
          duyệt — không cần đăng nhập hay tải tệp lên.
        </p>

        <div className="demo-grid">
          {/* Left Column: Source quote + 3 Presets + Vietnamese Textarea */}
          <div className="lp-card demo-editor-panel">
            <div className="demo-source-quote">
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--a-mint)',
                  marginBottom: 4,
                }}
              >
                ĐOẠN NGUỒN MẪU · {SOURCE_QUOTE_SAMPLE.timecode}
              </div>
              {SOURCE_QUOTE_SAMPLE.originalRaw}
            </div>

            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'var(--a-text-muted)',
                  marginBottom: 8,
                }}
              >
                Chọn nhanh một hướng mở đầu:
              </div>
              <div className="demo-presets" role="group" aria-label="Ba hướng mở đầu mẫu">
                {HOOK_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className="demo-preset-btn"
                    aria-pressed={activePresetId === preset.id}
                    onClick={() => handleSelectPreset(preset.id)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <label style={{ display: 'block' }}>
              <span
                style={{
                  display: 'block',
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--a-text)',
                  marginBottom: 8,
                }}
              >
                Câu mở đầu tiếng Việt của bạn
              </span>
              <textarea
                rows={3}
                spellCheck={false}
                value={draftInput}
                onCompositionStart={() => setIsComposing(true)}
                onCompositionEnd={(e) => {
                  setIsComposing(false);
                  setDraftInput(e.currentTarget.value);
                }}
                onChange={(e) => setDraftInput(e.target.value)}
                placeholder="Nhập câu mở đầu tiếng Việt của bạn…"
                className="demo-textarea"
              />
            </label>

            <div className="demo-meta-row">
              <span
                className="tabular"
                style={{
                  color: isOverflowing ? 'var(--a-amber)' : 'var(--a-mint)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontWeight: 500,
                }}
              >
                {isOverflowing ? (
                  <>
                    <AlertTriangle size={14} aria-hidden="true" />
                    {charCount} ký tự · Vượt vùng hiển thị gọn (không tự cắt chữ)
                  </>
                ) : (
                  <>{charCount} ký tự · Vừa đẹp vùng an toàn 9:16</>
                )}
              </span>
            </div>

            <div className="demo-actions-row">
              <button
                type="button"
                className="btn-a-primary"
                onClick={() => {
                  const cleaned = draftInput.trim() || HOOK_PRESETS[0].hookText;
                  onHookChange(cleaned, true);
                  setPlayNonce((n) => n + 1);
                  setLiveStatus('Đang phát hoạt cảnh 6 giây với câu mở đầu của bạn.');
                }}
              >
                <Play size={15} aria-hidden="true" />
                Phát cảnh của tôi
              </button>
              <button type="button" className="btn-a-secondary" onClick={handleReset}>
                <RotateCcw size={15} aria-hidden="true" />
                Đặt lại
              </button>
            </div>

            <p style={{ margin: 0, fontSize: 12, lineHeight: 1.55, color: 'var(--a-text-muted)' }}>
              Bản thử thay chữ trực tiếp trên hoạt cảnh dựng sẵn ngay trong trình duyệt. Câu bạn
              nhập không lưu vào URL, không gửi lên Gemini hay máy chủ bên ngoài.
            </p>

            <span className="skip-link" role="status" aria-live="polite">
              {liveStatus}
            </span>
          </div>

          {/* Right Column: Lazy-loaded Interactive 9:16 Stage + ErrorBoundary Static Fallback */}
          <DemoErrorBoundary fallbackText={draftInput.trim() || HOOK_PRESETS[0].hookText}>
            <Suspense
              fallback={
                <div className="demo-stage-col">
                  <div className="demo-phone-wrap">
                    <div className="demo-phone">
                      <div className="vertical-stage__top">
                        <span className="vertical-stage__pill">9:16 · ĐANG NẠP</span>
                      </div>
                      <div className="vertical-stage__body">
                        <p className="vertical-stage__hook">
                          {draftInput.trim() || HOOK_PRESETS[0].hookText}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              }
            >
              <LazyDemoStageEngine
                hookText={draftInput.trim() || HOOK_PRESETS[0].hookText}
                stageKicker={activePreset.stageKicker}
                showTableFirst={activePreset.showTableFirst}
                playNonce={playNonce}
                reducedMotion={reducedMotion}
                onMeasureOverflow={setIsOverflowing}
              />
            </Suspense>
          </DemoErrorBoundary>
        </div>
      </div>
    </section>
  );
};
