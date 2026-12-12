export type SectionType = 'home' | 'main_hub' | 'explore3d' | 'assessment' | 'roadmap' | 'game';

export interface OrganItem {
  id: string;
  name: string;
  nameEn: string;
  latinName?: string;
  category?: string;
  stimulus?: string;
  location?: string;
  summary: string;
  structure: string;
  structurePoints?: string[];
  functions: string[];
  illustrationType: string;
  color: string;
  accentColor: string;
}

export interface BodySystemItem {
  id: string;
  number: number;
  iconEmoji: string;
  name: string;
  latinName: string;
  tagline: string;
  color: string;
  glowColor: string;
  borderColor: string;
  generalFunction: {
    core: string;
    keyPhrase?: string;
    description: string;
    highlights: string[];
  };
  structureOverview: {
    mainComponents: string[];
    description: string;
    flowOrDivision?: {
      title: string;
      items: string[];
    }[];
  };
  organs: OrganItem[];
}

export interface AuthorProfile {
  id: string;
  name: string;
  grade: string;
  avatarText: string;
  avatarUrl?: string;
  role: string;
  mission: string;
  idea: string;
  philosophy: string;
  whyJoined: string;
  responsibilities: string[];
}

export interface SnackNutritionItem {
  id: string;
  name: string;
  calories: number;
  proteinGram: number; // Đạm (Protein)
  fiberGram: number;   // Chất xơ (Fiber)
  carbGram: number;    // Tinh bột (Carbohydrate)
  sugarGram: number;   // Đường (Sugar)
  fatGram: number;     // Chất béo (Lipid)
  exerciseMinutes: number;
  stepsEquiv: number;
  portion: string;
  funReaction: string;
  healthAdvice: string;
  tags: string[];
}

export interface StudentHonorItem {
  id: string;
  studentName: string;
  className: string;
  avatarText: string;
  completedDays: number;
  targetDays: number; // 30
  badgeTitle: string;
  motto: string;
  joinedDate: string;
  isCurrentUser?: boolean;
}

export interface ClassStepRank {
  rank: number;
  className: string;
  gradeGroup: string;
  totalSteps: number;
  studentCount: number;
  avgStepsPerStudent: number;
  isUserClass?: boolean;
  motto: string;
}

export interface AnatomyReference {
  title: string;
  source: string;
  url?: string;
}

export interface AnatomicalIllustration {
  id: string;
  title: string;
  caption: string;
  type: 'external' | 'cross_section' | 'microscopic' | 'pathological' | 'interactive_3d';
  svgBadge?: string;
}

export interface MedicalDisease {
  id: string;
  organId: string;
  organName: string;
  systemId: string;
  systemName: string;
  name: string;
  nameEn: string;
  shortDesc: string;
  howItAffects: string; // Bệnh ảnh hưởng như thế nào?
  affectedStructure: string; // Bộ phận nào bị ảnh hưởng?
  symptoms: string[]; // Dấu hiệu thường gặp
  riskFactors: string[]; // Yếu tố nguy cơ
  prevention: string[]; // Cách phòng ngừa
  whenToSeekMedicalAdvice: string[]; // Khi nào nên tìm sự hỗ trợ y tế?
  comparison: {
    normalTitle: string; // 'CƠ QUAN BÌNH THƯỜNG'
    normalDesc: string;
    diseasedTitle: string; // 'THAY ĐỔI KHI MẮC BỆNH'
    diseasedDesc: string;
    keyDifferences: string[];
  };
  illustrations: AnatomicalIllustration[];
}

export interface OrganKnowledge {
  id: string;
  systemId: string;
  systemName: string;
  name: string;
  nameEn: string;
  latinName: string;
  color: string;
  glowColor: string;
  iconName: string;
  summary: string;
  
