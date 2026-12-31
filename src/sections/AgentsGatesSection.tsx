import React, { useState } from 'react';
import { CheckCircle2, Maximize2 } from 'lucide-react';
import { AGENT_STOPS, type AgentStop } from '../content/vi';
import { ImageLightbox, type LightboxImage } from '../ui/ImageLightbox';

const AGENT_SHOTS: Record<
  AgentStop['id'],
  { windowTitle: string; src: string; alt: string; caption: string }
> = {
  agent1: {
    windowTitle: 'Web Studio · Đối chiếu video nguồn & trích dẫn seg_001',
    src: '/showcase/studio-script-editor.webp',
    alt: 'Giao diện Web Studio hiển thị video nguồn 9:16 song song với lời thoại và bằng chứng đoạn seg_001',
    caption: 'Agent 1 tách transcript và gắn mốc nguồn; bạn xem trực tiếp bên cạnh video để chọn góc ở Gate 1.',
  },
  agent2: {
    windowTitle: 'Web Studio · Rà rủi ro biên tập & cổng chặn Gate 2',
    src: '/showcase/studio-gate2-risk.webp',
    alt: 'Giao diện Gate 2 Web Studio hiển thị cảnh báo rủi ro mức cao chặn nút duyệt cho đến khi biên tập viên sửa câu',
    caption: 'Agent 2 viết nháp Việt và gắn cảnh báo phóng đại; Gate 2 buộc sửa lời thực tế và bấm giờ đọc trước khi chốt.',
  },
  agent3: {
    windowTitle: 'Web Studio · Motion Studio 9:16 & Thanh độ phủ 55/60s',
    src: '/showcase/studio-motion-workflow.webp',
    alt: 'Giao diện Motion Studio chạy hoạt cảnh Pixel Art bằng Remotion Player cùng thanh độ phủ 55/60s và 47,5/60s',
    caption: 'Agent 3 xuất storyboard, clip Motion 1080×1920 bằng Remotion và phiếu quay cho các cảnh HUMAN ở Gate 3.',
  },
};

/**
 * S03 · Production Rail with 3 Stops: 3 AI Agents + 3 Human Decision Gates,
 * backed by real Web Studio screenshots with click-to-zoom.
 */
export const AgentsGatesSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<AgentStop['id']>('agent1');
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const active = AGENT_STOPS.find((a) => a.id === selectedId) ?? AGENT_STOPS[0];
  const shot = AGENT_SHOTS[active.id];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSelectedId(AGENT_STOPS[(idx + 1) % AGENT_STOPS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelectedId(AGENT_STOPS[(idx - 1 + AGENT_STOPS.length) % AGENT_STOPS.length].id);
    }
  };

  return (
    <section
      id="ba-agent"
      aria-labelledby="agents-heading"
      className="lp-section lp-section--luminous"
    >
      <div className="lp-container">
        <div className="lp-eyebrow">
          <span>S03 · PHÂN VAI RÕ RÀNG</span>
        </div>
        <h2 id="agents-heading" className="lp-h2">
          Ba Agent tăng tốc phần lặp lại.
          <br />
          Ba điểm dừng giữ quyền quyết định ở bạn.
        </h2>
        <p className="lp-lead">
          AI không tự chốt nội dung hay tự đăng bài. Mọi bước chuyển giao đều có cổng duyệt rõ ràng
          để bạn kiểm chứng dữ kiện, giữ giọng kênh và đảm bảo cảnh demo là thật.
        </p>

        {/* 3-Stop Production Rail Tablist */}
        <div className="agents-rail" role="tablist" aria-label="Ba Agent và ba cổng duyệt">
          {AGENT_STOPS.map((stop, idx) => {
            const selected = stop.id === active.id;
            return (
              <button
                key={stop.id}
                type="button"
                role="tab"
                id={`tab-${stop.id}`}
                aria-selected={selected}
                aria-controls={`panel-${stop.id}`}
                onClick={() => setSelectedId(stop.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className="agent-tab"
              >
                <div className="agent-tab__top">
                  <span>TRẠM {stop.stepNumber}</span>
                  <span>{selected ? 'ĐANG XEM' : 'CHỌN'}</span>
                </div>
                <div className="agent-tab__title">{stop.name}</div>
                <div style={{ fontSize: 13 }}>{stop.role}</div>
                <div className="agent-tab__gate">{stop.gateName}</div>
              </button>
            );
          })}
        </div>

        {/* Active Agent Real Studio Screenshot + AI vs Human Decision Split */}
        <div
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="lp-card agent-stage"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button
              type="button"
              className="studio-shot-btn"
              onClick={() =>
                setLightboxImage({
                  src: shot.src,
                  alt: shot.alt,
                  title: shot.windowTitle,
                  caption: shot.caption,
                })
              }
              aria-label={`Phóng to ảnh minh họa ${active.name}`}
            >
              <div className="studio-shot-chrome">
                <span className="studio-shot-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {shot.windowTitle}
                </span>
              </div>
              <img src={shot.src} alt={shot.alt} loading="lazy" className="studio-shot-img" />
              <span className="studio-shot-zoom-badge">
                <Maximize2 size={12} aria-hidden="true" />
                Phóng to
              </span>
            </button>

            <div style={{ fontSize: 12, color: 'var(--a-text-muted)' }}>{active.honestyTag}</div>
          </div>

          <div className="agent-columns">
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  color: 'var(--a-mint)',
                  fontWeight: 700,
                }}
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                VIỆC AI HỖ TRỢ
              </div>
              <ul className="agent-list">
                {active.aiHelps.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="agent-gate-card">
              <div className="agent-gate-card__title">{active.gateName}</div>
              <p className="agent-gate-card__body">{active.humanDecides}</p>
            </div>
          </div>
        </div>
      </div>

      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </section>
  );
};
