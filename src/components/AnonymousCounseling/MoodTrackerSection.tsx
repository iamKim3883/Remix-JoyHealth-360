import React, { useState } from 'react';
import { 
  Heart, 
  Sparkles, 
  ShieldCheck, 
  AlertTriangle, 
  PhoneCall, 
  Mail, 
  ExternalLink,
  MessageSquareHeart,
  Send,
  Copy,
  Check,
  GraduationCap,
  ArrowRight,
  Wind,
  Sparkle
} from 'lucide-react';
import { getAnonymousUserToken } from '../../services/counselingService';

interface MoodTrackerSectionProps {
  onOpenStressRelief?: () => void;
  onOpenChat: () => void;
}

type IssueType = 'mental' | 'physical';

export const MoodTrackerSection: React.FC<MoodTrackerSectionProps> = ({
  onOpenStressRelief,
  onOpenChat
}) => {
  const [selectedIssue, setSelectedIssue] = useState<IssueType>('mental');
  const [userStory, setUserStory] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const anonToken = getAnonymousUserToken();
  const recipientEmail = 'huynhanhnguyenthi123@gmail.com';

  const issueLabel = selectedIssue === 'mental' ? 'Căng thẳng tinh thần & Học đường' : 'Tổn thương thể chất & Bạo lực học đường';
  const mailSubject = `[JOYHEALTH 360 - Góc Tâm Sự] Thư tư vấn: ${issueLabel}`;
  const mailBody = `Kính gửi Thầy/Cô và Chuyên viên tư vấn tâm lý học đường JOYHEALTH 360,

Em gửi thư này ẩn danh từ nền tảng JOYHEALTH 360 để nhờ Thầy/Cô lắng nghe và hỗ trợ:

1. Mã ẩn danh của em: ${anonToken}
2. Vấn đề em đang đối mặt: ${issueLabel}
3. Nội dung tâm sự của em:
${userStory ? userStory : '(Em chưa ghi chi tiết, em muốn trao đổi trực tiếp qua thư này)'}
4. Thời gian gửi: ${new Date().toLocaleString('vi-VN')}

Em rất mong nhận được phản hồi tư vấn và hướng dẫn giải pháp an toàn từ Thầy/Cô. Em xin chân thành cảm ơn!`;

  const mailtoLink = `mailto:${recipientEmail}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  const gmailWebLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipientEmail}&su=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

  const handleCopyEmailContent = () => {
    navigator.clipboard.writeText(`Gửi tới: ${recipientEmail}\nTiêu đề: ${mailSubject}\n\n${mailBody}`);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleDirectSendMail = () => {
    window.location.href = mailtoLink;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* 1. MỤC NỔI BẬT THEO YÊU CẦU: LO LẮNG ĐIỂM SỐ => DẪN QUA A8 ZENITH HUB */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 border-2 border-indigo-500/40 p-5 sm:p-6 shadow-2xl transition-all hover:border-indigo-400">
        <div className="absolute -top-12 -right-12 w-44 h-44 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              <span>HỌC TẬP &amp; ĐỊNH HƯỚNG TƯƠNG LAI</span>
            </div>
            
            <h3 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
              <span>Lo Lắng Điểm Số?</span>
              <span className="text-indigo-400 text-sm sm:text-base font-semibold">Khám phá A8 Zenith Hub</span>
            </h3>
            
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Nếu bạn đang gặp áp lực thi cử, sợ điểm kém hoặc chưa tìm ra phương pháp học phù hợp, hãy ghé qua <strong>A8 Zenith Hub</strong> để trang bị bí quyết học thông minh, giảm tải căng thẳng và định hướng bản thân vững vàng.
            </p>
          </div>

          <a
            id="link-a8-zenith-hub"
            href="https://a8-zenith-hub-h-c-t-p-v-h-ng-nghi-p-t-6789.ai.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-black text-xs sm:text-sm shadow-xl hover:shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Đến A8 Zenith Hub Ngay</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* 2. THANH BẢO MẬT & TIỆN ÍCH THỞ NHANH */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs shadow-md">
        <div className="flex items-center gap-2 text-slate-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Mã bảo mật: <strong className="text-emerald-300 font-mono">{anonToken}</strong> (100% bí mật, không lưu IP)</span>
        </div>

        {onOpenStressRelief && (
          <button
            onClick={onOpenStressRelief}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-pink-300 border border-pink-500/30 text-xs font-bold transition-all"
          >
            <Wind className="w-3.5 h-3.5" />
            <span>Bài Tập Thở 4-7-8 Giảm Căng Thẳng</span>
          </button>
        )}
      </div>

      {/* 3. BỐ CỤC TÂM SỰ & GIẢI PHÁP: NGẮN GỌN, DỄ HIỂU, TÁC DỤNG TRỰC TIẾP */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* CỘT TRÁI (5/12): CHỌN VẤN ĐỀ & VIẾT TÂM SỰ */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
            <h4 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-300 flex items-center justify-center text-xs">1</span>
              <span>Bạn đang bận lòng về điều gì?</span>
            </h4>

            {/* 2 Tùy chọn trực tiếp */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedIssue('mental')}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  selectedIssue === 'mental'
                    ? 'bg-purple-950/60 border-purple-500 text-white shadow-md'
                    : 'bg-slate-850 border-slate-750 text-slate-400 hover:text-white'
                }`}
              >
                <div className="text-2xl mb-1">🧠</div>
                <div className="text-xs font-black">Áp Lực &amp; Tinh Thần</div>
                <div className="text-[10px] text-slate-400 line-clamp-1">Buồn bã, cô đơn, tự ti...</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedIssue('physical')}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  selectedIssue === 'physical'
                    ? 'bg-rose-950/60 border-rose-500 text-white shadow-md'
                    : 'bg-slate-850 border-slate-750 text-slate-400 hover:text-white'
                }`}
              >
                <div className="text-2xl mb-1">🩹</div>
                <div className="text-xs font-black">Thể Chất &amp; An Toàn</div>
                <div className="text-[10px] text-slate-400 line-clamp-1">Bị đánh, đe dọa vũ lực...</div>
              </button>
            </div>

            {/* Ô Viết tâm sự ngắn gọn */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
                <span>Viết vài dòng tâm sự (Không bắt buộc):</span>
                <span className="text-[10px] text-slate-500">Bảo mật</span>
              </label>
              <textarea
                rows={3}
                value={userStory}
                onChange={(e) => setUserStory(e.target.value)}
                placeholder="Bạn có thể viết câu chuyện của mình tại đây để gửi cho Thầy/Cô tư vấn..."
                className="w-full p-3.5 rounded-2xl bg-slate-850 border border-slate-750 text-white text-xs focus:outline-none focus:border-purple-500 transition-colors leading-relaxed placeholder:text-slate-500 resize-none shadow-inner"
              />
            </div>

            {/* Nút hành động gửi thư trực tiếp */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleDirectSendMail}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white font-black text-xs shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Gửi Thư Ẩn Danh Đến Thầy/Cô Tâm Lý</span>
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmailContent}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white text-[11px] font-semibold border border-slate-700 transition-all cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">Đã chép nội dung thư</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Sao chép thư</span>
                    </>
                  )}
                </button>

                <a
                  href={gmailWebLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white text-[11px] font-semibold border border-slate-700 transition-all text-center"
                >
                  <Mail className="w-3.5 h-3.5 text-rose-400" />
                  <span>Mở Gmail Web</span>
                </a>
              </div>
            </div>

            <div className="text-[11px] text-slate-400 bg-slate-850/70 p-2.5 rounded-xl border border-slate-800">
              Hộp thư chuyên viên: <strong className="text-amber-300 font-mono text-[10px] break-all">huynhanhnguyenthi123@gmail.com</strong>
            </div>
          </div>
        </div>

        {/* CỘT PHẢI (7/12): CÁC GIẢI PHÁP HỖ TRỢ TRỰC TIẾP VÀ HIỆU QUẢ */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs">2</span>
                <span>Các kênh hỗ trợ tức thì dành cho bạn</span>
              </h4>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                Miễn phí &amp; An toàn
              </span>
            </div>

            <div className="space-y-3">
              
              {/* KÊNH 1: TỔNG ĐÀI 111 (KHẨN CẤP QUỐC GIA) */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/40 to-slate-850 border border-amber-500/30 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-amber-400 shrink-0" />
                    <h5 className="text-xs sm:text-sm font-black text-white">Tổng Đài Quốc Gia Bảo Vệ Trẻ Em 111</h5>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Phục vụ 24/7, miễn phí cước 100%. Bảo vệ khẩn cấp khi gặp bạo lực hoặc xâm hại.
                  </p>
                </div>

                <a
                  href="tel:111"
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs shrink-0 shadow-md active:scale-95 transition-all"
                >
                  Gọi 111
                </a>
              </div>

              {/* KÊNH 2: TRÒ CHUYỆN CÙNG AI JOY */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 to-slate-850 border border-purple-500/30 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-base">👩🏻🎓</span>
                    <h5 className="text-xs sm:text-sm font-black text-white">Trò Chuyện Trực Tiếp Cùng AI JOY</h5>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Lắng nghe không phán xét, giải tỏa tâm trạng và tư vấn khoa học y tế - tâm lý.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenChat}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 text-white font-black text-xs shrink-0 shadow-md active:scale-95 transition-all cursor-pointer"
                >
                  <MessageSquareHeart className="w-3.5 h-3.5" />
                  <span>Trò Chuyện</span>
                </button>
              </div>

              {/* KÊNH 3: A8 ZENITH HUB (HỌC TẬP & ĐỊNH HƯỚNG) */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/40 to-slate-850 border border-indigo-500/30 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-indigo-400 shrink-0" />
                    <h5 className="text-xs sm:text-sm font-black text-white">A8 Zenith Hub - Học Tập &amp; Định Hướng</h5>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Gỡ bỏ nỗi sợ điểm số, phương pháp học thông minh và định hướng bản thân.
                  </p>
                </div>

                <a
                  href="https://a8-zenith-hub-h-c-t-p-v-h-ng-nghi-p-t-6789.ai.studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs shrink-0 shadow-md active:scale-95 transition-all"
                >
                  <span>Mở Web</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* LỜI NHẮC ẤM ÁP TỪ JOY */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 text-[11px] text-slate-300 leading-relaxed flex items-start gap-2.5">
                <Heart className="w-4 h-4 text-rose-400 fill-rose-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Bạn không hề đơn độc:</strong> Giá trị của bạn không đo bằng một con số hay ánh nhìn của người khác. Hãy cho mình thời gian nghỉ ngơi và chia sẻ khi bạn sẵn sàng!
                </span>
              </div>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