  // 01 to 09 Mandatory Knowledge Sections
  section01_Overview: string; // 01. TỔNG QUAN
  section02_Structure: { // 02. CẤU TẠO
    overview: string;
    parts: { name: string; desc: string }[];
  };
  section03_Function: { // 03. CHỨC NĂNG
    main: string;
    details: string[];
  };
  section04_Mechanism: string; // 04. CƠ CHẾ HOẠT ĐỘNG
  section05_RelatedOrgans: { name: string; relationship: string }[]; // 05. CÁC CƠ QUAN LIÊN QUAN
  section06_Diseases: MedicalDisease[]; // 06. BỆNH THƯỜNG GẶP
  section07_WarningSigns: string[]; // 07. DẤU HIỆU CẦN CHÚ Ý
  section08_Prevention: string[]; // 08. PHÒNG NGỪA VÀ BẢO VỆ
  section09_BeneficialHabits: { // 09. THỰC PHẨM / THÓI QUEN CÓ LỢI
    foods: { name: string; benefit: string; icon: string }[];
    habits: string[];
  };

  anatomicalIllustrations: AnatomicalIllustration[];
  references: AnatomyReference[];
}

export interface SystemInfo {
  id: string;
  name: string;
  nameEn: string;
  latinName: string;
  iconName: string;
  color: string;
  glowColor: string;
  shortDescription: string;
  groupName: string;
  organIds: string[];
}

export interface OrganDisease {
  name: string;
  symptoms: string[];
  causes: string[];
  treatment: string[];
  prevention: string[];
}

export interface OrganData {
  id: string;
  name: string;
  nameEn: string;
  latinName: string;
  region: 'HEAD' | 'NECK' | 'THORAX' | 'ABDOMEN' | 'PELVIS';
  side: 'left' | 'right' | 'center';
  system: string;
  systemName: string;
  aliases: string[];
  position3D: [number, number, number];
  color: string;
  glowColor: string;
  icon: string;
  summary: string;
  structure: {
    overview: string;
    parts: { name: string; desc: string }[];
  };
  function: {
    main: string;
    details: string[];
  };
  nutrition: {
    keyNutrients: string[];
    recommendedFoods: { name: string; benefit: string; icon: string }[];
    harmfulHabits: string[];
  };
  diseases: OrganDisease[];
  funFact: string;
  references: AnatomyReference[];
}

export interface AnatomyLayer {
  id: 'skin' | 'muscle' | 'skeleton' | 'nervous' | 'circulatory' | 'respiratory' | 'digestive' | 'urinary' | 'endocrine' | 'reproductive' | 'lymphatic' | 'sensory';
  name: string;
  color: string;
  icon: string;
  visible: boolean;
  opacity: number;
  description: string;
}

export interface QuestionOption {
  id: string;
  text: string;
  scoreMental: number; // 0 - 10
  scorePhysical: number; // 0 - 10
  riskCategory?: string;
  tag?: string;
}

export interface Question {
  id: number;
  category: 'mental' | 'physical' | 'diet' | 'lifestyle';
  categoryName: string;
  categoryGroup: 'mental_physical' | 'diet_lifestyle';
  title: string;
  description?: string;
  options: QuestionOption[];
}

export interface UserAnswer {
  questionId: number;
  selectedOptionId: string;
  customOpinion: string;
}

export type AssessmentGroupKey = 'sleep' | 'nutrition_water' | 'activity' | 'mental' | 'physical';

export interface Assessment20Option {
  key: 'A' | 'B' | 'C' | 'D';
  points: 1 | 2 | 3 | 4;
  text: string;
  shortLabel?: string;
  habitQuality: 'poor' | 'fair' | 'good' | 'optimal';
}

export interface Assessment20Question {
  id: number;
  groupKey: AssessmentGroupKey;
  groupName: string;
  groupEmoji: string;
  title: string;
  aspectDescription: string;
  options: Assessment20Option[];
}

export interface GroupScoreDetail {
  groupKey: AssessmentGroupKey;
  groupName: string;
  groupEmoji: string;
  score: number;
  maxScore: number;
  percentage: number;
  statusLabel: string;
  statusColor: string;
  analysisText: string;
  keyStrengths: string[];
  keyImprovements: string[];
}

export interface HealthRiskCard {
  id: string;
  title: string;
  category: string;
  iconName: string;
  relatedOrgan: string;
  lifestyleReason: string;
  prevention: string;
  note: string;
  severity: 'low' | 'medium' | 'high';
}

export interface PersonalGoalTask {
  id: string;
  title: string;
  description: string;
  groupKey: AssessmentGroupKey;
  groupName: string;
  groupEmoji: string;
  actionStep: string;
  targetMetric: string;
  completed?: boolean;
}

