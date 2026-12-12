import { MoodType, MoodLogEntry, ChatMessage, MoodConfig } from '../types';
import { detectCrisis } from '../utils/crisisFilter';

const STORAGE_KEY_MOODS = 'joyhealth_mood_history_v1';
const STORAGE_KEY_ANON_ID = 'joyhealth_anon_user_token';
const STORAGE_KEY_ALERT_DISMISSED = 'joyhealth_stress_alert_dismissed_until';

export const MOOD_CONFIGS: Record<MoodType, MoodConfig> = {
  happy: {
    type: 'happy',
    label: 'Vui vẻ',
    sublabel: 'Tràn đầy năng lượng',
    emoji: '😊',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/15',
    borderColor: 'border-amber-500/30',
    description: 'Tâm trạng thoải mái, hào hứng học tập và kết nối bạn bè.'
  },
  neutral: {
    type: 'neutral',
    label: 'Bình thường',
    sublabel: 'Bình ổn, thảnh thơi',
    emoji: '😐',
    color: 'text-teal-400',
    bgColor: 'bg-teal-500/15',
    borderColor: 'border-teal-500/30',
    description: 'Mọi thứ diễn ra êm ả, không quá vui nhưng cũng không có gì lo lắng.'
  },
  stressed: {
    type: 'stressed',
    label: 'Áp lực',
    sublabel: 'Căng thẳng, lo âu',
    emoji: '😣',
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/15',
    borderColor: 'border-rose-500/30',
    description: 'Cảm giác ngột ngạt vì bài vở, điểm số hoặc kỳ vọng xung quanh.'
  },
  angry: {
    type: 'angry',
    label: 'Tức giận',
    sublabel: 'Bực bội, khó chịu',
    emoji: '😤',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/15',
    borderColor: 'border-orange-500/30',
    description: 'Có chuyện bất công, hiểu lầm hoặc va chạm khiến bạn ức chế.'
  },
  exhausted: {
    type: 'exhausted',
    label: 'Kiệt sức',
    sublabel: 'Mệt mỏi, cạn pin',
    emoji: '😫',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/15',
    borderColor: 'border-purple-500/30',
    description: 'Cơ thể và tinh thần rệu rã, thiếu ngủ hoặc quá tải kéo dài.'
  }
};

// Ensure anonymous token exists (pure client, no IP, no personal data)
export function getAnonymousUserToken(): string {
  try {
    let token = localStorage.getItem(STORAGE_KEY_ANON_ID);
    if (!token) {
      token = 'student_' + Math.random().toString(36).substring(2, 10);
      localStorage.setItem(STORAGE_KEY_ANON_ID, token);
    }
    return token;
  } catch {
    return 'student_guest';
  }
}

// Get all saved moods
export function getMoodHistory(): MoodLogEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MOODS);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

// Save a new mood entry
export function saveMoodEntry(type: MoodType, note?: string): MoodLogEntry {
  const history = getMoodHistory();
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];

  const newEntry: MoodLogEntry = {
    id: 'mood_' + Date.now(),
    type,
    timestamp: Date.now(),
    dateStr,
    note
  };

  // Prepend to history, keep last 60 entries
  const updated = [newEntry, ...history.filter(h => h.id !== newEntry.id)].slice(0, 60);
  try {
    localStorage.setItem(STORAGE_KEY_MOODS, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save mood history:', err);
  }

  return newEntry;
}

// Check if 3 consecutive days/entries are 'stressed' or 'exhausted'
export function checkThreeConsecutiveStressDays(): {
  isTriggered: boolean;
  count: number;
  recentStressMoods: MoodLogEntry[];
} {
  const history = getMoodHistory();
  if (history.length < 3) {
    return { isTriggered: false, count: 0, recentStressMoods: [] };
  }

  // Get recent 3 logs
  const firstThree = history.slice(0, 3);
  const allStressedOrExhausted = firstThree.every(
    m => m.type === 'stressed' || m.type === 'exhausted'
  );

  if (allStressedOrExhausted) {
    return {
      isTriggered: true,
      count: 3,
      recentStressMoods: firstThree
    };
  }

  return { isTriggered: false, count: 0, recentStressMoods: [] };
}

