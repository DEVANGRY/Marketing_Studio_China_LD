import React, { useState } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import { BRAND_NAME, FAQ_ITEMS } from "../content/vi";

interface FaqFinaleSectionProps {
    currentHookText: string;
    hasInteractedDemo: boolean;
    onJumpToDemo: () => void;
}

/**
 * S06 · 3 Honest FAQs + Signature Playhead Finale echoing the user's edited hook + Minimal Footer.
 */
export const FaqFinaleSection: React.FC<FaqFinaleSectionProps> = ({
    currentHookText,
    hasInteractedDemo,
    onJumpToDemo,
}) => {
    const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

    return (
        <>
            <section
                id="cau-hoi"
                aria-labelledby="faq-heading"
                className="lp-section lp-section--deep"
            >
                <div className="lp-container">
                    <div className="lp-eyebrow">
                        <span>S06 · CÂU HỎI THƯỜNG GẶP</span>
                    </div>
                    <h2 id="faq-heading" className="lp-h2">
                        Ba câu hỏi rõ ràng trước khi bạn thử.
                    </h2>

                    <div className="faq-list">
                        {FAQ_ITEMS.map((item) => {
                            const isOpen = openId === item.id;
                            return (
                                <div key={item.id} className="faq-item">
                                    <button
                                        type="button"
                                        className="faq-trigger"
                                        aria-expanded={isOpen}
                                        aria-controls={`ans-${item.id}`}
                                        onClick={() =>
                                            setOpenId(isOpen ? null : item.id)
                                        }
                                    >
                                        <span>{item.question}</span>
                                        <ChevronDown
                                            size={18}
                                            aria-hidden="true"
                                            style={{
                                                flexShrink: 0,
                                                color: "var(--a-mint)",
                                                transform: isOpen
                                                    ? "rotate(180deg)"
                                                    : "rotate(0deg)",
                                                transition:
                                                    "transform 180ms var(--ease-out)",
                                            }}
                                        />
                                    </button>
                                    {isOpen ? (
                                        <p
                                            id={`ans-${item.id}`}
                                            className="faq-answer"
                                        >
                                            {item.answer}
                                        </p>
                                    ) : null}
                                </div>
                            );
                        })}
                    </div>

                    {/* Signature Playhead Finale */}
                    <div className="finale-band">
                        <div className="lp-eyebrow" style={{ marginBottom: 0 }}>
                            <span>VẠCH PHÁT DỪNG Ở CÂU CỦA BẠN</span>
                        </div>

                        <h2 className="lp-h2" style={{ maxWidth: 680 }}>
                            Nếu là bạn, bạn sẽ mở đầu thế nào?
                        </h2>

                        <div
                            className="finale-playhead-echo"
                            aria-label="Câu mở đầu hiện tại của bạn"
                        >
                            <span
                                className="finale-playhead-bar"
                                aria-hidden="true"
                            />
                            <span>“{currentHookText}”</span>
                        </div>

                        <button
                            type="button"
                            className="btn-a-primary"
                            onClick={onJumpToDemo}
                        >
                            <Sparkles size={16} aria-hidden="true" />
                            {hasInteractedDemo
                                ? "Thử câu khác"
                                : "Thử sửa một câu"}
                        </button>
                    </div>
                </div>
            </section>

            <footer className="lp-footer">
                <div className="lp-container lp-footer__inner">
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                        }}
                    >
                        <span className="wordmark" style={{ fontSize: 15 }}>
                            <span
                                className="wordmark__mark"
                                aria-hidden="true"
                            />
                            <span>{BRAND_NAME}</span>
                        </span>
                        <span>· Quốc Tuấn · Bản thử nghiệm</span>
                    </div>
                    <div>
                        Không theo dõi câu bạn nhập · Không thu email · Không tự
                        tải video lên máy chủ ngoài
                    </div>
                </div>
            </footer>
        </>
    );
};
