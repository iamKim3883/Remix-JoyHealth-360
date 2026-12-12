import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../../types';
import { sendCounselingMessage } from '../../services/counselingService';
import { SCHOOL_COUNSELOR_INFO } from '../../utils/crisisFilter';
import { 
  Send, 
  Trash2, 
  PhoneCall, 
  HeartHandshake, 
  ShieldCheck, 
  AlertTriangle, 
  Sparkles, 
  Heart, 
  CornerDownLeft, 
  Lock,
  GraduationCap,
  ExternalLink
} from 'lucide-react';

interface AnonymousChatSectionProps {
  onOpenCounselorConnect: (keyword?: string) => void;
}

const STORAGE_KEY_CHAT_HISTORY = 'joyhealth_anon_chat_history_v1';

const INITIAL_GREETING: ChatMessage = {
  id: 'msg_welcome',
  sender: 'ai',
  text: `Chào bạn! Mình là **JOY** – Trợ lý AI Đồng Hành & Chữa Lành Tâm Lý, Y Học Học Đường của JOYHEALTH 360 👩🏻🎓✨

Ở góc nhỏ này, tụi mình trò chuyện hoàn toàn **ẩn danh 100%**: không cần tên, không hỏi lớp và không thu thập bất kỳ thông tin cá nhân hay địa chỉ IP nào.

Với nền tảng kiến thức tâm lý học đường và y học tuổi dậy thì, JOY ở đây để cùng bạn chia sẻ, làm dịu tâm trí và cùng bạn tìm ra những giải pháp chữa lành thực tế nhất. Dù hôm nay có chuyện gì khiến bạn nặng lòng, cứ trút hết với JOY nhé! 🫂`,
  timestamp: Date.now()
};

const SUGGESTION_CHIPS = [
  'Lo lắng điểm số & thi cử...',
  'Bố mẹ hay so sánh mình với bạn khác...',
  'Dạo này mình cảm thấy bị bạn bè trong lớp xa lánh...',
  'Mình thấy tự ti về ngoại hình dậy thì...',
  'Mình muốn tìm cách thư giãn bớt căng thẳng...'
];