// Send message to AI counselor
export async function sendCounselingMessage(
  userText: string,
  history: ChatMessage[]
): Promise<{ text: string; isCrisis: boolean; crisisKeyword?: string }> {
  // First, check Crisis Filter
  const crisisCheck = detectCrisis(userText);
  if (crisisCheck.isCrisis) {
    return {
      text: `Bạn ơi, JOY nghe bạn nói rồi. Mình cảm nhận được lúc này bạn đang phải chịu đựng một cảm xúc vô cùng nặng nề và khó khăn. 

Hãy tin JOY, bạn KHÔNG HỀ CÔ ĐỘC và bạn rất quan trọng! Hãy hít thở một hơi thật sâu, tạm dừng mọi suy nghĩ tiêu cực lúc này. Có những người lớn luôn sẵn sàng bảo vệ và giúp đỡ bạn mà không hề phán xét.

👉 Bạn hãy gọi ngay tới **Tổng đài Quốc gia Bảo vệ Trẻ em: 111** (hoàn toàn Miễn Cước - Bảo Mật 24/7) hoặc bấm nút kết nối với **Thầy/Cô tư vấn tâm lý trường** ngay bên dưới nhé. JOY luôn ở đây vì bạn! ❤️`,
      isCrisis: true,
      crisisKeyword: crisisCheck.matchedKeyword
    };
  }

  // Next, try calling backend /api/counseling/chat
  try {
    const response = await fetch('/api/counseling/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: userText,
        history: history.map(h => ({
          role: h.sender === 'user' ? 'user' : 'model',
          text: h.text
        }))
      })
    });

    if (response.ok) {
      const data = await response.json();
      if (data.reply) {
        return { text: data.reply, isCrisis: false };
      }
    }
  } catch (error) {
    console.warn('Backend chat API failed or unreachable, using JOY local companion engine', error);
  }

  // Fallback client response
  return {
    text: getClientEmpatheticResponse(userText),
    isCrisis: false
  };
}

function getClientEmpatheticResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes('áp lực') || lower.includes('stress') || lower.includes('thi') || lower.includes('điểm')) {
    return "JOY hiểu cảm giác này... Về mặt sinh học, khi não bộ liên tục lo lắng về điểm số, hormone cortisol tăng vọt khiến lồng ngực thấy nghẹt lại. Điểm số chỉ phản ánh một bài kiểm tra, không định nghĩa giá trị con người bạn. Giải pháp ngay lúc này: Bạn hãy uống 1 ngụm nước ấm, chớp mắt nghỉ ngơi 3 phút và hít sâu 4-7-8 cùng JOY nhé. Bạn có muốn trút thêm môn nào đang làm bạn mệt nhất không?";
  }
  if (lower.includes('bố mẹ') || lower.includes('ba mẹ') || lower.includes('gia đình') || lower.includes('so sánh')) {
    return "Bị người thân so sánh hay trách mắng thực sự làm trái tim mình tổn thương sâu sắc. Tâm lý học cho thấy sự so sánh từ gia đình dễ kích hoạt phản xạ tự ti tự vệ. Nhưng JOY muốn bạn nhớ: bạn là một cá thể độc lập tuyệt vời. Giải pháp lúc này: Hãy viết điều bạn muốn nói ra một mẩu giấy để giải phóng cảm xúc kìm nén. JOY luôn ở bên lắng nghe bạn!";
  }
  if (lower.includes('bạn') || lower.includes('nghỉ chơi') || lower.includes('tẩy chay') || lower.includes('cô lập')) {
    return "Cảm giác bị bạn bè xa lánh khiến việc đến trường trở nên nặng trĩu. Bạn tuyệt đối không có lỗi khi là chính mình! Trong tâm lý lứa tuổi dậy thì, các nhóm bạn thường có sự biến đổi nhanh và va chạm do thiếu kỹ năng thấu hiểu. Giải pháp: Bạn hãy trò chuyện cùng 1 người bạn thân thiết nhất hoặc chia sẻ với thầy cô chủ nhiệm để được bảo vệ nha.";
  }
  if (lower.includes('mệt') || lower.includes('kiệt sức') || lower.includes('mất ngủ') || lower.includes('đau')) {
    return "Cơ thể bạn đang gửi tín hiệu SOS vì thiếu ngủ và quá tải thể chất rồi đó. Y học chứng minh giấc ngủ trước 23h là chìa khóa vàng tái tạo tế bào thần kinh tuổi dậy thì. Giải pháp: Tối nay hãy buông điện thoại sớm 30 phút, ngâm chân nước ấm và cho phép bản thân được nghỉ ngơi trọn vẹn nha bạn!";
  }
  return "JOY đang lắng nghe bạn đây. Góc nhỏ này hoàn toàn bảo mật và không ai phán xét bạn cả. Hãy hít một hơi thật sâu, bất cứ điều gì làm bạn trăn trở hay tổn thương, bạn cứ kể cho JOY nghe nhé! ❤️";
}
