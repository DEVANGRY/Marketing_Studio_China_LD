export interface HookPreset {
  id: 'direct' | 'problem' | 'result';
  label: string;
  hookText: string;
  stageKicker: string;
  showTableFirst: boolean;
}

export interface FeedbackGroupRow {
  customer: string;
  snippet: string;
  tag: 'Hỏi giá' | 'Tư vấn' | 'Đặt mua';
  tone: 'mint' | 'amber' | 'sky';
}

export interface SourceFilmFrame {
  id: string;
  timecode: string;
  label: string;
  detail: string;
  activeAtBeats: number[];
}

export const SOURCE_QUOTE_SAMPLE = {
  timecode: '00:02.4',
  originalZh: '“每天晚上都要把客户私信一条条复制到表格里分类，太耗时了…”',
  originalRaw:
    '“Mỗi tối tôi phải mở từng đoạn chat khách nhắn, chép nội dung rồi dán thủ công sang từng cột trong bảng tính…”',
  draftLongVi:
    'Hôm nay mình sẽ giới thiệu cách phân loại tin nhắn khách hàng từ hộp thư sang bảng tính tự động hơn.',
  humanNote: 'Cảnh quay thao tác bảng tính thật: bạn giữ quyền quay & duyệt ở Gate 3.',
};

export const HOOK_PRESETS: HookPreset[] = [
  {
    id: 'direct',
    label: 'Hỏi thẳng',
    hookText: 'Bạn vẫn chép từng phản hồi?',
    stageKicker: 'BẢNG PHẢN HỒI · 3 NHÓM',
    showTableFirst: false,
  },
  {
    id: 'problem',
    label: 'Nêu vấn đề',
    hookText: 'Lại một tối gom tin nhắn vào Excel?',
    stageKicker: 'TỪ TIN NHẮN → BẢNG TÍNH',
    showTableFirst: false,
  },
  {
    id: 'result',
    label: 'Đưa ra kết quả',
    hookText: 'Xem ba nhóm phản hồi trong một bảng.',
    stageKicker: 'KẾT QUẢ GẮN NHÃN MẪU',
    showTableFirst: true,
  },
];

export const FEEDBACK_GROUPS: FeedbackGroupRow[] = [
  {
    customer: 'Khách #01',
    snippet: '“Gói này giá bao nhiêu shop?”',
    tag: 'Hỏi giá',
    tone: 'amber',
  },
  {
    customer: 'Khách #02',
    snippet: '“Bên mình cần tư vấn chọn gói…”',
    tag: 'Tư vấn',
    tone: 'sky',
  },
  {
    customer: 'Khách #03',
    snippet: '“Chốt 2 bộ giao quận 3 nhé”',
    tag: 'Đặt mua',
    tone: 'mint',
  },
];

export const SOURCE_FILM_FRAMES: SourceFilmFrame[] = [
  {
    id: 'f1',
    timecode: '00:00',
    label: 'Hộp thư đến',
    detail: '24 tin nhắn mới',
    activeAtBeats: [0],
  },
  {
    id: 'f2',
    timecode: '00:02',
    label: 'Chép thủ công',
    detail: 'Ctrl+C từng dòng',
    activeAtBeats: [0, 1],
  },
  {
    id: 'f3',
    timecode: '00:04',
    label: 'Gắn nhãn mẫu',
    detail: 'Hỏi giá · Tư vấn',
    activeAtBeats: [2],
  },
  {
    id: 'f4',
    timecode: '00:06',
    label: 'Bảng 3 nhóm',
    detail: 'Đưa vào khung 9:16',
    activeAtBeats: [3, 4],
  },
  {
    id: 'f5',
    timecode: '00:08',
    label: 'Kiểm chứng',
    detail: 'Phần quay thật',
    activeAtBeats: [4],
  },
];

/**
 * Honest factual structure from internal benchmark r004 (Section 5 · S05).
 * Explicitly distinguishes planned visual vs rendered AUTO vs total voiceover.
 */
export const R004_STRUCTURE_FACTS = {
  badge: 'Cấu trúc một ca dựng mẫu · r004 (Hybrid)',
  note: 'Số liệu mô tả cơ cấu thời lượng một bài kiểm thử nội bộ — không dùng làm tỷ lệ tự động hóa hay cam kết tiết kiệm thời gian.',
  metrics: [
    { value: '6 cảnh', label: '5 clip AUTO + 1 cảnh quay thật (02b)' },
    { value: '47,5 giây', label: 'Clip Motion AUTO đã xuất & kiểm tra ffprobe' },
    { value: '55 / 60 giây', label: 'Hình theo kế hoạch / tổng lời thoại dự kiến' },
  ],
};
