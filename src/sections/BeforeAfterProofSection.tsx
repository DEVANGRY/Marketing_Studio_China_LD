import React, { useState } from 'react';
import { Camera, FileText, Maximize2 } from 'lucide-react';
import { R004_STRUCTURE_FACTS, SOURCE_QUOTE_SAMPLE } from '../content/demo';
import { ImageLightbox, type LightboxImage } from '../ui/ImageLightbox';

interface BeforeAfterProofSectionProps {
  currentHookText: string;
}

const R004_GALLERY_CLIPS = [
  {
    id: 'scene_01 · 8s',
    label: 'Hook Pixel Art: Vẫn phải Copy–Paste?',
    src: '/showcase/clip-01-hook.webp',
    alt: 'Khung hình trích từ clip r004 scene_01 AnimatedScene phong cách Pixel Art với câu AI viết xong nhưng bạn vẫn phải copy?',
  },
  {
    id: 'scene_02a · 4,5s',
    label: 'Luồng dữ liệu: .docx → Agent → .pptx',
    src: '/showcase/clip-02a-sequence.webp',
    alt: 'Khung hình trích từ clip r004 scene_02a AnimatedWorkflow SEQUENCE minh họa dữ liệu bay từ tài liệu qua AI Agent sang PowerPoint',
  },
  {
    id: 'scene_03 · 13s',
    label: 'Sơ đồ hướng tâm: 3 thành phần Agent',
    src: '/showcase/clip-03-components.webp',
    alt: 'Khung hình trích từ clip r004 scene_03 AnimatedWorkflow COMPONENTS gồm Não bộ, Bộ nhớ và Công cụ xoay quanh AI Agent',
  },
  {
    id: 'scene_04 · 12s',
    label: 'Phân loại 2 nhóm: Đa năng & Chuyên dụng',
    src: '/showcase/clip-04-classification.webp',
    alt: 'Khung hình trích từ clip r004 scene_04 AnimatedWorkflow CLASSIFICATION phân loại Agent đa năng và Agent chuyên dụng',
  },
  {
    id: 'scene_05 · 10s',
    label: 'Kinetic CTA: Bạn cần tự động hóa gì?',
    src: '/showcase/clip-05-cta.webp',
    alt: 'Khung hình trích từ clip r004 scene_05 KineticText kêu gọi người xem bình luận công việc muốn tự động hóa',
  },
];

/**
 * S05 · Before & After Product Proof + Real 5-Clip r004 Pixel-Art Gallery + Honest Structure Strip.
 */
