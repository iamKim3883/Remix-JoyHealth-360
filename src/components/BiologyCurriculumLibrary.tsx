import React, { useState, useMemo } from 'react';
import { BIOLOGY_CURRICULUM, BiologyTopic } from '../data/biologyCurriculumData';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Search,
  CheckCircle2,
  HelpCircle,
  ChevronRight,
  ArrowLeft,
  Dna,
  Heart,
  Brain,
  Leaf,
  Cpu,
  Compass,
  Activity,
  ShieldCheck,
  Stethoscope,
  Award,
  Filter,
  Lightbulb,
  Share2,
  Check
} from 'lucide-react';

interface BiologyCurriculumLibraryProps {
  onNavigateBack?: () => void;
  onNavigateToAssessment?: () => void;
}

export const BiologyCurriculumLibrary: React.FC<BiologyCurriculumLibraryProps> = ({
  onNavigateBack,
  onNavigateToAssessment
}) => {
  // Filter States
  const [selectedGrade, setSelectedGrade] = useState<number | 'all'>('all');
  const [selectedLevel, setSelectedLevel] = useState<'all' | 'basic' | 'advanced'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTopic, setSelectedTopic] = useState<BiologyTopic | null>(null);
  const [showChallengeAnswer, setShowChallengeAnswer] = useState<boolean>(false);
  const [copiedTakeaway, setCopiedTakeaway] = useState<boolean>(false);

  // Render dynamic icon helper
  const renderTopicIcon = (iconName: string, className = 'w-5 h-5') => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Leaf': return <Leaf className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      case 'Compass': return <Compass className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Heart': return <Heart className={className} />;
      case 'Brain': return <Brain className={className} />;
      case 'ShieldCheck': return <ShieldCheck className={className} />;
      case 'Dna': return <Dna className={className} />;
      case 'Stethoscope': return <Stethoscope className={className} />;
      case 'Award': return <Award className={className} />;
      default: return <BookOpen className={className} />;
    }
  };

  // Filtered Topics
  const filteredTopics = useMemo(() => {
    return BIOLOGY_CURRICULUM.filter((topic) => {
      const matchGrade = selectedGrade === 'all' || topic.grade === selectedGrade;
      const matchLevel = selectedLevel === 'all' || topic.level === selectedLevel;
      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.subtitle.toLowerCase().includes(q) ||
        topic.tag.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.keyPoints.some((k) => k.toLowerCase().includes(q));

      return matchGrade && matchLevel && matchQuery;
    });
  }, [selectedGrade, selectedLevel, searchQuery]);

  const handleCopyTakeaway = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedTakeaway(true);
    setTimeout(() => setCopiedTakeaway(false), 2000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 pb-16">
      {/* ========================================================================= */}
      {/* 1. HEADER BANNER: CẨM NANG SINH HỌC THCS (LỚP 6 - 7 - 8 - 9)             */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <GraduationCap className="w-4 h-4 text-emerald-400" />
              <span>CHƯƠNG TRÌNH SINH HỌC THCS (LỚP 6 - 7 - 8 - 9)</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Cẩm Nang Sinh Học Căn Bản &amp; Nâng Cao
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Hệ thống hóa toàn bộ kiến thức Sinh học từ tế bào thực vật (Lớp 6), thế giới động vật (Lớp 7), giải phẫu sinh lý cơ thể người (Lớp 8) đến di truyền học &amp; công nghệ sinh học (Lớp 9). Bố cục khoa học, minh họa trực quan, có câu hỏi tư duy và bài học thực tiễn cho học sinh.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="px-2.5 py-1 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-green-400" />
                Lớp 6: Tế bào &amp; Thực vật
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-amber-400" />
                Lớp 7: Động vật học
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-rose-400" />
                Lớp 8: Cơ thể người
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5">
                <Dna className="w-3.5 h-3.5 text-violet-400" />
                Lớp 9: Di truyền &amp; Sinh thái
              </span>
            </div>
          </div>

          {onNavigateBack && (
            <button
              onClick={onNavigateBack}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition-all shrink-0 self-start md:self-center"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay Lại</span>
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SEARCH & FILTER TOOLBAR                                                */}
      {/* ========================================================================= */}
      <div className="bg-slate-850 p-4 sm:p-6 rounded-3xl border border-slate-750 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm: Tế bào, quang hợp, tim mạch, ADN, insulin, quy tắc Bergmann..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-900 border border-slate-750 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-500/60 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                Xóa
              </button>
            )}
          </div>

          {/* Level Toggle: Căn bản / Nâng cao */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-900 rounded-2xl border border-slate-750 text-xs shrink-0 self-start md:self-center">
            <button
              onClick={() => setSelectedLevel('all')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                selectedLevel === 'all'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Tất cả mức độ
            </button>
            <button
              onClick={() => setSelectedLevel('basic')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1 ${
                selectedLevel === 'basic'
                  ? 'bg-emerald-500 text-slate-950 shadow-md font-black'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>🌱 Căn Bản</span>
            </button>
            <button
              onClick={() => setSelectedLevel('advanced')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1 ${
                selectedLevel === 'advanced'
                  ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>⚡ Nâng Cao</span>
            </button>
          </div>
        </div>

        {/* Grade Pills Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs font-bold text-slate-400 shrink-0 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            Khối lớp:
          </span>
          {[
            { id: 'all', label: 'Tất cả khối lớp' },
            { id: 6, label: 'Lớp 6 (Tế bào & Thực vật)' },
            { id: 7, label: 'Lớp 7 (Động vật học)' },
            { id: 8, label: 'Lớp 8 (Cơ thể người)' },
            { id: 9, label: 'Lớp 9 (Di truyền & Sinh thái)' }
          ].map((gradeTab) => (
            <button
              key={gradeTab.id}
              onClick={() => setSelectedGrade(gradeTab.id as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
                selectedGrade === gradeTab.id
                  ? 'bg-slate-700 text-white border-slate-500 shadow-sm'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {gradeTab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. TOPIC CARDS GRID (CLEAN, LOGICAL, NOT CLUTTERED)                       */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTopics.map((topic) => {
          const isSelected = selectedTopic?.id === topic.id;
          return (
            <div
              key={topic.id}
              id={`card-bio-${topic.id}`}
              onClick={() => {
                setSelectedTopic(topic);
                setShowChallengeAnswer(false);
              }}
              className={`group p-6 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden shadow-lg ${
                isSelected
                  ? 'bg-slate-800 border-emerald-500/80 ring-2 ring-emerald-500/30 -translate-y-1'
                  : 'bg-slate-850 hover:bg-slate-800/90 border-slate-750 hover:border-slate-600 hover:-translate-y-1'
              }`}
            >
              <div className="space-y-4">
                {/* Header tags */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
                      Lớp {topic.grade}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        topic.level === 'advanced'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {topic.level === 'advanced' ? '⚡ Nâng cao' : '🌱 Căn bản'}
                    </span>
                  </div>

                  <div className={`w-9 h-9 rounded-xl ${topic.color.bg} ${topic.color.border} border flex items-center justify-center ${topic.color.text} shadow-sm group-hover:scale-110 transition-transform`}>
                    {renderTopicIcon(topic.icon)}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-1">
                  <h3 className="text-base font-black text-white group-hover:text-emerald-400 transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {topic.subtitle}
                  </p>
                </div>

                {/* Summary snippet */}
                <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed pt-1 border-t border-slate-800">
                  {topic.summary}
                </p>
              </div>

              {/* Action footer */}
              <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-emerald-400 group-hover:translate-x-0.5 transition-transform">
                <span className="text-[11px] font-mono text-slate-400">
                  {topic.tag}
                </span>
                <span className="flex items-center gap-1">
                  Chi tiết &amp; Câu hỏi <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {filteredTopics.length === 0 && (
        <div className="p-12 text-center rounded-3xl bg-slate-850 border border-slate-750 space-y-3">
          <BookOpen className="w-10 h-10 text-slate-500 mx-auto" />
          <h4 className="text-base font-bold text-white">Không tìm thấy chủ đề phù hợp</h4>
          <p className="text-xs text-slate-400">
            Hãy thử tìm bằng từ khóa khác hoặc điều chỉnh bộ lọc Khối lớp và Mức độ.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedGrade('all');
              setSelectedLevel('all');
            }}
            className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-200 hover:text-white"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. DETAIL MODAL: CHUYÊN SÂU CHỦ ĐỀ & CÂU HỎI TƯ DUY                      */}
      {/* ========================================================================= */}
      {selectedTopic && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-750 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col space-y-6 p-6 sm:p-8 relative">
            {/* Close button */}
            <button
              onClick={() => setSelectedTopic(null)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center text-sm font-bold transition-colors"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="space-y-3 pr-10 border-b border-slate-800 pb-5">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg text-xs font-black uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
                  Sinh học Lớp {selectedTopic.grade}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-lg text-xs font-bold uppercase tracking-wider ${
                    selectedTopic.level === 'advanced'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}
                >
                  {selectedTopic.level === 'advanced' ? '⚡ Chuyên đề Nâng cao' : '🌱 Kiến thức Căn bản'}
                </span>
                <span className="text-xs text-slate-400 font-mono">• {selectedTopic.tag}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                <span className={`w-8 h-8 rounded-xl ${selectedTopic.color.bg} ${selectedTopic.color.border} border flex items-center justify-center ${selectedTopic.color.text} text-base shrink-0`}>
                  {renderTopicIcon(selectedTopic.icon)}
                </span>
                <span>{selectedTopic.title}</span>
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                {selectedTopic.subtitle}
              </p>
            </div>

            {/* Core Summary & Key Points */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-850 border border-slate-750 space-y-2">
                <h4 className="text-xs font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Nội dung cốt lõi</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {selectedTopic.summary}
                </p>
              </div>

              {/* Key Bullet Points */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Các luận điểm chính cần ghi nhớ</span>
                </h4>
                <ul className="space-y-2">
                  {selectedTopic.keyPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="p-3 rounded-xl bg-slate-850/60 border border-slate-800 text-xs sm:text-sm text-slate-300 flex items-start gap-2.5"
                    >
                      <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Deep Dive Sections */}
              {selectedTopic.deepDive.map((section, idx) => (
                <div key={idx} className="p-4 sm:p-5 rounded-2xl bg-slate-850 border border-slate-750 space-y-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>{section.sectionTitle}</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {section.content}
                  </p>
                  {section.bullets && (
                    <ul className="space-y-1.5 pt-1 pl-2">
                      {section.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="text-xs text-slate-300 flex items-start gap-2">
                          <span className="text-emerald-400 mt-1">•</span>
                          <span className="leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* Practical School Application */}
              <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/30 space-y-1.5">
                <h4 className="text-xs font-bold text-teal-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-teal-400" />
                  <span>Ứng dụng thực tiễn cho học sinh</span>
                </h4>
                <p className="text-xs sm:text-sm text-teal-100 leading-relaxed">
                  {selectedTopic.practicalApplication}
                </p>
              </div>

              {/* Quick Takeaway Banner with Copy button */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-850 via-indigo-950/40 to-slate-850 border border-indigo-500/30 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                    Ghi nhớ nhanh trong 1 câu:
                  </span>
                  <p className="text-xs font-bold text-white">
                    {selectedTopic.quickTakeaway}
                  </p>
                </div>
                <button
                  onClick={() => handleCopyTakeaway(selectedTopic.quickTakeaway)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold border border-slate-700 flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  {copiedTakeaway ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Đã sao chép</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Sao chép</span>
                    </>
                  )}
                </button>
              </div>

              {/* Interactive Challenge Question */}
              <div className="p-5 rounded-2xl bg-slate-850 border border-slate-750 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4" />
                    <span>Câu hỏi tư duy vận dụng</span>
                  </h4>
                  <button
                    onClick={() => setShowChallengeAnswer(!showChallengeAnswer)}
                    className="text-xs font-bold text-sky-400 hover:text-sky-300 underline underline-offset-4 transition-colors"
                  >
                    {showChallengeAnswer ? 'Ẩn đáp án' : 'Xem đáp án giải thích'}
                  </button>
                </div>

                <p className="text-xs sm:text-sm font-semibold text-white leading-relaxed">
                  ❓ {selectedTopic.challengeQuestion.question}
                </p>

                {showChallengeAnswer && (
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-200 space-y-1 animate-in fade-in duration-150">
                    <span className="text-[11px] font-bold text-emerald-400 block uppercase">
                      💡 Đáp án &amp; Phân tích sinh học:
                    </span>
                    <p className="leading-relaxed">
                      {selectedTopic.challengeQuestion.answer}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-slate-400">
                Chương trình Giáo dục Phổ thông 2018 – Phân môn Sinh học THCS
              </span>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                {onNavigateToAssessment && (
                  <button
                    onClick={() => {
                      setSelectedTopic(null);
                      onNavigateToAssessment();
                    }}
                    className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-xs shadow-md transition-all"
                  >
                    Làm Bài Nhìn Nhận Thói Quen →
                  </button>
                )}
                <button
                  onClick={() => setSelectedTopic(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
