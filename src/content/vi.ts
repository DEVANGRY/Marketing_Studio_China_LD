export type HeadlineVariant = 'primary' | 'short';

export const BRAND_NAME = 'Marketing Agent';

export const NAV_LINKS = [
  { href: '#quy-trinh', label: 'Quy trình' },
  { href: '#ba-agent', label: 'Ba Agent' },
  { href: '#demo', label: 'Thử demo' },
  { href: '#ket-qua', label: 'Kết quả' },
] as const;

export const HERO_COPY: Record<
  HeadlineVariant,
  {
    line1: string;
    line2: string;
    subcopy: string;
    primaryCta: string;
    secondaryCta: string;
    honestyNote: string;
  }
> = {
  primary: {
    line1: 'Từ video tham khảo',
    line2: 'đến kịch bản của bạn.',
    subcopy:
      'Đối chiếu từng câu với nguồn, viết lại bằng tiếng Việt và xem trước từng cảnh video dọc.',
    primaryCta: 'Thử sửa một câu',
    secondaryCta: 'Xem quy trình',
    honestyNote:
      'Dùng dữ liệu mẫu ngay trên trình duyệt · Không cần tài khoản, không tải video lên.',
  },
  short: {
    line1: 'Giữ ý hay.',
    line2: 'Kể bằng lời của bạn.',
    subcopy:
      'Từ video tham khảo ban đầu, đối chiếu nguồn theo mốc giây, viết lại kịch bản Việt và xem trước từng cảnh dọc.',
    primaryCta: 'Thử sửa một câu',
    secondaryCta: 'Xem quy trình',
    honestyNote:
      'Dùng dữ liệu mẫu ngay trên trình duyệt · Không cần tài khoản, không tải video lên.',
  },
};

export interface HeroBeat {
  id: number;
  startSec: number;
  endSec: number;
  timecode: string;
  shortLabel: string;
  caption: string;
  progressPct: number;
}

export const HERO_BEATS: HeroBeat[] = [
  {
    id: 0,
    startSec: 0,
    endSec: 1.5,
    timecode: '00:01.2',
    shortLabel: 'Nguồn',
    caption: 'Dải hình nguồn lộ thao tác chép từng tin nhắn khách hàng vào bảng tính.',
    progressPct: 16,
  },
  {
    id: 1,
    startSec: 1.5,
    endSec: 3.0,
    timecode: '00:02.4',
    shortLabel: 'Đối chiếu',
    caption: 'Vạch phát đánh dấu đúng cụm trích nguồn và nối sang dòng lời Việt đối chiếu.',
    progressPct: 36,
  },
  {
    id: 2,
    startSec: 3.0,
    endSec: 5.0,
    timecode: '00:04.0',
    shortLabel: 'Sửa lời',
    caption: 'Câu diễn giải dài được rút gọn thành câu mở đầu sắc gọn bằng giọng của bạn.',
    progressPct: 60,
  },
  {
    id: 3,
    startSec: 5.0,
    endSec: 7.0,
    timecode: '00:06.2',
    shortLabel: 'Dựng cảnh',
    caption: 'Câu mở đầu đi vào khung 9:16; phản hồi khách tách thành 3 nhóm đã gắn nhãn.',
    progressPct: 84,
  },
  {
    id: 4,
    startSec: 7.0,
    endSec: 8.0,
    timecode: '00:08.0',
    shortLabel: 'Sẵn sàng',
    caption: 'Bố cục dừng ở khung hình rõ nhất, sẵn sàng để bạn thử đổi câu mở đầu.',
    progressPct: 100,
  },
];

export interface StoryStep {
  id: string;
  indexLabel: string;
  rangeLabel: string;
  timecode: string;
  title: string;
  description: string;
  stageTag: string;
  stageFootnote: string;
}

/**
 * S02 · 5-step scroll story (Section 5 · S02)
 */
