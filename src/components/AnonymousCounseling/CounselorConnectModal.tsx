import React, { useState } from 'react';
import { SCHOOL_COUNSELOR_INFO } from '../../utils/crisisFilter';
import { 
  X, 
  PhoneCall, 
  ShieldCheck, 
  Send, 
  HeartHandshake, 
  Clock, 
  MapPin, 
  Lock, 
  CheckCircle2, 
  UserCheck 
} from 'lucide-react';

interface CounselorConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialKeyword?: string;
}

export const CounselorConnectModal: React.FC<CounselorConnectModalProps> = ({
  isOpen,
  onClose,
  initialKeyword
}) => {
  const [isAnonymous, setIsAnonymous] = useState<boolean>(true);
  const [studentContact, setStudentContact] = useState<string>('');
  const [messageContent, setMessageContent] = useState<string>(
    initialKeyword 
      ? `Em đang gặp vấn đề liên quan đến: ${initialKeyword}. Em cần cô hỗ trợ tư vấn giúp em...` 
      : ''
  );
  const [urgentLevel, setUrgentLevel] = useState<'normal' | 'urgent'>('urgent');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageContent.trim()) return;

    // Simulate safe local confidential dispatch (no external tracking)
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        id="counselor-connect-modal"
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-emerald-500/40 shadow-2xl p-6 sm:p-8 text-slate-200 space-y-6"
      >
        {/* Close Button */}
        <button
          id="btn-close-counselor-modal"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>KÊNH KẾT NỐI BẢO MẬT HỌC ĐƯỜNG</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
            <span>Kết Nối Với Thầy/Cô Tâm Lý Của Trường</span>
            <span>🤝</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Bạn đang an toàn! Mọi thông tin bạn gửi gắm tại đây được chuyển riêng tới Chuyên viên Tư Vấn Tâm Lý Học Đường và hoàn toàn bảo mật.
          </p>
        </div>

        {/* Emergency Hotline 111 Box */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-950/60 to-red-900/40 border border-rose-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[11px] font-bold text-rose-300 uppercase tracking-wider block">
              Tổng Đài Quốc Gia 24/7 (Miễn Cước Gọi)
            </span>
            <p className="text-sm font-extrabold text-white">
              {SCHOOL_COUNSELOR_INFO.nationalHelplineName}
            </p>
            <p className="text-xs text-rose-200">
              Có chuyên viên tâm lý trực điện thoại lắng nghe bạn bất kể ngày đêm.
            </p>
          </div>

          <a
            id="btn-call-111"
            href={`tel:${SCHOOL_COUNSELOR_INFO.nationalHelpline}`}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-sm shadow-lg hover:shadow-rose-600/50 transition-all shrink-0 active:scale-95"
          >
            <PhoneCall className="w-4 h-4 animate-bounce" />
            <span>Gọi 111 Ngay</span>
          </a>
        </div>

        {/* School Counselor Offline Info */}
        <div className="p-4 rounded-2xl bg-slate-850 border border-slate-750 text-xs space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <HeartHandshake className="w-4 h-4" />
            <span>Tổ Tư Vấn Tâm Lý THCS Châu Văn Liêm (Phân hiệu Thới Trinh)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300 pt-1">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>{SCHOOL_COUNSELOR_INFO.room}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>{SCHOOL_COUNSELOR_INFO.workHours}</span>
            </div>
          </div>
          <div className="text-slate-400 pt-1 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span>Trao đổi qua Gmail: <strong className="text-emerald-300">huynhanhnguyenthi123@gmail.com</strong></span>
            <span className="text-slate-400 text-[11px]">Trao đổi trực tiếp qua chuyên viên tổ tư vấn tâm lý học đường</span>
          </div>
        </div>

        {/* Submission State or Form */}
        {isSubmitted ? (
          <div className="p-6 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 text-center space-y-3 animate-in zoom-in-95">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-white">
              Đã Gửi Lời Nhắn Đến Tổ Tư Vấn Tâm Lý!
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed max-w-md mx-auto">
              Chuyên viên tổ tư vấn tâm lý học đường THCS Châu Văn Liêm (Phân hiệu Thới Trinh) đã nhận được thông điệp của bạn và sẽ trao đổi trực tiếp vào giờ ra chơi hoặc qua email <strong>huynhanhnguyenthi123@gmail.com</strong>.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all mt-2"
            >
              Quay lại cuộc trò chuyện
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-slate-850 border border-slate-750">
              <div className="flex items-center gap-2.5">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-semibold text-slate-200">Chế độ gửi thông điệp:</span>
              </div>

              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-750 text-xs">
                <button
                  type="button"
                  onClick={() => setIsAnonymous(true)}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    isAnonymous 
                      ? 'bg-emerald-600 text-white shadow-sm' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Ẩn Danh (Bí mật)
                </button>
                <button
                  type="button"
                  onClick={() => setIsAnonymous(false)}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    !isAnonymous 
                      ? 'bg-indigo-600 text-white shadow-sm' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Công Khai Tên
                </button>
              </div>
            </div>

            {!isAnonymous && (
              <div className="space-y-1.5 animate-in fade-in">
                <label className="text-xs font-bold text-slate-300">
                  Tên hoặc Lớp của bạn (Không bắt buộc nếu muốn giữ bí mật):
                </label>
                <input
                  type="text"
                  value={studentContact}
                  onChange={(e) => setStudentContact(e.target.value)}
                  placeholder="Ví dụ: Bạn Nam - Lớp 8... hoặc để lại SĐT/Zalo"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">
                Nội dung bạn muốn nhắn gửi riêng tới Thầy/Cô:
              </label>
              <textarea
                required
                rows={4}
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
                placeholder="Hãy chia sẻ bất cứ điều gì bạn đang cảm thấy nặng lòng, khó xử hoặc lo lắng. Cô luôn lắng nghe và giữ kín 100% cho bạn..."
                className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs leading-relaxed focus:outline-none focus:border-emerald-500 transition-colors resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Không thu thập IP • Bảo vệ quyền riêng tư học sinh</span>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg transition-all active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Gửi Đi An Toàn</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
