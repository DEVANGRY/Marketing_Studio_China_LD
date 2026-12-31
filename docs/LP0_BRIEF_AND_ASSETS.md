# LP0 · Chất liệu, Kiểm tra Skill, Bảng tham chiếu & Sổ tài sản

> **Phạm vi:** Tài liệu nội bộ phục vụ thiết kế `landing/` (không phát hành vào `dist/`).  
> **Đối chiếu:** [LANDING_PAGE_DESIGN_PLAN.md](file:///d:/Marketing_Agent/Plane/LANDING_PAGE_DESIGN_PLAN.md)

---

## 1. Kiểm tra Skill thực tế trên máy (Mục 3)

| Skill trong kế hoạch | Trạng thái trên máy | Cách áp dụng tại LP0–LP1 |
|---|---|---|
| `web-design-guidelines` | **Có sẵn** (`C:\Users\Windows 11\.agents\skills\web-design-guidelines\SKILL.md`) | Đã đọc; dùng rà accessibility, bàn phím, contrast, `prefers-reduced-motion`, touch target ≥44×44px |
| `vercel-react-best-practices` | **Có sẵn** (`C:\Users\Windows 11\.agents\skills\vercel-react-best-practices\SKILL.md`) | Đã đọc; tách state chuyển động khỏi cây React toàn trang, giữ bundle ban đầu nhỏ |
| `writing-guidelines` | **Có sẵn** (`C:\Users\Windows 11\.agents\skills\writing-guidelines\SKILL.md`) | Đã đọc; câu chủ động, không phóng đại tính năng chưa hoàn thiện |
| `vercel-optimize` | **Có sẵn** (`C:\Users\Windows 11\.agents\skills\vercel-optimize\SKILL.md`) | Dành cho vòng kiểm tra build/preview ở LP4 |
| `high-end-visual-design` | **Chưa cài** (nguồn ngoài) | Chưa được phép cài; áp dụng trực tiếp chuẩn nghệ thuật, nhịp khoảng trắng và tiêu chí loại bỏ ở Mục 2 & Mục 4 của brief |
| `frontend-design` | **Chưa cài** (nguồn ngoài) | Áp dụng trực tiếp quy tắc tạo 2 hướng Hero khác biệt thực sự về bố cục, hình chủ đạo và nhịp chữ |
| `copywriting` | **Chưa cài** (nguồn ngoài) | Áp dụng trực tiếp dàn ý copy tiếng Việt ở Mục 1 & Mục 5 của brief |
| `remotion-best-practices` | **Chưa cài** (nguồn ngoài) | Đã đối chiếu phong cách component từ `remotion/src/components/` ở chế độ chỉ đọc; Hero LP1 dùng choreography HTML/SVG/CSS nhẹ (tải `<100KB` gzip), chưa cần nhúng nặng `@remotion/player` vào màn đầu |

---

## 2. Bảng tham chiếu mỹ thuật (6 nguồn · Mục 2.1)

| # | Tham chiếu | Điều học có chọn lọc | Điều chủ động tránh |
|---|---|---|---|
| 1 | [Linear](https://linear.app/) | Phân cấp chữ cực gọn, đường chia 1px tinh tế, mật độ thông tin có kỷ luật, một điểm nhấn ánh sáng duy nhất | Bố cục SaaS quá lạnh thiên về quản lý ticket kỹ thuật; tránh chữ phụ quá mờ khó đọc tiếng Việt |
| 2 | [Runway](https://runwayml.com/) | Đặt khung hình video/sân khấu làm nhân vật chính ngay trên vùng nhìn đầu, tương phản sáng tối sắc nét | Autoplay video nặng nhiều MB hoặc phát nhiều clip song song làm chậm di động |
| 3 | [Raycast](https://www.raycast.com/) | Cách dùng 1 màu nhấn chính nổi bật trên nền tối sâu và phím tắt/nhãn thời gian gọn | Quá nhiều glow rực rỡ và gradient tím/đỏ làm phân tâm khỏi lời thoại |
| 4 | [Framer](https://www.framer.com/) | Trình diễn tương tác trực quan, cho người xem thấy biến đổi ngay khi chạm | Cuộn bị giữ lại (scroll-jacking) hoặc quá nhiều thẻ bento trang trí lặp lại |
| 5 | **Bàn dựng DaVinci Resolve / CapCut Pro** | Ngôn ngữ vạch phát (playhead), timecode `00:04.2`, khung căn viewfinder `┌ ┐ └ ┘` và dải filmstrip tạo bản sắc dựng phim thật | Đưa quá nhiều thanh công cụ phức tạp của phần mềm dựng chuyên nghiệp lên Hero công khai |
| 6 | **Tạp chí thiết kế Thụy Sĩ (Editorial Broadsheet)** | Áp dụng cho **Hướng B**: tương phản mạnh giữa nền giấy ấm `#F3F1EA`, headline lớn cắt nhịp dứt khoát và khung hình tối của Studio | Làm trang trở nên khô khan kiểu báo chí mà thiếu cảm giác sản phẩm video đang chuyển động |

---

## 3. Câu chuyện xuyên suốt & Bảng kiểm chứng tuyên bố (Mục 1 & Mục 5)

**Ví dụ công khai duy nhất (100% tổng hợp, không chứa PII, không lấy clip nền tảng ngoài):**
- **Tình huống:** Marketer Việt Nam mỗi tối phải chép từng tin nhắn phản hồi khách hàng vào bảng tính để phân loại (`Hỏi giá`, `Tư vấn`, `Đặt mua`).
- **Biến đổi 8 giây trên Hero:**
  - `00:00–01.5s`: Dải hình nguồn cho thấy thao tác chép phản hồi thủ công, vạch phát mint tiến nhẹ.
  - `01.5–03.0s`: Đánh dấu cụm trích nguồn `00:02 · "Chép từng tin nhắn vào bảng tính"`, nối dây trực tiếp sang dòng lời Việt đối chiếu.
  - `03.0–05.0s`: Người biên tập rút gọn câu dài thành câu mở đầu sắc gọn: **`"Bạn vẫn chép từng phản hồi?"`**.
  - `05.0–07.0s`: Câu mở đầu đi vào khung dọc 9:16; các mẩu tin tách mượt thành bảng 3 nhóm đã gắn nhãn (`Hỏi giá` · `Tư vấn` · `Đặt mua`).
  - `07.0–08.0s`: Khung hình dừng ở bố cục poster sắc nét nhất kèm nút `Phát lại` và 3 mẫu câu để thử nhanh.

### Bảng kiểm chứng tuyên bố (Trung thực 100%)

| Tuyên bố dùng trên Hero | Căn cứ thực tế trong dự án | Ranh giới tuyệt đối không vượt |
|---|---|---|
| *"Từ video tham khảo đến kịch bản của bạn."* | Agent 1 tách lời + bằng chứng, Agent 2 viết bản nháp Việt để người dùng sửa ở Gate 2 | Không nói AI tự sản xuất video hoàn chỉnh |
| *"Đối chiếu từng câu với nguồn, viết lại bằng tiếng Việt và xem trước từng cảnh video dọc."* | Khớp trực tiếp S04 (đối chiếu timestamp nguồn) và S05 (xem trước 9:16) | Không nói tự đăng TikTok hay tự thu âm |
| *"Bản thử dùng dữ liệu mẫu ngay trên trình duyệt — không cần đăng nhập hay tải video lên."* | Demo tĩnh chạy 100% client-side trong `landing/` | Không giả lập gọi Gemini, không giả lập thanh tiến trình AI |
| *"Phần quay thật do bạn giữ quyền quyết định."* | Khớp cảnh `HUMAN` (`requires_real_evidence: true`) và Gate 1/2/3 | Không cam kết tỷ lệ tiết kiệm thời gian hay tăng view |

---

## 4. Sổ theo dõi tài sản & quyền sử dụng (Mục 9)

| ID | Tài sản | Nguồn / Người tạo | Căn cứ quyền công khai | Nơi dùng | Trạng thái |
|---|---|---|---|---|---|
| `AST-01` | Font `Be Vietnam Pro` (`400, 500, 600, 700, 800`, WOFF2) | Tự host từ gói font dự án (SIL Open Font License 1.1) | Giấy phép mở OFL 1.1 cho phép tự host công khai | `landing/public/fonts/` | Đã xác nhận |
| `AST-02` | Font `JetBrains Mono` (`400, 500, 700`, WOFF2) | Tự host từ gói font dự án (SIL Open Font License 1.1) | Giấy phép mở OFL 1.1 cho phép tự host công khai | `landing/public/fonts/` | Đã xác nhận |
| `AST-03` | Kịch bản & dữ liệu bảng phản hồi khách hàng (3 nhóm) | Tự biên soạn tổng hợp cho `landing/` | Nội dung nguyên bản, không chứa tên/tài khoản thật | `landing/src/content/demo.ts` | Đã xác nhận |
| `AST-04` | Dải hình nguồn & sân khấu 9:16 SVG/CSS | Tự thiết kế bằng code (HTML/SVG/CSS thuần) | Mã nguyên bản 100%, không phụ thuộc stock/screenshot nội bộ | Hero A & Hero B | Đã xác nhận |
| `AST-05` | Wordmark chữ **Marketing Agent** + favicon SVG | Tự tạo dạng chữ tối giản (tên làm việc) | Không mạo nhận thương hiệu đã đăng ký | Header & `index.html` | Đã xác nhận |
