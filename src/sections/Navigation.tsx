import React, { useEffect, useRef, useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { BRAND_NAME, NAV_LINKS } from '../content/vi';

interface NavigationProps {
  showStickyCta: boolean;
  isScrolled: boolean;
  onJumpToDemo: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  showStickyCta,
  isScrolled,
  onJumpToDemo,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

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

  return (
    <>
      <header className={`lp-nav ${isScrolled ? 'lp-nav--compact' : ''}`}>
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
                    onJumpToDemo();
                  }
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {showStickyCta ? (
              <button type="button" className="lp-nav__cta" onClick={onJumpToDemo}>
                <Sparkles size={14} aria-hidden="true" />
                Thử sửa một câu
              </button>
            ) : (
              <div className="hero-a-nav__status">
                <span className="hero-a-nav__dot" aria-hidden="true" />
                <span className="tabular">BẢN GIỚI THIỆU · TRÌNH DUYỆT</span>
              </div>
            )}

            <button
              ref={menuBtnRef}
              type="button"
              className="hero-a-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="lp-mobile-menu"
              aria-label={menuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <nav id="lp-mobile-menu" className="mobile-menu-a" aria-label="Menu di động">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                setMenuOpen(false);
                if (link.href === '#demo') {
                  e.preventDefault();
                  onJumpToDemo();
                }
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </>
  );
};
