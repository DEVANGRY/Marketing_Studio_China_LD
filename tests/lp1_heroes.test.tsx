import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HeroDarkRoom } from '../src/sections/HeroDarkRoom';
import { HeroEditorialMotion } from '../src/sections/HeroEditorialMotion';

describe('LP1 Hero A & Hero B Prototypes', () => {
  it('Direction A renders Vietnamese promise, updates 9:16 stage on hook edit, and supports beat jumping', async () => {
    render(
      <HeroDarkRoom
        headlineVariant="primary"
        forceReducedMotion={false}
        disableAutoplay={true}
        initialBeat={4}
      />
    );

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Từ video tham khảo');
    expect(screen.getByText(/Cảnh quay thật: Bạn duyệt/i)).toBeTruthy();

    // Click primary CTA -> opens inline quick hook editor
    fireEvent.click(screen.getByRole('button', { name: /Thử sửa một câu/i }));
    const input = screen.getByPlaceholderText(/Nhập câu mở đầu tiếng Việt/i) as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Đổi câu mở đầu ngay trên khung dọc?' } });

    await waitFor(() => {
      expect(screen.getAllByText(/Đổi câu mở đầu ngay trên khung dọc\?/i).length).toBeGreaterThanOrEqual(1);
    });

    // Click beat 00:01.2
    fireEvent.click(screen.getByRole('button', { name: '00:01.2' }));
    expect(screen.getByText(/Dải hình nguồn lộ thao tác/i)).toBeTruthy();
  });

  it('Direction B renders 3-frame editorial triptych, toggles Studio Dark mode, and updates hook live', async () => {
    render(
      <HeroEditorialMotion
        headlineVariant="primary"
        forceReducedMotion={true}
        disableAutoplay={true}
        initialBeat={4}
      />
    );

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('đến kịch bản của bạn.');
    expect(screen.getByText(/01 · NGUỒN/i)).toBeTruthy();
    expect(screen.getByText(/02 · LỜI VIỆT/i)).toBeTruthy();
    expect(screen.getByText(/03 · CẢNH DỰNG/i)).toBeTruthy();

    // Toggle light-paper -> Studio Dark preview
    const darkToggle = screen.getByRole('button', { name: /Thử chuyển nền Studio tối/i });
    fireEvent.click(darkToggle);
    expect(screen.getByRole('button', { name: /Về nền giấy sáng/i })).toBeTruthy();

    // Edit hook via preset "Đưa ra kết quả"
    fireEvent.click(screen.getByRole('button', { name: /Thử sửa một câu/i }));
    fireEvent.click(screen.getByRole('button', { name: /Đưa ra kết quả/i }));
    await waitFor(() => {
      expect(screen.getAllByText(/Xem ba nhóm phản hồi trong một bảng\./i).length).toBeGreaterThanOrEqual(1);
    });
  });

  it('Respects reduced motion mode without autoplay', () => {
    render(
      <HeroDarkRoom
        headlineVariant="short"
        forceReducedMotion={true}
        disableAutoplay={false}
      />
    );
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Giữ ý hay.');
    // When reducedMotion=true, play button offers manual replay instead of running automatically
    expect(screen.getByRole('button', { name: /Phát đoạn minh họa/i })).toBeTruthy();
  });
});
