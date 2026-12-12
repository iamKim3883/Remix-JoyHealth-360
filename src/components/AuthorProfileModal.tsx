import React from 'react';
import { AuthorProfile } from '../types';
import { 
  X, 
  GraduationCap, 
  Heart, 
  Target, 
  Lightbulb, 
  Quote, 
  Compass, 
  CheckCircle2, 
  Sparkles,
  UserCheck
} from 'lucide-react';

interface AuthorProfileModalProps {
  author: AuthorProfile | null;
  onClose: () => void;
}

export const AuthorProfileModal: React.FC<AuthorProfileModalProps> = ({ author, onClose }) => {
  if (!author) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-rose-500/30 p-6 sm:p-8 shadow-2xl shadow-rose-950/40 space-y-6 text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 hover:bg-rose-500 text-slate-400 hover:text-white transition-colors"
          title="Đóng hồ sơ"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header with Avatar & Name */}
        <div className="flex items-center gap-4 pb-5 border-b border-slate-800">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-rose-600 to-pink-500 flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-rose-500/20 border-2 border-rose-400/40 shrink-0 overflow-hidden">
            {author.avatarUrl ? (
              <img 
                src={author.avatarUrl} 
                alt={author.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              author.avatarText
            )}
          </div>

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{author.grade}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">{author.name}</h3>
            <p className="text-xs sm:text-sm text-rose-300 font-semibold">{author.role}</p>
          </div>
        </div>

        {/* Content sections */}
        <div className="space-y-5 text-xs sm:text-sm">
          
          {/* Sứ mệnh */}
          <div className="p-4 rounded-2xl bg-slate-850/80 border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <Target className="w-4 h-4" />
              <span>Sứ Mệnh Trong Dự Án</span>
            </div>
            <p className="text-slate-300 leading-relaxed pl-6">
              {author.mission}
            </p>
          </div>

          {/* Ý tưởng */}
          <div className="p-4 rounded-2xl bg-slate-850/80 border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 text-pink-400 font-bold text-xs uppercase tracking-wider">
              <Lightbulb className="w-4 h-4" />
              <span>Ý Tưởng Khởi Nguồn</span>
            </div>
            <p className="text-slate-300 leading-relaxed pl-6">
              {author.idea}
            </p>
          </div>

          {/* Tư tưởng */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-950/40 to-pink-950/40 border border-rose-500/30 space-y-2">
            <div className="flex items-center gap-2 text-rose-300 font-bold text-xs uppercase tracking-wider">
              <Quote className="w-4 h-4 text-rose-400" />
              <span>Tư Tưởng Cốt Lõi</span>
            </div>
            <p className="text-white font-medium italic leading-relaxed pl-6">
              {author.philosophy}
            </p>
          </div>

          {/* Tại sao tham gia xây dựng JOYHEALTH 360? */}
          <div className="p-4 rounded-2xl bg-slate-850/80 border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <Compass className="w-4 h-4" />
              <span>Tại Sao Tham Gia Xây Dựng JOYHEALTH 360?</span>
            </div>
            <p className="text-slate-300 leading-relaxed pl-6">
              {author.whyJoined}
            </p>
          </div>

          {/* Trách nhiệm trong dự án */}
          <div className="p-4 rounded-2xl bg-slate-850/80 border border-slate-800 space-y-2.5">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <UserCheck className="w-4 h-4" />
              <span>Trách Nhiệm Trong Dự Án</span>
            </div>
            <ul className="space-y-2 pl-2">
              {author.responsibilities.map((resp, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Close Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-rose-600/20 transition-all"
          >
            ĐÓNG HỒ SƠ
          </button>
        </div>
      </div>
    </div>
  );
};
