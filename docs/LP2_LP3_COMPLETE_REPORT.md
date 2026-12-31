# Báo cáo Hoàn thiện Landing Page · S00–S06 (Bản đầy đủ theo Hướng A đã chỉnh)

> **Quyết định thiết kế đang áp dụng:** Kế thừa 100% Hướng A **Bàn dựng đại dương sáng tối** mà chủ dự án đã tinh chỉnh (`HeroLight.tsx` 37 nét sóng ánh sáng + nền `#091628`/`#101e34`/`#102a38` + tiêu đề ánh sáng gradient `#87ffcc → #61e7ef → #98bcff`) và mở rộng đồng bộ xuyên suốt toàn bộ 7 phần `S00`–`S06`.

---

## 1. Kết quả người xem có thể tự thao tác xuyên suốt trang

1. **S00 · Thanh điều hướng thông minh ([Navigation.tsx](file:///d:/Marketing_Agent/landing/src/sections/Navigation.tsx)):** Tự thu gọn khi cuộn, chỉ hiện nút mint **Thử sửa một câu** trên header sau khi CTA Hero đã cuộn khỏi màn hình (`IntersectionObserver`), menu di động đóng bằng `Esc` và trả focus.
2. **S01 · Hero ([HeroDarkRoom.tsx](file:///d:/Marketing_Agent/landing/src/sections/HeroDarkRoom.tsx) + [HeroLight.tsx](file:///d:/Marketing_Agent/landing/src/motion/HeroLight.tsx)):** Giữ trọn bản bạn đã tinh chỉnh; nút **Thử sửa một câu** cuộn mượt tới `#demo`, nút **Xem quy trình** cuộn tới `#quy-trinh`, và câu người dùng sửa ở S04 tự đồng bộ lại vào khung 9:16 của Hero.
3. **S02 · Câu chuyện cuộn 5 bước ([StoryScrollSection.tsx](file:///d:/Marketing_Agent/landing/src/sections/StoryScrollSection.tsx)):** Khung bên phải cố định hiển thị **ảnh chụp thật từ Web Studio** tương ứng từng bước (`S01 Thư viện` → `S04 Đối chiếu video & lời Việt` → `S05 Motion cảnh mở đầu` → `Gate 2 Rà rủi ro & bấm giờ` → `S05 Motion AUTO & Cảnh quay thật 02b` có nút chuyển nhanh 2 ảnh ngay trên khung), tất cả đều bấm phóng to qua [ImageLightbox.tsx](file:///d:/Marketing_Agent/landing/src/ui/ImageLightbox.tsx) (`Esc` đóng và trả focus).
4. **S03 · Ba Agent & Ba điểm dừng con người ([AgentsGatesSection.tsx](file:///d:/Marketing_Agent/landing/src/sections/AgentsGatesSection.tsx)):** Dải 3 trạm tương tác bằng chuột hoặc mũi tên `ArrowLeft`/`ArrowRight`, mỗi Agent đi kèm **ảnh chụp Web Studio thực tế** bấm phóng to được và tách bạch **Việc AI hỗ trợ** vs **Quyết định của bạn (Gate 1 / Gate 2 / Gate 3)**. Ghi rõ Gate 3 do con người hoàn thiện.
5. **S04 · Demo tương tác trực tiếp ([InteractiveDemoSection.tsx](file:///d:/Marketing_Agent/landing/src/sections/InteractiveDemoSection.tsx) + lazy [DemoStageEngine.tsx](file:///d:/Marketing_Agent/landing/src/demo/DemoStageEngine.tsx)):**
   - 3 mẫu câu (`Hỏi thẳng`, `Nêu vấn đề`, `Đưa ra kết quả` — mẫu cuối ưu tiên hiển thị bảng 3 nhóm phản hồi).
   - Sửa câu tiếng Việt tự do (hỗ trợ bộ gõ IME, debounce `140ms`, đo chiều cao thực để cảnh báo tràn khung mà không tự cắt chữ, không render HTML thô).
   - Nút **Phát cảnh của tôi** chạy hoạt cảnh 6 giây, **Tạm dừng**, **Phát lại**, **Khung an toàn 9:16**, **Đặt lại**, có `ErrorBoundary` bản xem tĩnh giữ nguyên câu người dùng gõ nếu trình xem lỗi.
6. **S05 · Trước & Sau + Bộ sưu tập 5 cảnh r004 thực tế ([BeforeAfterProofSection.tsx](file:///d:/Marketing_Agent/landing/src/sections/BeforeAfterProofSection.tsx)):** Đặt cạnh nhau 2 màn hình Web Studio thật (`S04 Biên tập` vs `S05 Cảnh 02b quay màn hình thật`) + **bộ sưu tập 5 khung hình dọc 9:16 trích trực tiếp từ 5 clip MP4 Remotion Pixel Art bản `r004`** (`scene_01`, `scene_02a`, `scene_03`, `scene_04`, `scene_05`) đều bấm phóng to được; dải thông số `r004` phân biệt rõ `6 cảnh (5 AUTO + 1 quay thật 02b)`, `47,5 giây clip AUTO`, `55 / 60 giây hình dự kiến / lời dự kiến`.
7. **S06 · Ba câu hỏi ngắn, Kết trang vạch phát & Footer ([FaqFinaleSection.tsx](file:///d:/Marketing_Agent/landing/src/sections/FaqFinaleSection.tsx)):** 3 FAQ trung thực về sửa lời, tự quay và quyền riêng tư; khối kết **“Nếu là bạn, bạn sẽ mở đầu thế nào?”** đặt vạch phát mint ngay trước **đúng câu người dùng vừa sửa ở S04** và đổi CTA thành **Thử câu khác**.

### Danh mục 12 tài sản WebP thực tế của dự án (`landing/public/showcase/`, tổng ~560 KB, đều dùng `loading="lazy"`)
- **7 màn hình Web Studio (dữ liệu mẫu đã kiểm duyệt W1.1, 1280px):** `studio-library.webp`, `studio-script-editor.webp`, `studio-gate2-risk.webp`, `studio-motion-scene01.webp`, `studio-motion-workflow.webp`, `studio-human-02b.webp`, `studio-theater.webp`.
- **5 khung hình dọc 9:16 trích từ clip MP4 `r004` đã render bằng Remotion (540×960):** `clip-01-hook.webp`, `clip-02a-sequence.webp`, `clip-03-components.webp`, `clip-04-classification.webp`, `clip-05-cta.webp`.

## 2. Kết quả kiểm thử, hiệu năng & ranh giới an toàn

| Kiểm tra | Kết quả | Chi tiết đo được |
|---|---|---|
| `npm run typecheck` (`landing/`) | PASS | 0 lỗi TypeScript strict |
| `npm test` (`landing/`, Vitest) | **8/8 PASS** | `lp1_heroes.test.tsx` (3) + `landing_full.test.tsx` (5): H1 duy nhất, đổi Agent bằng bàn phím, sửa câu tiếng Việt + ký tự HTML an toàn + cảnh báo tràn + đồng bộ S06 Finale + FAQ + ảnh thật S02/S05 + chuyển AUTO/HUMAN Bước 5 + mở/đóng `ImageLightbox` bằng `Esc` |
| `npm run build` (`landing/`) | PASS (`1.94s`) | JS chính: **`66.37 kB` gzip** + lazy `DemoStageEngine`: **`1.81 kB` gzip** (ngân sách mục 8: ≤180 kB); CSS: `8.81 kB` gzip; HTML: `0.50 kB` gzip |
| Playwright Chromium (`1440×900`, `1280×720`, `1024×768`, `390×844`) | PASS | `0` console error, `0` page error, `0` failed request; `4/4` kích thước `scrollWidth === clientWidth` (0 tràn ngang); `all_images_ok: true` (`naturalWidth > 0` toàn bộ ảnh); xác nhận Sticky Nav CTA, chuyển AUTO/HUMAN Bước 5, mở/đóng `ImageLightbox` bằng `Esc`, đồng bộ S04 → S06 |
| Ranh giới mã nguồn | Đạt 100% | Chỉ thay đổi trong `landing/`; không chạm `web/`, `remotion/`, `src/`, `data/`, `.env`; không gọi Gemini hay localhost |

## 3. Bằng chứng ảnh chụp toàn trang (Chromium trên bản build production)

- **S01 Hero (hệ thẩm mỹ bạn chỉnh):** [1440×900](file:///d:/Marketing_Agent/landing/docs/evidence_full/s01_hero_1440x900.png) · [1280×720](file:///d:/Marketing_Agent/landing/docs/evidence_full/s01_hero_1280x720.png) · [390×844](file:///d:/Marketing_Agent/landing/docs/evidence_full/s01_hero_390x844.png)
- **S02 Story cuộn với ảnh thật Web Studio:** [Bước 2 Đối chiếu lời Việt (1440×900)](file:///d:/Marketing_Agent/landing/docs/evidence_full/s02_story_step2_1440x900.png) · [Bước 5 Motion AUTO/HUMAN (1440×900)](file:///d:/Marketing_Agent/landing/docs/evidence_full/s02_story_step5_1440x900.png) · [Lightbox phóng to Cảnh 02b](file:///d:/Marketing_Agent/landing/docs/evidence_full/lightbox_open_1440x900.png) · [Di động 390×844](file:///d:/Marketing_Agent/landing/docs/evidence_full/s02_story_390x844.png)
- **S03 Ba Agent & Ba Gate (kèm ảnh Web Studio thật):** [1440×900](file:///d:/Marketing_Agent/landing/docs/evidence_full/s03_agents_1440x900.png)
- **S04 Demo tương tác (đã sửa câu + bật Khung an toàn 9:16):** [1440×900](file:///d:/Marketing_Agent/landing/docs/evidence_full/s04_demo_1440x900.png)
- **S05 Trước/Sau & 5 khung hình dọc r004 thật:** [Web Studio Trước/Sau (1440×900)](file:///d:/Marketing_Agent/landing/docs/evidence_full/s05_proof_1440x900.png) · [5 khung hình dọc r004 (1440×900)](file:///d:/Marketing_Agent/landing/docs/evidence_full/s05_r004_gallery_1440x900.png) · [Di động 390×844](file:///d:/Marketing_Agent/landing/docs/evidence_full/s05_gallery_390x844.png)
- **S06 FAQ & Kết trang lặp lại câu vừa sửa:** [1440×900](file:///d:/Marketing_Agent/landing/docs/evidence_full/s06_finale_1440x900.png)

## 4. Cách mở xem trực tiếp & phần còn lại cho vòng LP4 (phát hành)

```powershell
Set-Location 'd:\Marketing_Agent\landing'
npm run dev
```

Mở `http://127.0.0.1:5175` (hoặc chạy `npm run build; npm run preview` rồi mở `http://127.0.0.1:4175`).

- **Chưa kiểm chứng ở bước này (dành cho LP4 trước khi deploy công khai):**
  - Chưa chạy Lighthouse mobile 3 lượt và DevTools trace 10 giây đo % frame `<20ms`.
  - Chưa kiểm thử trên máy thật iPhone Safari / Android Chrome và chưa thử nghiệm 5 người dùng mục tiêu.
  - Chưa thêm ảnh chia sẻ mạng xã hội `1200×630` (`og:image`) và domain thật / canonical URL (chỉ đặt khi bạn quyết định deploy công khai).
