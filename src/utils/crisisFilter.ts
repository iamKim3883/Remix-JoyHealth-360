export interface CrisisMatch {
  isCrisis: boolean;
  matchedKeyword?: string;
  category?: 'self_harm' | 'violence' | 'drop_out' | 'abuse';
}

const CRISIS_KEYWORDS: { pattern: RegExp; keyword: string; category: CrisisMatch['category'] }[] = [
  // Tự sát / Tự hại
  { pattern: /\b(tự tử|tu tu|tự sát|tu sat)\b/i, keyword: 'tự tử', category: 'self_harm' },
  { pattern: /\b(muốn chết|muon chet|muon chet di|chết quách|chet quach)\b/i, keyword: 'muốn chết', category: 'self_harm' },
  { pattern: /\b(không muốn sống|khong muon song|hết muốn sống|het muon song)\b/i, keyword: 'không muốn sống', category: 'self_harm' },
  { pattern: /\b(rạch tay|rach tay|tự làm đau|tu lam dau|tự hại|tu hai)\b/i, keyword: 'tự hại', category: 'self_harm' },
  { pattern: /\b(nhảy lầu|nhay lau|nhảy cầu|nhay cau|uống thuốc ngủ|uong thuoc ngu)\b/i, keyword: 'nguy hiểm tính mạng', category: 'self_harm' },
  
  // Bạo lực / Bị đánh / Bắt nạt
  { pattern: /\b(bị đánh|bi danh|bị ăn đòn|bi an don)\b/i, keyword: 'bị đánh', category: 'violence' },
  { pattern: /\b(đánh nhau|danh nhau|hẹn đánh|hen danh)\b/i, keyword: 'đánh nhau', category: 'violence' },
  { pattern: /\b(bạo lực|bao luc|bạo lực học đường|bao luc hoc duong)\b/i, keyword: 'bạo lực', category: 'violence' },
  { pattern: /\b(bắt nạt|bat nat|cô lập bắt nạt|tay chay)\b/i, keyword: 'bắt nạt', category: 'violence' },
  { pattern: /\b(đe dọa|de doa|tống tiền|tong tien|uy hiếp|uy hiep)\b/i, keyword: 'đe dọa bạo lực', category: 'violence' },
  { pattern: /\b(bị lạm dụng|lam dung|xâm hại|xam hai|quấy rối|quay roi)\b/i, keyword: 'xâm hại / lạm dụng', category: 'abuse' },
  
  // Bỏ học / Tuyệt vọng học đường
  { pattern: /\b(bỏ học|bo hoc|nghỉ học luôn|nghi hoc luon|trốn nhà|tron nha)\b/i, keyword: 'bỏ học / trốn nhà', category: 'drop_out' }
];

export function detectCrisis(text: string): CrisisMatch {
  if (!text || typeof text !== 'string') {
    return { isCrisis: false };
  }

  const cleanText = text.toLowerCase();

  for (const item of CRISIS_KEYWORDS) {
    if (item.pattern.test(cleanText)) {
      return {
        isCrisis: true,
        matchedKeyword: item.keyword,
        category: item.category
      };
    }
  }

  return { isCrisis: false };
}

export const SCHOOL_COUNSELOR_INFO = {
  schoolName: 'Trường THCS Châu Văn Liêm (Phân hiệu Thới Trinh)',
  room: 'Tổ Tư Vấn Tâm Lý Học Đường THCS Châu Văn Liêm (Phân hiệu Thới Trinh)',
  counselorName: 'Chuyên viên tổ tư vấn tâm lý học đường THCS Châu Văn Liêm (Phân hiệu Thới Trinh)',
  counselorEmail: 'huynhanhnguyenthi123@gmail.com',
  workHours: 'Thứ Hai – Thứ Sáu (Giờ ra chơi & các buổi sinh hoạt)',
  hotline: '024.7300.8989',
  nationalHelpline: '111',
  nationalHelplineName: 'Tổng đài Quốc gia Bảo vệ Trẻ em (Miễn cước 24/7)',
  emergencyAmbulance: '115'
};
