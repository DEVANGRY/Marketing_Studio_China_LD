import React, { memo, useEffect, useRef } from 'react';

// A bundle of fine curves narrows into a single stroke between the two edit panels.
const lines = Array.from({length: 37}, (_, i) => {
  const t = i / 36;
  return `M -80 ${690 + 300*t}
    C 340 ${570 + 510*t}, 480 ${820 - 480*t}, 810 ${422 + 22*t}
    S 1190 ${60 + 690*t}, 1530 ${42 + 220*t}`;
});

type Props = { shell: React.RefObject<HTMLDivElement>; reduced: boolean };

export const HeroLight = memo(function HeroLight({shell, reduced}: Props) {
  const light = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = shell.current;
    const layer = light.current;
    if (!root || !layer || reduced) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const rows = root.querySelectorAll<HTMLElement>('.hero-a-h1 > span');
    let frame = 0;
    let x = 0, y = 0;
    const draw = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const bounds = Array.from(rows, row => row.getBoundingClientRect());
      const px = x - rect.left, py = y - rect.top;
      layer.style.setProperty('--beam-x', px + 'px');
      layer.style.setProperty('--beam-y', py + 'px');
      layer.style.setProperty('--drift-x', (px / rect.width - 0.5) * 32 + 'px');
      layer.style.setProperty('--drift-y', (py / rect.height - 0.5) * 60 + 'px');
      rows.forEach((row, i) => {
        row.style.setProperty('--glint-x', x - bounds[i].left + 'px');
        row.style.setProperty('--glint-y', y - bounds[i].top + 'px');
      });
      layer.classList.add('is-lit');
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !fine.matches) return;
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const reset = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      layer.classList.remove('is-lit');
      rows.forEach(row => row.style.removeProperty('--glint-x'));
    };
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    window.addEventListener('scroll', reset, { passive: true });
    return () => {
      reset();
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      window.removeEventListener('scroll', reset);
    };
  }, [reduced, shell]);

  return (
    <div ref={light} className="hero-a-light" aria-hidden="true">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="wave-ink">
            <stop stopColor="#74a8ff" stopOpacity=".65" />
            <stop offset=".27" stopColor="#569aff" stopOpacity=".08" />
            <stop offset=".48" stopColor="#54b9ff" stopOpacity=".45" />
            <stop offset=".57" stopColor="#a3fff2" />
            <stop offset=".73" stopColor="#6fffe0" stopOpacity=".48" />
            <stop offset="1" stopColor="#82bcff" stopOpacity=".85" />
          </linearGradient>
        </defs>
        <g stroke="url(#wave-ink)" strokeWidth=".85">
          {lines.map((path, i) => <path key={i} d={path} opacity={i % 12 === 0 ? .82 : .38} />)}
        </g>
      </svg>
      <div className="hero-a-beam" />
    </div>
  );
});
