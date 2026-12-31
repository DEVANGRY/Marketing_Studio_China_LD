# Báo cáo LP0 & LP1 · So sánh hai hướng Hero A/B (Chờ chọn hướng)

> **Trạng thái:** **CHỜ CHỦ DỰ ÁN CHỌN HƯỚNG HERO** (dừng đúng mốc LP1 theo [LANDING_PAGE_DESIGN_PLAN.md](file:///d:/Marketing_Agent/Plane/LANDING_PAGE_DESIGN_PLAN.md); chưa mở rộng sang toàn trang LP2–LP4).

---

## 1. Gói và quyết định thiết kế đang áp dụng

- **Gói thực hiện:** `LP0` (Chất liệu, kiểm tra skill, 6 tham chiếu mỹ thuật, sổ quyền tài sản — xem [LP0_BRIEF_AND_ASSETS.md](file:///d:/Marketing_Agent/landing/docs/LP0_BRIEF_AND_ASSETS.md)) + `LP1` (Hai phương án Hero A/B khác biệt thực sự về bố cục, nhịp chữ, hệ màu và cách kể chuyện).
- **Câu chuyện chung dùng công bằng cho cả A và B:** Một ví dụ tổng hợp duy nhất (0% PII, không dùng clip nền tảng ngoài): Marketer Việt Nam chép từng tin nhắn khách hàng vào bảng tính → đối chiếu nguồn tại `00:02.4` → rút gọn thành câu mở đầu `"Bạn vẫn chép từng phản hồi?"` → đưa vào khung dọc 9:16 với bảng 3 nhóm (`Hỏi giá`, `Tư vấn`, `Đặt mua`) và ghi rõ phần quay thật thuộc quyền duyệt của người dùng.
- **Ranh giới mã nguồn:** 100% mã nguồn, tài liệu và ảnh nằm độc lập trong `landing/`. Không chỉnh sửa `web/`, `remotion/`, `src/`, `data/`, `.env` hay bất kỳ lockfile nào khác.

## 2. Kết quả người xem có thể tự thao tác ngay ở LP1

1. Chuyển đổi trực tiếp giữa **Hướng A (Bàn dựng trong bóng tối)** và **Hướng B (Tạp chí chuyển động sáng → tối)**, thử biến thể tiêu đề ngắn (`"Giữ ý hay. Kể bằng lời của bạn."`) và chế độ **tắt chuyển động (`prefers-reduced-motion`)** trên thanh review nổi dưới màn hình.
2. Bấm **Thử sửa một câu** trên cả hai hướng để gõ câu tiếng Việt mới (hỗ trợ bộ gõ IME, có đếm ký tự, không cắt chữ) hoặc chọn 3 mẫu (`Hỏi thẳng`, `Nêu vấn đề`, `Đưa ra kết quả`) và thấy khung dọc 9:16 cập nhật ngay.
3. Chạy / tạm dừng / phát lại đạo diễn 8 giây (`00:01.2` → `00:08.0`), nhảy từng mốc bằng 5 nút timecode, và trên Hướng B bấm **Thử chuyển nền Studio tối** để trải nghiệm nhịp chuyển từ giấy sáng sang nền tối của Studio.

## 3. File và tài sản tạo mới, tình trạng quyền sử dụng

- `landing/` (ứng dụng Vite + React + TypeScript độc lập): `index.html`, `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `vitest.config.ts`, `public/favicon.svg`, `public/fonts/*` (WOFF2 `Be Vietnam Pro` + `JetBrains Mono` theo giấy phép mở OFL 1.1).
- `landing/src/`: `content/vi.ts`, `content/demo.ts`, `motion/useHeroDirector.ts`, `sections/HeroDarkRoom.tsx`, `sections/HeroEditorialMotion.tsx`, `styles/tokens.css`, `styles/hero-a.css`, `styles/hero-b.css`, `App.tsx`, `main.tsx`.
- `landing/tests/`: `setup.ts`, `lp1_heroes.test.tsx`.
- `landing/docs/`: `LP0_BRIEF_AND_ASSETS.md`, `LP1_HERO_REVIEW_REPORT.md`, `evidence_lp1/*.png`, `evidence_lp1/playwright_lp1_summary.json`.
- **Tình trạng quyền:** 100% nội dung và đồ họa SVG/CSS tự tạo tổng hợp; font tự host theo OFL 1.1; không dùng screenshot nội bộ của Web Studio hay video từ nền tảng bên thứ ba.

## 4. Skill đã dùng và tác động cụ thể

- **Skill có sẵn trên máy đã áp dụng:** `web-design-guidelines` (bàn phím, skip-link, focus ring, `Esc` đóng menu di động, contrast, `prefers-reduced-motion`), `vercel-react-best-practices` (tách cập nhật thanh playhead sang CSS custom property `--hero-progress` trên DOM ref để không re-render toàn cây React mỗi frame), `writing-guidelines` (giọng văn trực tiếp, không phóng đại tính năng).
- **4 skill nguồn ngoài chưa cài trên máy** (`high-end-visual-design`, `frontend-design`, `copywriting`, `remotion-best-practices`): không tự cài toàn máy; đã áp dụng trực tiếp chuẩn nghệ thuật, bảng loại bỏ ở mục 2.3 và copy ở mục 5 của brief.

## 5. Cách chạy, ảnh desktop và mobile

```powershell
Set-Location 'd:\Marketing_Agent\landing'
npm run dev
```

Mở trình duyệt:
- Hướng A: `http://127.0.0.1:5175/?variant=a`
- Hướng B: `http://127.0.0.1:5175/?variant=b`
- Chế độ sạch (ẩn thanh review LP1): thêm `&clean=1`

### Bằng chứng ảnh chụp (Chromium Playwright trên bản build production `dist/`)

| Kích thước & trạng thái | Hướng A · Bàn dựng tối | Hướng B · Tạp chí chuyển động |
|---|---|---|
| Desktop `1440×900` (tĩnh frame chốt) | [hero_a_1440x900_static.png](file:///d:/Marketing_Agent/landing/docs/evidence_lp1/hero_a_1440x900_static.png) | [hero_b_1440x900_static.png](file:///d:/Marketing_Agent/landing/docs/evidence_lp1/hero_b_1440x900_static.png) |
| Desktop `1440×900` (sau tương tác đổi câu) | [hero_a_1440x900_after_interaction.png](file:///d:/Marketing_Agent/landing/docs/evidence_lp1/hero_a_1440x900_after_interaction.png) | [hero_b_1440x900_after_interaction.png](file:///d:/Marketing_Agent/landing/docs/evidence_lp1/hero_b_1440x900_after_interaction.png) |
| Laptop `1280×720` | [hero_a_1280x720.png](file:///d:/Marketing_Agent/landing/docs/evidence_lp1/hero_a_1280x720.png) | [hero_b_1280x720.png](file:///d:/Marketing_Agent/landing/docs/evidence_lp1/hero_b_1280x720.png) |
| Di động `390×844` (tĩnh) | [hero_a_390x844_static.png](file:///d:/Marketing_Agent/landing/docs/evidence_lp1/hero_a_390x844_static.png) | [hero_b_390x844_static.png](file:///d:/Marketing_Agent/landing/docs/evidence_lp1/hero_b_390x844_static.png) |
| Di động `390×844` (sau tương tác) | [hero_a_390x844_after_interaction.png](file:///d:/Marketing_Agent/landing/docs/evidence_lp1/hero_a_390x844_after_interaction.png) | [hero_b_390x844_after_interaction.png](file:///d:/Marketing_Agent/landing/docs/evidence_lp1/hero_b_390x844_after_interaction.png) |

## 6. Lệnh test, số đo và mục chưa kiểm chứng

| Kiểm tra | Kết quả | Chi tiết |
|---|---|---|
| `npm run typecheck` (`landing/`) | PASS | 0 lỗi TypeScript strict |
| `npm test` (`landing/`, Vitest) | 3/3 PASS | Hướng A edit/beat, Hướng B triptych/dark toggle/preset, reduced-motion |
| `npm run build` (`landing/`) | PASS (`3.61s`) | JS ban đầu: **`54.07 kB` gzip** (ngân sách mục 8: ≤180 KB), CSS: **`4.80 kB` gzip**, HTML: `0.50 kB` gzip |
| Playwright Chromium (`1440×900`, `1280×720`, `390×844`) | PASS | `0` console error, `0` page error, `0` failed request, `6/6` không tràn ngang, `Be Vietnam Pro` & `JetBrains Mono` offline nạp 100%, `prefers-reduced-motion` tắt autoplay trên cả A và B |
| Git hygiene (`landing/node_modules`) | PASS | `0` file untracked nhờ quy tắc `**/node_modules/` đã có ở `.gitignore` |
| **Chưa kiểm chứng ở LP1** | Chưa chạy | Chưa quay clip MP4 8–12s bằng video thật (LP1 dùng prototype tương tác chạy thực tế trong trình duyệt), chưa test Safari iPhone / Android máy thật, chưa chạy thử 5 người dùng mục tiêu (thuộc LP4) |

## 7. Chấm điểm tham khảo theo thang 60 điểm (Mục 12 · chỉ 3 mục mỹ thuật đầu)

> **Lưu ý trung thực:** Điểm dưới đây do AI tự đánh giá để làm cơ sở thảo luận, **không thay thế quyết định duyệt của chủ dự án**.

| Tiêu chí (Thang 60) | Hướng A · Bàn dựng tối | Hướng B · Tạp chí chuyển động | Nhận xét so sánh |
|---|---:|---:|---|
| 1. Hình chủ đạo và bản sắc (`/25`) | **23 / 25** | **22 / 25** | Hướng A có dấu hiệu bàn dựng video cực rõ (dải filmstrip + cầu lời Việt vươn ra ngoài khung + viewfinder 9:16). Hướng B rất ấn tượng về độ táo bạo tạp chí sáng → tối và dễ hiểu quy trình 3 bước, nhưng cảm giác “phòng dựng video” hơi phân tán hơn thành 3 khung ngang. |
| 2. Typography, lưới, khoảng thở, màu (`/20`) | **18 / 20** | **18 / 20** | Cả hai đều đọc tiếng Việt rất sắc nét (`Be Vietnam Pro`), không cắt dấu, đủ khoảng thở và không tràn ngang ở cả 1440/1280/390. Hướng B nổi bật ở tương phản giấy ấm `#F3F1EA` với cổng Studio tối `#0E1113`. |
| 3. Đạo diễn chuyển động (`/15`) | **13 / 15** | **12 / 15** | Hướng A nối trực tiếp vạch phát mint chạy trên dải nguồn → đổi chữ ở cầu nối → đưa câu vào khung 9:16 trong một không gian thống nhất. Hướng B rõ từng cột nhưng vạch phát đứng tách biệt ở Panel 01. |
| **Tổng điểm tham khảo (`/60`)** | **54 / 60** | **52 / 60** | Cả hai đều tránh hoàn toàn lối mòn SaaS generic (0 bento lặp, 0 gradient tím, 0 dashboard thu nhỏ). |

### Điểm yếu trung thực của từng hướng

- **Điểm yếu của Hướng A (phương án đề xuất chọn):**
  1. Ở trạng thái tĩnh ban đầu, lớp filmstrip + cầu lời thoại + khung 9:16 xếp chồng đòi hỏi cân chỉnh vị trí cẩn thận trên mọi breakpoint trung gian (ví dụ 1024px–1180px).
  2. Trên màn hình rất sáng ngoài trời, nền tối `#0B0D0E` có thể kém độ nổi bật tổng thể hơn nền giấy sáng của Hướng B.
  3. Hiện sân khấu 9:16 dùng mô phỏng HTML/CSS nhẹ để giữ bundle 54 kB; ở LP2 cần làm giàu thêm cảm giác hình ảnh/video thật trong dải nguồn để tăng độ “đã mắt”.
- **Điểm yếu của Hướng B:**
  1. Ở laptop `1280×720`, chiều cao của tiêu đề broadsheet 2 tầng đẩy phần đáy của 3 khung triptych xuống hơi sát mép dưới `720px` (cần cuộn nhẹ mới thấy thanh điều khiển bên dưới).
  2. Chuyển nền từ giấy sáng sang nền tối khi cuộn sang S02/Studio nếu không làm thật mượt ở LP2–LP3 có thể gây cảm giác gắt mắt với một số người dùng.

## 8. Đề xuất & Cổng quyết định (DỪNG CHỜ CHỌN HERO)

- **Đề xuất:** Chọn **Hướng A · Bàn dựng trong bóng tối** làm trục chính cho toàn trang vì:
  1. Nối mạch trực tiếp 100% với bản sắc **Dark Creative Studio** của Web Studio mà bạn đang xây dựng.
  2. Tạo ra một khung hình đặc trưng duy nhất (vạch phát mint + dải nguồn + cầu lời Việt vươn khỏi khung + sân khấu 9:16) có thể tái sử dụng xuyên suốt S02 (scroll story), S04 (demo sửa câu) và S06 (kết trang).
  3. Vừa vặn hoàn hảo trên cả `1440×900`, `1280×720` và hiển thị ngay khung 9:16 trên `390×844`.
- **Bạn chọn:**
  - **Chọn Hướng A** → khóa token/nhịp Hướng A và bắt đầu **LP2** (Hero hoàn chỉnh + S02 chuyển cảnh cuộn + S04 Demo tương tác hoàn chỉnh).
  - **Chọn Hướng B** → khóa hệ Tạp chí sáng → tối và thiết kế S02 cuộn chuyển cảnh sang Studio tối ở **LP2**.
  - **Hoặc kết hợp điểm hay** (ví dụ: giữ bố cục & nền tối Hướng A, hoặc mượn cách đánh số 3 bước `01 Nguồn / 02 Lời Việt / 03 Cảnh dựng` từ Hướng B).
