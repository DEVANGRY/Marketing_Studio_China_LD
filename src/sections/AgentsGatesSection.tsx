import React, { useState } from 'react';
import { ArrowRight, Check, Maximize2, ShieldCheck } from 'lucide-react';
import { AGENT_STOPS, type AgentStop } from '../content/vi';
import { AgentPixelIcon } from '../ui/AgentPixelIcon';
import { ImageLightbox, type LightboxImage } from '../ui/ImageLightbox';

const AGENT_SHOTS: Record<
  AgentStop['id'],
  { windowTitle: string; src: string; alt: string; caption: string }
> = {
  agent1: {
    windowTitle: 'Web Studio · Đối chiếu nguồn & seg_001',
    src: '/showcase/studio-script-editor.webp',
    alt: 'Giao diện Web Studio hiển thị video nguồn 9:16 song song với lời thoại và bằng chứng đoạn seg_001',
    caption: 'Agent 1 tách transcript và gắn mốc nguồn; bạn xem cạnh video để chọn góc ở Gate 1.',
  },
  agent2: {
    windowTitle: 'Web Studio · Rà rủi ro & cổng Gate 2',
    src: '/showcase/studio-gate2-risk.webp',
    alt: 'Giao diện Gate 2 Web Studio hiển thị cảnh báo rủi ro mức cao chặn nút duyệt cho đến khi biên tập viên sửa câu',
    caption: 'Agent 2 viết nháp Việt và gắn cờ phóng đại; Gate 2 buộc sửa lời thực tế và bấm giờ đọc.',
  },
  agent3: {
    windowTitle: 'Web Studio · Motion 9:16 & Thanh độ phủ',
    src: '/showcase/studio-motion-workflow.webp',
    alt: 'Giao diện Motion Studio chạy hoạt cảnh Pixel Art bằng Remotion Player cùng thanh độ phủ 55/60s và 47,5/60s',
    caption: 'Agent 3 dựng clip Motion 1080×1920 bằng Remotion và tách phiếu quay cho cảnh HUMAN.',
  },
};

/**
 * S03 · Visual 3-Agent Pipeline with custom Pixel-Art Agent Avatars,
 * luminous flow connectors, scannable task chips, and real Web Studio screenshots.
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
          <span>S03 · BỘ BA AGENT CHUYÊN BIỆT</span>
        </div>
        <h2 id="agents-heading" className="lp-h2">
          Ba Agent, ba việc rõ ràng.
          <br />
          <span className="lp-h2--luminous">Ba cổng dừng ở tay bạn.</span>
        </h2>
        <p className="lp-lead" style={{ maxWidth: 600 }}>
          Mỗi Agent xử lý một khâu lặp lại — chỉ đi tiếp khi bạn duyệt qua cổng kiểm tra tương ứng.
        </p>

        {/* Visual 3-Agent Connected Pipeline Rail */}
        <div className="agents-pipeline" role="tablist" aria-label="Ba Agent và ba cổng duyệt">
          {AGENT_STOPS.map((stop, idx) => {
            const selected = stop.id === active.id;
            return (
              <React.Fragment key={stop.id}>
                <button
                  type="button"
                  role="tab"
                  id={`tab-${stop.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${stop.id}`}
                  onClick={() => setSelectedId(stop.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="agent-node"
                >
                  <div className="agent-node__head">
                    <div className={`agent-avatar ${selected ? 'agent-avatar--active' : ''}`}>
                      <AgentPixelIcon agentId={stop.id} active={selected} size={32} />
                    </div>
                    <div className="agent-node__status">
                      <span
                        className={`agent-live-dot ${selected ? 'agent-live-dot--active' : ''}`}
                        aria-hidden="true"
                      />
                      <span className="tabular">{stop.stepNumber}</span>
                    </div>
                  </div>

                  <div className="agent-node__title">{stop.name}</div>
                  <div className="agent-node__task">{stop.shortTask}</div>

                  <div className="agent-node__gate-pill">
                    <ShieldCheck size={13} aria-hidden="true" />
                    <span>{stop.gateShort}</span>
                  </div>
                </button>

                {idx < AGENT_STOPS.length - 1 ? (
                  <div className="agent-connector" aria-hidden="true">
                    <span className="agent-connector__line">
                      <span className="agent-connector__pulse" />
                    </span>
                    <ArrowRight size={14} className="agent-connector__arrow" />
                  </div>
                ) : null}
              </React.Fragment>
            );
          })}
        </div>

        {/* Active Agent Detail Stage: Real Web Studio Screen + Scannable Task Chips + Human Gate */}
        <div
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="lp-card agent-stage"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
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
            {/* Compact Agent Identity + Input -> Output Flow Pill */}
            <div className="agent-stage-head">
              <div className="agent-avatar agent-avatar--sm agent-avatar--active">
                <AgentPixelIcon agentId={active.id} active size={22} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="agent-stage-head__name">{active.name}</div>
                <div className="agent-stage-head__io">{active.ioFlow}</div>
              </div>
            </div>

            {/* 3 Clean Scannable Task Rows (no dense bullet wall) */}
            <div className="agent-task-grid">
              {active.tasks.map((task) => (
                <div key={task.label} className="agent-task-row">
                  <span className="agent-task-row__icon" aria-hidden="true">
                    <Check size={13} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="agent-task-row__label">{task.label}</div>
                    <div className="agent-task-row__detail">{task.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Human Decision Gate Card */}
            <div className="agent-gate-card">
              <div className="agent-gate-card__title">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>{active.gateName}</span>
              </div>
              <p className="agent-gate-card__body">{active.humanDecides}</p>
            </div>
          </div>
        </div>
      </div>

      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </section>
  );
};
