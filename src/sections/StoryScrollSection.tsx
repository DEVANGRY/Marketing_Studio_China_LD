import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Maximize2 } from 'lucide-react';
import { STORY_STEPS } from '../content/vi';
import { ImageLightbox, type LightboxImage } from '../ui/ImageLightbox';

interface StoryScrollSectionProps {
  currentHookText: string;
  onSkipToDemo: () => void;
}

interface StepVisualSpec {
  windowTitle: string;
  src: string;
  alt: string;
  caption: string;
  altView?: {
    labelPrimary: string;
    labelSecondary: string;
    secondaryWindowTitle: string;
    secondarySrc: string;
    secondaryAlt: string;
    secondaryCaption: string;
  };
}

const STEP_VISUALS: StepVisualSpec[] = [
  {
    windowTitle: 'Web Studio · S01 Thư viện dự án (dữ liệu mẫu)',
    src: '/showcase/studio-library.webp',
    alt: 'Màn hình Thư viện dự án Web Studio hiển thị danh sách video dọc 9:16, thời lượng và trạng thái xử lý',
    caption:
      'Màn hình thật từ Web Studio (S01): tập trung vào tên video, poster dọc, thời lượng và bước cần làm tiếp theo cho từng dự án.',
  },
  {
    windowTitle: 'Web Studio · S04 Đối chiếu video nguồn & lời Việt',
    src: '/showcase/studio-script-editor.webp',
    alt: 'Màn hình Biên tập kịch bản 3 cột với video nguồn 9:16 bên trái, lời thoại tiếng Việt ở giữa và bằng chứng trích đoạn bên phải',
    caption:
      'Màn hình thật từ Web Studio (S04): video nguồn phát/tua trực tiếp bên trái, lời thoại tiếng Việt ở giữa và mốc trích dẫn nguồn nằm ngay cột phải.',
  },
  {
    windowTitle: 'Web Studio · S05 Xem trước cảnh mở đầu Motion 9:16',
    src: '/showcase/studio-motion-scene01.webp',
    alt: 'Màn hình Motion Studio hiển thị cảnh mở đầu Pixel Art VẪN PHẢI COPY? chạy trong Remotion Player',
    caption:
      'Màn hình thật từ Motion Studio (S05): câu mở đầu được đưa trực tiếp vào hoạt cảnh Pixel Art 9:16 trên Remotion Player để kiểm tra nhịp hình.',
  },
  {
    windowTitle: 'Web Studio · Gate 2 Rà rủi ro & bấm giờ đọc thực',
    src: '/showcase/studio-gate2-risk.webp',
    alt: 'Màn hình Gate 2 chặn duyệt khi cảnh báo rủi ro mức cao chưa được người dùng sửa câu thực sự',
    caption:
      'Màn hình thật từ Web Studio (Gate 2): hệ thống tự khóa nút duyệt nếu cảnh báo mức cao chưa được bạn sửa câu thực tế hoặc chưa nhập giờ đọc.',
  },
  {
    windowTitle: 'Web Studio · S05 Motion AUTO (47,5s) & Thanh độ phủ',
    src: '/showcase/studio-motion-workflow.webp',
    alt: 'Màn hình Motion Studio hiển thị cảnh luồng AI Agent chạy trên Remotion cùng thanh độ phủ 55/60s và 47,5/60s',
    caption:
      'Tách bạch 47,5/60s clip Motion AUTO đã xuất và 7,5s cảnh quay màn hình thật (02b) trên cùng trục thời gian.',
    altView: {
      labelPrimary: 'Clip AUTO (scene_02a)',
      labelSecondary: 'Cảnh quay thật (scene_02b)',
      secondaryWindowTitle: 'Web Studio · Cảnh HUMAN 02b (requires_real_evidence)',
      secondarySrc: '/showcase/studio-human-02b.webp',
      secondaryAlt: 'Màn hình Motion Studio hiển thị cảnh 02b cần quay màn hình thật với 4 bước kiểm chứng',
      secondaryCaption:
        'Cảnh demo thao tác thật (02b) được đánh dấu requires_real_evidence: true kèm 4 bước quay — không dựng giả hoạt họa.',
    },
  },
];

/**
 * S02 · Scroll Story — Sticky Right Stage showcasing real Web Studio screenshots across all 5 steps.
 */
