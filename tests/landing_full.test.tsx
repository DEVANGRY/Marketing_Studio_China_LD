import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { App } from '../src/App';

describe('Full Marketing Agent Landing Page (S00 – S06)', () => {
  it('renders all sections S00-S06 with single H1 and honest r004 structure', async () => {
    render(<App />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s.length).toBe(1);
    expect(h1s[0].textContent).toContain('Từ video tham khảo');

    // S02 Story
    expect(screen.getByText(/Tìm đúng khoảnh khắc\./i)).toBeTruthy();
    // S03 Agents & Gates
    expect(screen.getByRole('tab', { name: /Agent 1 · Phân tích/i })).toBeTruthy();
    expect(screen.getByRole('tab', { name: /Agent 3 · Sản xuất/i })).toBeTruthy();
    // S04 Demo
    expect(screen.getByText(/Thử viết câu mở đầu của bạn\./i)).toBeTruthy();
    // S05 Proof & r004
    expect(screen.getByText(/47,5 giây/i)).toBeTruthy();
    expect(screen.getByText(/55 \/ 60 giây/i)).toBeTruthy();
    // S06 FAQ & Finale
    expect(screen.getByText(/Nếu là bạn, bạn sẽ mở đầu thế nào\?/i)).toBeTruthy();
  });

  it('S03 switches Agent 1 -> Agent 2 -> Agent 3 via click and keyboard arrows', () => {
    render(<App />);
    const tab1 = screen.getByRole('tab', { name: /Agent 1 · Phân tích/i });
    const tab3 = screen.getByRole('tab', { name: /Agent 3 · Sản xuất/i });

    fireEvent.keyDown(tab1, { key: 'ArrowRight' });
    expect(screen.getAllByText(/Gate 2 · Sửa, đọc thử & chốt lời/i).length).toBeGreaterThanOrEqual(2);

    fireEvent.click(tab3);
    expect(screen.getByText(/Gate 3 là bước kiểm tra bắt buộc của con người/i)).toBeTruthy();
  });

  it('S04 edits Vietnamese hook, echoes it in S06 Finale, updates Finale CTA to "Thử câu khác", and handles long/HTML text safely', async () => {
    render(<App />);
    const textarea = screen.getByPlaceholderText(/Nhập câu mở đầu tiếng Việt/i) as HTMLTextAreaElement;

    // Type text containing HTML characters -> must render safely as literal text, never executed
    const customHook = 'Giữ <script>an toàn</script> và phân loại 3 nhóm khách trong 1 phút?';
    fireEvent.change(textarea, { target: { value: customHook } });

    await waitFor(() => {
      // Finale echoes the user's exact hook sentence
      expect(screen.getByLabelText(/Câu mở đầu hiện tại của bạn/i).textContent).toContain(
        'Giữ <script>an toàn</script>'
      );
      expect(screen.getByRole('button', { name: /Thử câu khác/i })).toBeTruthy();
    });

    // Long string triggers non-destructive overflow warning (does NOT truncate user text)
    expect(screen.getByText(/Vượt vùng hiển thị gọn/i)).toBeTruthy();
    expect(textarea.value).toBe(customHook);

    // Reset restores default hook
    fireEvent.click(screen.getByRole('button', { name: /Đặt lại/i }));
    await waitFor(() => {
      expect(textarea.value).toBe('Bạn vẫn chép từng phản hồi?');
    });
  });

  it('S06 FAQ toggles disclosure cleanly', () => {
    render(<App />);
    const q3 = screen.getByRole('button', { name: /Bản demo có tải video của tôi lên không\?/i });
    fireEvent.click(q3);
    expect(screen.getByText(/không nhận upload và không lưu hay gửi câu bạn gõ/i)).toBeTruthy();
  });

  it('S02 and S05 render real Web Studio / r004 showcase images, switch Step 5 AUTO/HUMAN, and open/close ImageLightbox', () => {
    render(<App />);

    // S02 Step 2 shows real script editor screenshot
    fireEvent.click(screen.getByRole('button', { name: /Xem lời gốc và bản dịch cạnh nhau/i }));
    const step2Img = screen.getByAltText(/Màn hình Biên tập kịch bản 3 cột/i) as HTMLImageElement;
    expect(step2Img.getAttribute('src')).toBe('/showcase/studio-script-editor.webp');

    // S02 Step 5 switches between AUTO workflow and HUMAN 02b screenshot
    fireEvent.click(screen.getByRole('button', { name: /Xem cảnh nào dựng được/i }));
    expect(
      (screen.getByAltText(/cảnh luồng AI Agent chạy trên Remotion/i) as HTMLImageElement).getAttribute('src')
    ).toBe('/showcase/studio-motion-workflow.webp');

    fireEvent.click(screen.getByRole('button', { name: /Cảnh quay thật \(scene_02b\)/i }));
    expect(
      (screen.getByAltText(/cảnh 02b cần quay màn hình thật/i) as HTMLImageElement).getAttribute('src')
    ).toBe('/showcase/studio-human-02b.webp');

    // S05 renders all 5 real r004 Pixel-Art frames
    const expectedClips = [
      '/showcase/clip-01-hook.webp',
      '/showcase/clip-02a-sequence.webp',
      '/showcase/clip-03-components.webp',
      '/showcase/clip-04-classification.webp',
      '/showcase/clip-05-cta.webp',
    ];
    const allImgs = Array.from(document.querySelectorAll('img')).map((img) => img.getAttribute('src'));
    for (const clipSrc of expectedClips) {
      expect(allImgs).toContain(clipSrc);
    }

    // Click a 9:16 r004 card to open ImageLightbox and close with Escape
    fireEvent.click(screen.getByRole('button', { name: /Phóng to scene_01 · 8s/i }));
    expect(screen.getByRole('dialog')).toBeTruthy();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
