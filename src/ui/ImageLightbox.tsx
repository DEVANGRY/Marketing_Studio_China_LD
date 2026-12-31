import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt: string;
  title: string;
  caption?: string;
}

interface ImageLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({ image, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!image) return;
    prevFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocusRef.current?.focus();
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="lp-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={image.title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lp-lightbox__card">
        <div className="lp-lightbox__bar">
          <div>
            <div className="lp-lightbox__title">{image.title}</div>
            {image.caption ? <div className="lp-lightbox__cap">{image.caption}</div> : null}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="lp-lightbox__close"
            onClick={onClose}
            aria-label="Đóng ảnh phóng to"
          >
            <X size={18} />
          </button>
        </div>
        <div className="lp-lightbox__body">
          <img src={image.src} alt={image.alt} className="lp-lightbox__img" />
        </div>
      </div>
    </div>
  );
};