export interface DiagnosticRiskItem {
  id: string;
  category: 'mental' | 'physical';
  categoryLabel: string;
  predictedDisease: string; // Bệnh (dự đoán)
  signs: string; // Dấu hiệu
  causes: string; // Nguyên nhân
  treatment: string[]; // Phương pháp điều trị / Giải pháp
  source: string; // Nguồn thông tin (WHO, APA, NIMH, Harvard, Stanford, AASM, DSM-5, Bộ Y Tế, Mayo Clinic)
  severity: 'low' | 'medium' | 'high';
  suggestedRoadmapPlanId: string;
}

export interface AssessmentResult {
  mentalScore: number;
  physicalScore: number;
  dietScore: number;
  lifestyleScore: number;
  totalScore: number; // 20 - 80 points
  profileKey: 'undernutrition' | 'obesity_risk' | 'cardio_blood' | 'digestive' | 'sleep_stress' | 'healthy_balanced';
  profileTitle: string;
  profileSummary: string;
  riskWarnings: {
    organ: string;
    riskTitle: string;
    cause: string;
    severity: 'low' | 'medium' | 'high';
  }[];
  recommendations: {
    nutrition: string[];
    activity: string[];
    lifestyle: string[];
    mental: string[];
  };
  suggestedRoadmapId: string;
  answers: UserAnswer[];

  // 20-Question Standard Fields
  ratingBadge?: {
    level: 'very_positive' | 'positive' | 'need_improvement' | 'need_attention' | 'seek_support';
    title: string;
    description: string;
    color: string;
    scoreRange: string;
  };
  questionAnswers?: Record<number, { choice: 'A' | 'B' | 'C' | 'D'; points: number; text: string; questionTitle: string }>;
  groupScores?: Record<AssessmentGroupKey, GroupScoreDetail>;
  healthRisks?: HealthRiskCard[];
  diagnosticRisks?: DiagnosticRiskItem[]; // Bệnh dự đoán theo chuẩn WHO / APA / AASM
  personalGoals?: PersonalGoalTask[];
  retestDate?: string;
  previousScore?: number;
  isRetest?: boolean;
}

export interface MealItem {
  name: string;
  calories: number;
  ingredients: string;
  nutrients: string;
  completed: boolean;
  replacementMeal?: string;
  skipped?: boolean;
  aiFeedback?: string;
}

export interface DailyGoal {
  title: string;
  target: string;
  completed: boolean;
  category: 'exercise' | 'sleep' | 'water' | 'mental';
}

export interface RoadmapDay {
  day: number;
  dayTitle: string;
  focus: string;
  meals: {
    breakfast: MealItem;
    lunch: MealItem;
    snack: MealItem;
    dinner: MealItem;
  };
  goal: DailyGoal;
  userNote?: string;
  dayCompleted?: boolean;
  dailyReport?: {
    date: string;
    completionRate: number;
    caloriesConsumed: number;
    rating: 'excellent' | 'good' | 'need_improvement';
    feedback: string;
    encouragement: string;
    nextDayTip: string;
  };
}

export interface RoadmapPlan {
  id: string;
  title: string;
  badge: string;
  targetGroup: string;
  description: string;
  color: string;
  borderColor: string;
  iconName: string;
  totalDays: number;
  calorieTarget: string;
  waterTarget: string;
  exerciseTarget: string;
  days: RoadmapDay[];
}

// -------------------------------------------------------------
// ANONYMOUS MOOD TRACKER & AI COUNSELING TYPES (THCS 11-15 tuổi)
// -------------------------------------------------------------
export type MoodType = 'happy' | 'neutral' | 'stressed' | 'angry' | 'exhausted';

export interface MoodConfig {
  type: MoodType;
  label: string;
  sublabel: string;
  emoji: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
}

export interface MoodLogEntry {
  id: string;
  type: MoodType;
  timestamp: number;
  dateStr: string; // YYYY-MM-DD
  note?: string;
  tag?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai' | 'system';
  text: string;
  timestamp: number;
  isCrisis?: boolean;
  crisisData?: {
    keyword: string;
    hotline: string;
    showCounselorConnect?: boolean;
  };
}