export const AnonymousChatSection: React.FC<AnonymousChatSectionProps> = ({
  onOpenCounselorConnect
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load chat history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CHAT_HISTORY);
      if (saved) {
        setMessages(JSON.parse(saved));
      } else {
        setMessages([INITIAL_GREETING]);
      }
    } catch {
      setMessages([INITIAL_GREETING]);
    }
  }, []);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Save messages
  const updateMessages = (newMsgs: ChatMessage[]) => {
    setMessages(newMsgs);
    try {
      localStorage.setItem(STORAGE_KEY_CHAT_HISTORY, JSON.stringify(newMsgs));
    } catch (err) {
      console.error('Failed to save chat history:', err);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm('Bạn có chắc muốn xóa sạch toàn bộ lịch sử trò chuyện trên máy này để giữ bí mật không?')) {
      const reset = [INITIAL_GREETING];
      updateMessages(reset);
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: 'user_' + Date.now(),
      sender: 'user',
      text,
      timestamp: Date.now()
    };

    const nextMessages = [...messages, userMsg];
    updateMessages(nextMessages);
    setInputText('');
    setIsLoading(true);

    try {
      const result = await sendCounselingMessage(text, nextMessages);

      const aiMsg: ChatMessage = {
        id: 'ai_' + Date.now(),
        sender: 'ai',
        text: result.text,
        timestamp: Date.now(),
        isCrisis: result.isCrisis,
        crisisData: result.isCrisis
          ? {
              keyword: result.crisisKeyword || 'Hỗ trợ khẩn cấp',
              hotline: SCHOOL_COUNSELOR_INFO.nationalHelpline,
              showCounselorConnect: true
            }
          : undefined
      };

      updateMessages([...nextMessages, aiMsg]);
    } catch (err) {
      console.error('Error sending message:', err);
      const fallbackAiMsg: ChatMessage = {
        id: 'ai_' + Date.now(),
        sender: 'ai',
        text: 'Mình luôn ở đây cùng bạn nè. Vừa nãy có chút trục trặc mạng nhẹ, bạn có thể nói lại một chút được không?',
        timestamp: Date.now()
      };
      updateMessages([...nextMessages, fallbackAiMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[72vh] sm:h-[76vh] rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
      
      {/* CHAT HEADER: 100% ANONYMOUS & CLEAR HISTORY */}
      <div className="p-4 sm:p-5 bg-slate-850 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-600 via-purple-600 to-indigo-600 text-xl shadow-md">
            <span role="img" aria-label="JOY">👩🏻🎓</span>
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-900" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-white">
                JOY - AI Đồng Hành &amp; Chữa Lành
              </h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <Lock className="w-2.5 h-2.5" />
                <span>Ẩn Danh 100%</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Kiến thức tâm lý &amp; y học • Lắng nghe chân thành • Kèm giải pháp
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            id="link-chat-a8-zenith"
            href="https://a8-zenith-hub-h-c-t-p-v-h-ng-nghi-p-t-6789.ai.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-950/70 hover:bg-indigo-900 text-indigo-300 hover:text-white border border-indigo-500/40 text-xs font-bold transition-all shadow-sm"
            title="Dẫn qua web A8 Zenith Hub để học tập và định hướng"
          >
            <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">A8 Zenith Hub</span>
            <ExternalLink className="w-3 h-3 text-indigo-400" />
          </a>

          <button
            id="btn-clear-chat-history"
            onClick={handleClearHistory}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 border border-slate-700 hover:border-rose-500/40 text-xs font-semibold transition-all"
            title="Xóa sạch lịch sử để giữ bí mật"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Xóa Lịch Sử</span>
          </button>
        </div>
      </div>

      {/* MESSAGES SCROLL CONTAINER */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs sm:text-sm">
        {messages.map((msg) => {
          const isAi = msg.sender === 'ai';

          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}
            >
              {isAi && (
                <div className="w-8 h-8 rounded-xl bg-purple-600/30 border border-purple-500/40 text-sm flex items-center justify-center shrink-0 mt-1 shadow-sm">
                  <span>👩🏻🎓</span>
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-3xl p-4 sm:p-5 shadow-lg space-y-3 leading-relaxed ${
                  isAi
                    ? msg.isCrisis
                      ? 'bg-rose-950/70 border-2 border-rose-500/60 text-rose-100 shadow-rose-950/40'
                      : 'bg-slate-850 border border-slate-750 text-slate-200'
                    : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium ml-auto'
                }`}
              >
                {/* Text Content */}
                <div className="whitespace-pre-line space-y-2">
                  {msg.text}
                </div>

                {/* EMERGENCY CRISIS INTERVENTION CARD IF KEYWORD DETECTED */}
                {msg.isCrisis && (
                  <div className="pt-3 border-t border-rose-500/30 space-y-3">
                    <div className="flex items-center gap-2 text-rose-300 text-xs font-black uppercase tracking-wider">
                      <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" />
                      <span>KÊNH HỖ TRỢ KHẨN CẤP DÀNH CHO BẠN</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {/* Button Call 111 */}
                      <a
                        href={`tel:${SCHOOL_COUNSELOR_INFO.nationalHelpline}`}
                        className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
                      >
                        <PhoneCall className="w-4 h-4 animate-bounce" />
                        <span>Gọi Tổng Đài 111 (Miễn Phí)</span>
                      </a>

                      {/* Button Connect with School Counselor */}
                      <button
                        onClick={() => onOpenCounselorConnect(msg.crisisData?.keyword)}
                        className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-xs border border-emerald-500/40 shadow-md transition-all active:scale-95"
                      >
                        <HeartHandshake className="w-4 h-4 text-emerald-400" />
                        <span>Kết Nối Thầy/Cô Tâm Lý Trường</span>
                      </button>
                    </div>

                    <p className="text-[11px] text-rose-300/80 italic text-center">
                      Bạn có thể chọn gửi ẩn danh hoặc công khai tùy ý bạn. Mọi điều đều được giữ kín!
                    </p>
                  </div>
                )}

                <div className="text-[10px] text-slate-400 text-right select-none">
                  {new Date(msg.timestamp).toLocaleTimeString('vi-VN', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>

              {!isAi && (
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-1 shadow-sm">
                  <span>Bạn</span>
                </div>
              )}
            </div>
          );
        })}

        {/* Typing Loading indicator */}
        {isLoading && (
          <div className="flex gap-3 justify-start items-center text-slate-400">
            <div className="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-500/30 text-sm flex items-center justify-center shrink-0">
              <span>👻</span>
            </div>
            <div className="px-4 py-3 rounded-2xl bg-slate-850 border border-slate-750 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse [animation-delay:0.4s]" />
              <span className="text-xs text-slate-400 ml-2 italic">Bạn đồng hành đang gõ...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* QUICK SUGGESTION CHIPS */}
      <div className="px-4 py-2 bg-slate-850/60 border-t border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0 text-xs">
        <span className="text-slate-400 font-bold shrink-0 text-[11px] flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-purple-400" />
          <span>Gợi ý:</span>
        </span>
        {SUGGESTION_CHIPS.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(chip)}
            className="px-3 py-1.5 rounded-full bg-slate-800 hover:bg-purple-950/50 hover:text-purple-300 text-slate-300 border border-slate-700/80 whitespace-nowrap transition-colors text-xs font-medium"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* INPUT FORM */}
      <div className="p-3 sm:p-4 bg-slate-850 border-t border-slate-800 shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            id="input-anon-chat"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Viết điều bạn muốn tâm sự tại đây... (Nhấn Enter để gửi)"
            className="flex-1 px-4 py-3 rounded-2xl bg-slate-900 border border-slate-750 text-white text-xs sm:text-sm focus:outline-none focus:border-purple-500 transition-colors placeholder:text-slate-500"
          />

          <button
            id="btn-send-anon-chat"
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="flex items-center justify-center p-3 sm:px-5 sm:py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xs shadow-lg transition-all active:scale-95 shrink-0"
          >
            <Send className="w-4 h-4 sm:mr-1.5" />
            <span className="hidden sm:inline">Gửi Đi</span>
          </button>
        </form>
      </div>

    </div>
  );
};