export const StoryScrollSection: React.FC<StoryScrollSectionProps> = ({
  currentHookText,
  onSkipToDemo,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [step5View, setStep5View] = useState<'primary' | 'secondary'>('primary');
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const manualLockUntilRef = useRef(0);

  const handleSelectStep = (idx: number) => {
    manualLockUntilRef.current = Date.now() + 900;
    setActiveIndex(idx);
  };

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualLockUntilRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.stepIndex);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        rootMargin: '-32% 0px -42% 0px',
        threshold: 0.15,
      }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const step = STORY_STEPS[activeIndex] ?? STORY_STEPS[0];
  const visual = STEP_VISUALS[activeIndex] ?? STEP_VISUALS[0];
  const progressPct = ((activeIndex + 1) / STORY_STEPS.length) * 100;

  const isSecondary = activeIndex === 4 && step5View === 'secondary' && Boolean(visual.altView);
  const activeSrc = isSecondary && visual.altView ? visual.altView.secondarySrc : visual.src;
  const activeAlt = isSecondary && visual.altView ? visual.altView.secondaryAlt : visual.alt;
  const activeTitle =
    isSecondary && visual.altView ? visual.altView.secondaryWindowTitle : visual.windowTitle;
  const activeCaption =
    isSecondary && visual.altView ? visual.altView.secondaryCaption : visual.caption;

  return (
    <section
      id="quy-trinh"
      aria-labelledby="story-heading"
      className="lp-section lp-section--deep"
    >
      <div className="lp-container">
        <div className="story-header">
          <div>
            <div className="lp-eyebrow">
              <span>S02 · TỪ NGUỒN ĐẾN CẢNH · ẢNH CHỤP WEB STUDIO THỰC TẾ</span>
            </div>
            <h2 id="story-heading" className="lp-h2">
              Năm bước biến video tham khảo
              <br />
              thành kịch bản dọc của riêng bạn.
            </h2>
          </div>

          <a
            href="#demo"
            className="story-skip-link"
            onClick={(e) => {
              e.preventDefault();
              onSkipToDemo();
            }}
          >
            Bỏ qua để thử demo
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="story-grid">
          {/* Left: 5 Narrative Steps + Vertical Progress Track */}
          <div className="story-steps">
            <div className="story-track" aria-hidden="true">
              <div className="story-track__fill" style={{ height: `${progressPct}%` }} />
            </div>

            {STORY_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  type="button"
                  data-step-index={idx}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => handleSelectStep(idx)}
                  className={`story-step ${isActive ? 'story-step--active' : ''}`}
                >
                  <div className="story-step__meta">
                    <span className="tabular">{item.indexLabel}</span>
                    <span>·</span>
                    <span className="tabular">{item.timecode}</span>
                  </div>
                  <h3 className="story-step__title">{item.title}</h3>
                  <p className="story-step__desc">{item.description}</p>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Product Stage Displaying Real Web Studio Screenshots */}
          <div className="story-sticky-col">
            <div className="story-stage-frame" aria-live="polite">
              <div className="story-stage__top">
                <span className="story-stage__pill">{step.stageTag}</span>
                {visual.altView ? (
                  <div className="story-dual-toggle" role="group" aria-label="Chuyển ảnh AUTO hoặc HUMAN">
                    <button
                      type="button"
                      className="story-dual-btn"
                      aria-pressed={step5View === 'primary'}
                      onClick={() => {
                        manualLockUntilRef.current = Date.now() + 900;
                        setStep5View('primary');
                      }}
                    >
                      {visual.altView.labelPrimary}
                    </button>
                    <button
                      type="button"
                      className="story-dual-btn"
                      aria-pressed={step5View === 'secondary'}
                      onClick={() => {
                        manualLockUntilRef.current = Date.now() + 900;
                        setStep5View('secondary');
                      }}
                    >
                      {visual.altView.labelSecondary}
                    </button>
                  </div>
                ) : (
                  <span className="tabular" style={{ color: 'var(--a-text-muted)' }}>
                    {step.timecode} · {step.rangeLabel}
                  </span>
                )}
              </div>

              <div className="story-stage__viewport" style={{ minHeight: 0, padding: '18px 0' }}>
                <button
                  type="button"
                  className="studio-shot-btn"
                  onClick={() =>
                    setLightboxImage({
                      src: activeSrc,
                      alt: activeAlt,
                      title: activeTitle,
                      caption: activeCaption,
                    })
                  }
                  aria-label={`Phóng to ảnh ${activeTitle}`}
                >
                  <div className="studio-shot-chrome">
                    <span className="studio-shot-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {activeTitle}
                    </span>
                  </div>
                  <img
                    src={activeSrc}
                    alt={activeAlt}
                    loading="lazy"
                    className="studio-shot-img"
                  />
                  <span className="studio-shot-zoom-badge">
                    <Maximize2 size={12} aria-hidden="true" />
                    Xem ảnh lớn
                  </span>
                </button>

                <p className="story-shot-caption">
                  {activeCaption}{' '}
                  {activeIndex === 2 ? (
                    <strong style={{ color: 'var(--a-mint)' }}>
                      (Câu bạn đang thử: “{currentHookText}”)
                    </strong>
                  ) : null}
                </p>
              </div>

              <div className="story-stage__foot">
                <span>{step.stageFootnote}</span>
                <span className="tabular" style={{ fontFamily: 'var(--font-mono)', color: 'var(--a-mint)' }}>
                  {step.indexLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </section>
  );
};