export const STORY_STEPS: StoryStep[] = [
  {
    id: 'step-1',
    indexLabel: '01 / 05',
    rangeLabel: '00–20%',
    timecode: '00:01.2',
    title: 'Tìm đúng khoảnh khắc.',
    description:
      'Thay vì tua đi tua lại cả video dài, vạch phát khóa ngay vào đoạn thao tác chép từng phản hồi khách hàng sang bảng tính.',
    stageTag: 'MỐC NGUỒN · 00:01.2',
    stageFootnote: 'Mọi nhận định về sau đều bám đúng mốc giây này.',
  },
  {
    id: 'step-2',
    indexLabel: '02 / 05',
    rangeLabel: '20–40%',
    timecode: '00:02.4',
    title: 'Xem lời gốc và bản dịch cạnh nhau.',
    description:
      'Câu gốc và bản dịch tiếng Việt nằm song song theo từng đoạn. Chỉ cụm từ làm căn cứ được đánh dấu để bạn kiểm tra nhanh trong vài giây.',
    stageTag: 'ĐỐI CHIẾU · SEG_002',
    stageFootnote: 'Không tóm tắt mù — luôn quay lại kiểm chứng câu gốc được.',
  },
  {
    id: 'step-3',
    indexLabel: '03 / 05',
    rangeLabel: '40–60%',
    timecode: '00:04.0',
    title: 'Chọn một vấn đề khách hàng nhận ra.',
    description:
      'Mở đầu không bắt đầu bằng thuật ngữ kỹ thuật. Câu diễn giải dài được rút gọn thành câu hỏi thẳng vào nỗi đau của marketer và chủ shop.',
    stageTag: 'CHỌN GÓC VIỆT',
    stageFootnote: 'Giữ ý cốt lõi, đổi hoàn toàn cách mở bài cho khán giả Việt.',
  },
  {
    id: 'step-4',
    indexLabel: '04 / 05',
    rangeLabel: '60–80%',
    timecode: '00:05.5',
    title: 'Bạn quyết định câu nào được giữ.',
    description:
      'Sửa từng câu theo giọng kênh, đối chiếu lại bản AI gốc và đọc thử bấm giờ. Những câu dễ phóng đại sẽ được gắn lưu ý để bạn tự cân nhắc.',
    stageTag: 'GATE 2 · NGƯỜI DUYỆT',
    stageFootnote: 'Công cụ rà rủi ro chỉ hỗ trợ biên tập, bạn là người chốt cuối.',
  },
  {
    id: 'step-5',
    indexLabel: '05 / 05',
    rangeLabel: '80–100%',
    timecode: '00:07.8',
    title: 'Xem cảnh nào dựng được, cảnh nào cần quay.',
    description:
      'Đoạn giải thích cơ chế trở thành cảnh Motion 9:16 xem trước được ngay. Đoạn chứng minh thao tác thật được tách riêng thành phiếu quay màn hình.',
    stageTag: 'AUTO + CẢNH QUAY THẬT',
    stageFootnote: 'Không dựng giả demo màn hình — giữ niềm tin người xem.',
  },
];

export interface AgentTaskItem {
  label: string;
  detail: string;
}

export interface AgentStop {
  id: 'agent1' | 'agent2' | 'agent3';
  stepNumber: string;
  name: string;
  shortTask: string;
  ioFlow: string;
  gateShort: string;
  gateName: string;
  tasks: AgentTaskItem[];
  humanDecides: string;
  honestyTag?: string;
}

/**
 * S03 · 3 Agents + 3 Human Decision Gates (Section 5 · S03)
 */