export const BeforeAfterProofSection: React.FC<BeforeAfterProofSectionProps> = ({
  currentHookText,
}) => {
  const [mobileSide, setMobileSide] = useState<'source' | 'output'>('output');
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  return (
    <section
      id="ket-qua"
      aria-labelledby="proof-heading"
      className="lp-section lp-section--luminous"
    >
      <div className="lp-container">
        <div className="lp-eyebrow">
          <span>S05 · TRƯỚC VÀ SAU · SẢN PHẨM THỰC TẾ DỰ ÁN ĐÃ TẠO</span>
        </div>
        <h2 id="proof-heading" className="lp-h2">
          Từ một đoạn tham khảo rời rạc
          <br />
          đến bộ clip 9:16 và phiếu quay rõ ràng.
        </h2>
        <p className="lp-lead">
          Tất cả khung hình dọc bên dưới được trích trực tiếp từ 5 clip Motion 1080×1920 do hệ thống
          Remotion của dự án render ở bản <code style={{ fontFamily: 'var(--font-mono)' }}>r004</code>,
          đặt cạnh ảnh giao diện Web Studio thật.
        </p>

        {/* Mobile Toggle */}
        <div className="proof-mobile-tabs" role="tablist" aria-label="Chuyển xem Nguồn hoặc Bản dựng">
          <button
            type="button"
            role="tab"
            aria-selected={mobileSide === 'source'}
            className="demo-preset-btn"
            style={{ flex: 1 }}
            onClick={() => setMobileSide('source')}
          >
            Nguồn & Biên tập
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileSide === 'output'}
            className="demo-preset-btn"
            style={{ flex: 1 }}
            onClick={() => setMobileSide('output')}
          >
            Motion Studio & Phiếu quay
          </button>
        </div>

        <div className="proof-grid">
          {/* Left: Source & Script Editor Screenshot */}
          <article
            className={`lp-card proof-panel ${
              mobileSide !== 'source' ? 'proof-panel--mobile-hidden' : ''
            }`}
          >
            <span className="proof-tag proof-tag--in">BƯỚC ĐẦU · ĐỐI CHIẾU NGUỒN & VIẾT LỜI</span>
            <h3 style={{ margin: 0, fontSize: 21, fontWeight: 700 }}>
              Biên tập từng đoạn ngay cạnh video nguồn
            </h3>

            <button
              type="button"
              className="studio-shot-btn"
              onClick={() =>
                setLightboxImage({
                  src: '/showcase/studio-script-editor.webp',
                  alt: 'Ảnh chụp trình biên tập kịch bản Web Studio với video nguồn bên trái và lời Việt ở giữa',
                  title: 'Web Studio · S04 Trình biên tập lời thoại',
                  caption: 'Mỗi đoạn lời thoại tiếng Việt gắn mốc giây nguồn, đối chiếu trực tiếp với video gốc.',
                })
              }
              aria-label="Phóng to ảnh trình biên tập lời thoại"
            >
              <img
                src="/showcase/studio-script-editor.webp"
                alt="Ảnh chụp trình biên tập kịch bản Web Studio với video nguồn bên trái và lời Việt ở giữa"
                loading="lazy"
                className="studio-shot-img"
              />
              <span className="studio-shot-zoom-badge">
                <Maximize2 size={12} aria-hidden="true" />
                Xem lớn
              </span>
            </button>

            <div className="story-auto-box" style={{ padding: 13 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--a-mint)',
                }}
              >
                <FileText size={13} aria-hidden="true" />
                CÂU BẠN ĐANG THỬ Ở DEMO
              </div>
              <p style={{ margin: '6px 0 0', fontSize: 14, fontWeight: 700 }}>
                “{currentHookText}”
              </p>
            </div>
          </article>

          {/* Right: Motion Studio + HUMAN 02b Screenshot */}
          <article
            className={`lp-card proof-panel proof-panel--output ${
              mobileSide !== 'output' ? 'proof-panel--mobile-hidden' : ''
            }`}
          >
            <span className="proof-tag proof-tag--out">ĐẦU RA · MOTION STUDIO & CẢNH QUAY THẬT</span>
            <h3 style={{ margin: 0, fontSize: 21, fontWeight: 700 }}>
              Phóng to xem trước 9:16 & tách rõ cảnh cần quay
            </h3>

            <button
              type="button"
              className="studio-shot-btn"
              onClick={() =>
                setLightboxImage({
                  src: '/showcase/studio-human-02b.webp',
                  alt: 'Ảnh chụp Motion Studio cảnh 02b đánh dấu requires_real_evidence: true chờ quay màn hình thật',
                  title: 'Web Studio · Cảnh 02b (Chờ quay màn hình thật)',
                  caption: 'Hệ thống tách rõ 5 clip AUTO đã xuất và 1 cảnh HUMAN bắt buộc quay thật để giữ độ tin cậy.',
                })
              }
              aria-label="Phóng to ảnh Motion Studio cảnh 02b"
            >
              <img
                src="/showcase/studio-human-02b.webp"
                alt="Ảnh chụp Motion Studio cảnh 02b đánh dấu requires_real_evidence: true chờ quay màn hình thật"
                loading="lazy"
                className="studio-shot-img"
              />
              <span className="studio-shot-zoom-badge">
                <Maximize2 size={12} aria-hidden="true" />
                Xem lớn
              </span>
            </button>

            <div className="story-human-box" style={{ padding: 13 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--a-amber)',
                }}
              >
                <Camera size={13} aria-hidden="true" />
                GATE 3 · NGƯỜI DỰNG HOÀN THIỆN BẢN CUỐI
              </div>
              <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--a-text)' }}>
                {SOURCE_QUOTE_SAMPLE.humanNote}
              </p>
            </div>
          </article>
        </div>

        {/* REAL 5-CLIP 9:16 PIXEL-ART GALLERY FROM PROJECT r004 */}
        <div className="r004-gallery">
          <div className="r004-gallery__head">
            <h3 style={{ margin: 0, fontSize: 19, fontWeight: 700, color: 'var(--a-text)' }}>
              5 khung hình dọc 9:16 trích trực tiếp từ clip đã render (r004)
            </h3>
            <span style={{ fontSize: 12, color: 'var(--a-text-muted)' }}>
              Bấm vào từng cảnh để phóng to kiểm tra độ nét chữ Việt & bố cục Pixel Art
            </span>
          </div>

          <div className="r004-gallery__grid">
            {R004_GALLERY_CLIPS.map((clip) => (
              <button
                key={clip.id}
                type="button"
                className="r004-clip-card"
                onClick={() =>
                  setLightboxImage({
                    src: clip.src,
                    alt: clip.alt,
                    title: `${clip.id} · ${clip.label}`,
                    caption: 'Khung hình trích từ clip MP4 1080×1920 (30fps) do Agent 3 + Remotion render trong dự án.',
                  })
                }
                aria-label={`Phóng to ${clip.id}: ${clip.label}`}
              >
                <img
                  src={clip.src}
                  alt={clip.alt}
                  loading="lazy"
                  className="r004-clip-card__img"
                />
                <div className="r004-clip-card__meta">
                  <span className="r004-clip-card__id tabular">{clip.id}</span>
                  <span className="r004-clip-card__label">{clip.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Honest Factual Structure Strip from Internal r004 Run */}
        <div className="lp-card r004-strip">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                color: 'var(--a-mint)',
                fontWeight: 700,
              }}
            >
              {R004_STRUCTURE_FACTS.badge}
            </span>
            <span style={{ fontSize: 12, color: 'var(--a-text-muted)' }}>
              {R004_STRUCTURE_FACTS.note}
            </span>
          </div>

          <div className="r004-strip__grid">
            {R004_STRUCTURE_FACTS.metrics.map((m) => (
              <div key={m.value} className="r004-metric">
                <div className="r004-metric__val tabular">{m.value}</div>
                <div className="r004-metric__label">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </section>
  );
};