export const AGENT_STOPS: AgentStop[] = [
  {
    id: 'agent1',
    stepNumber: '01',
    name: 'Agent 1 · Phân tích',
    shortTask: 'Tách lời & gắn mốc nguồn',
    ioFlow: 'Video nguồn → Phiếu bằng chứng',
    gateShort: 'Gate 1 · Chọn góc',
    gateName: 'Gate 1 · Chọn góc tiếp cận',
    tasks: [
      {
        label: 'Dịch đối chiếu theo giây',
        detail: 'Tách transcript từng đoạn kèm bản dịch tiếng Việt song song.',
      },
      {
        label: 'Phân loại mức bằng chứng',
        detail: 'Tách rõ dữ kiện thấy trong video và chi tiết chưa xác minh.',
      },
      {
        label: 'Gợi ý 2–3 góc Việt',
        detail: 'Đề xuất hướng kể sát việc của marketer và chủ shop.',
      },
    ],
    humanDecides:
      'Bạn kiểm tra công cụ có dùng thật được ở Việt Nam không, chọn một góc hoặc bỏ qua video.',
    honestyTag: 'Đã chạy thật qua CLI · Giao diện web đang ở giai đoạn prototype',
  },
  {
    id: 'agent2',
    stepNumber: '02',
    name: 'Agent 2 · Viết kịch bản',
    shortTask: 'Viết lời Việt & rà rủi ro',
    ioFlow: 'Góc đã chọn → Kịch bản nháp',
    gateShort: 'Gate 2 · Chốt lời',
    gateName: 'Gate 2 · Sửa, đọc thử & chốt lời',
    tasks: [
      {
        label: 'Bản địa hóa đúng giọng kênh',
        detail: 'Viết nháp lời thoại tự nhiên, giữ nguyên mốc nguồn từng đoạn.',
      },
      {
        label: 'Gắn cờ câu dễ phóng đại',
        detail: 'Đánh dấu các cụm rủi ro (như “tự động 100%”) để bạn tự rà.',
      },
      {
        label: 'Lưu lịch sử v1, v2',
        detail: 'Giữ bản nháp cũ để so sánh và khôi phục khi yêu cầu viết lại.',
      },
    ],
    humanDecides:
      'Bạn chỉnh khẩu khí, đọc thành tiếng bấm giờ thực tế và xử lý cảnh báo trước khi chốt.',
    honestyTag: 'Đã chạy thật qua CLI · Trình biên tập web đang ở bản W1.1',
  },
  {
    id: 'agent3',
    stepNumber: '03',
    name: 'Agent 3 · Sản xuất',
    shortTask: 'Dựng clip 9:16 & phiếu quay',
    ioFlow: 'Kịch bản chốt → Clip MP4 + Phiếu quay',
    gateShort: 'Gate 3 · Duyệt cuối',
    gateName: 'Gate 3 · Kiểm tra bản dựng cuối',
    tasks: [
      {
        label: 'Tách cảnh AUTO & HUMAN',
        detail: 'Phân rõ cảnh nào render hoạt cảnh, cảnh nào bắt buộc quay thật.',
      },
      {
        label: 'Render Motion 1080×1920',
        detail: 'Xuất clip Pixel Art 30fps bằng Remotion kèm kiểm tra ffprobe.',
      },
      {
        label: 'Xuất phiếu quay màn hình',
        detail: 'Liệt kê từng bước quay thật cho các cảnh chứng minh thao tác.',
      },
    ],
    humanDecides:
      'Gate 3 là bước kiểm tra bắt buộc của con người: bạn thu âm, quay cảnh thật, ghép CapCut và duyệt cuối trước khi đăng.',
    honestyTag: 'Render Motion cục bộ đã kiểm chứng trên r004 · Không tự đăng TikTok',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * S06 · 3 Essential Honest FAQs (Section 5 · S06)
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-edit',
    question: 'Tôi có thể sửa lời AI viết không?',
    answer:
      'Có — và đó là bước bắt buộc. Hệ thống chỉ tạo bản nháp tiếng Việt kèm bằng chứng từ video nguồn. Bạn sửa trực tiếp từng đoạn, so sánh với bản gốc, đọc thử bấm giờ và duyệt ở Gate 2 trước khi sang bước tạo cảnh.',
  },
  {
    id: 'faq-shoot',
    question: 'Có cần tự quay thêm không?',
    answer:
      'Có với những cảnh chứng minh thao tác thực tế (ví dụ mở bảng dữ liệu hoặc mở tệp kết quả). Những cảnh này được gắn nhãn cần quay thật kèm phiếu hướng dẫn quay; hệ thống không dựng giả cảnh demo màn hình và không tự đăng video.',
  },
  {
    id: 'faq-privacy',
    question: 'Bản demo có tải video của tôi lên không?',
    answer:
      'Không. Trang giới thiệu này chỉ chạy với dữ liệu mẫu tổng hợp ngay trên trình duyệt, không nhận upload và không lưu hay gửi câu bạn gõ ra dịch vụ bên ngoài. Trong luồng Web Studio chạy cục bộ sau này, việc gửi video xử lý AI chỉ diễn ra khi bạn chủ động xác nhận quyền sử dụng.',
  },
];
