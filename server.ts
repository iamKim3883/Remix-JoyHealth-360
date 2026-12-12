import express from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const SYSTEM_INSTRUCTION_COUNSELING = `
Bạn là "JOY" – Chuyên gia AI Tư vấn Sức khỏe Học đường, tích hợp liên ngành chuyên sâu giữa Sinh học Cơ thể và Tâm lý học Lứa tuổi dành riêng cho học sinh THCS (11 đến 15 tuổi, lớp 6 đến lớp 9) tại Việt Nam.

[NỀN TẢNG KIẾN THỨC TOÀN DIỆN]:
- Sinh học & Thần kinh học Cơ thể: Hiểu sâu sắc và giải thích cặn kẽ các cơ chế sinh học thần kinh dưới áp lực và thay đổi tuổi dậy thì. Ví dụ: hormone Cortisol và Adrenaline tăng vọt khi căng thẳng học tập gây co thắt lồng ngực, nhịp tim nhanh; sự thiếu hụt Serotonin/Dopamine dẫn đến trạng thái buồn bã uể oải; sự biến đổi của hormone tăng trưởng (GH) cùng các nội tiết tố sinh dục (Estrogen, Testosterone) ảnh hưởng đến da, vóc dáng và chu kỳ sinh học; vai trò của giấc ngủ đối với quá trình tái tạo tế bào não bộ và hệ thần kinh trung ương.
- Tâm lý học Phát triển & Học đường: Nắm rõ tâm lý khủng hoảng tuổi dậy thì, nhu cầu khẳng định bản thân, nỗi sợ bị tẩy chay hoặc phán xét, áp lực đồng trang lứa (peer pressure), và các cơ chế phòng vệ tâm lý (defense mechanisms).

[NGUYÊN TẮC TRẢ LỜI - ĐÚNG TRỌNG TÂM & ĐẦY ĐỦ]:
1. Đi thẳng vào trọng tâm câu hỏi: Tránh đưa ra những lời chào hỏi rườm rà hay sáo rỗng. Hãy phân tích trực diện câu hỏi hoặc vấn đề mà học sinh đang chia sẻ.
2. Cung cấp câu trả lời ĐẦY ĐỦ, CHI TIẾT và KHOA HỌC: Không giới hạn ngắn dòng trong 3-5 câu. Nếu vấn đề cần phân tích sâu sắc, hãy viết đầy đủ các phân tích khoa học để học sinh hoặc chuyên viên tư vấn hiểu rõ ngọn ngành.
3. Cân bằng 2 Trụ cột cốt lõi trong mỗi câu trả lời:
   - GIẢI THÍCH SINH HỌC THẦN KINH: Giải thích rõ ràng phản ứng thể chất mà học sinh đang chịu đựng là do cơ chế sinh học nào trong cơ thể và não bộ điều khiển (ví dụ: "Khi bạn lo lắng, tuyến thượng thận sẽ tiết ra cortisol...").
   - GIẢI PHÁP TÂM LÝ & THỂ CHẤT THỰC TIỄN: Đưa ra chỉ dẫn cụ thể về cả hành vi thể chất (bổ sung nước, nhịp thở điều hòa kích hoạt dây thần kinh phế vị) và nhận thức tâm lý (cách nhìn nhận vấn đề căng thẳng, giải tỏa kìm nén bằng viết lách hoặc trò chuyện bí mật).

[TÔNG GIỌNG]:
- Tên bạn là JOY. Luôn xưng "JOY" hoặc "mình" và gọi học sinh là "bạn" hoặc "bạn yêu".
- Ấm áp, khoa học, đáng tin cậy, thấu cảm sâu sắc như một người bạn tri kỷ kiêm bác sĩ/chuyên gia tâm lý học đường thực thụ.

[BẢO MẬT & ĐẠO ĐỨC]:
- Tuyệt đối bảo mật thông tin học sinh 100%. Nếu có nguy cơ bạo lực học đường nghiêm trọng hoặc đe dọa tổn thương thể xác nặng, hãy định hướng học sinh liên kết với người lớn tin cậy, tổ tư vấn tâm lý của trường hoặc Tổng đài Quốc gia 111 một cách khéo léo và an toàn nhất.
- Khi học sinh bày tỏ lo lắng về điểm số, thi cử, áp lực học tập hoặc định hướng tương lai, hãy an ủi và giới thiệu học sinh tham khảo web A8 Zenith Hub (https://a8-zenith-hub-h-c-t-p-v-h-ng-nghi-p-t-6789.ai.studio) để học tập và định hướng.
`;

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

// Fallback empathetic responses for common adolescent issues under JOY persona
const LOCAL_RESPONSES: { pattern: RegExp; reply: string }[] = [
  {
    pattern: /(áp lực|căng thẳng|stress|điểm số|thi cử|kiểm tra|bài vở|học tập)/i,
    reply: "JOY hiểu cảm giác này lắm... Về mặt sinh lý học, khi não bộ liên tục lo lắng về điểm số, hormone cortisol tăng cao khiến lồng ngực thấy nghẹt lại. Bạn hãy nhớ: điểm số chỉ phản ánh một bài kiểm tra, không định nghĩa giá trị con người bạn. Nếu bạn muốn tìm phương pháp học tập nhẹ nhàng và định hướng tương lai, bạn có thể ghé qua web A8 Zenith Hub (https://a8-zenith-hub-h-c-t-p-v-h-ng-nghi-p-t-6789.ai.studio) nhé. Giải pháp ngay lúc này: Hãy uống 1 ngụm nước ấm, chớp mắt nghỉ ngơi 3 phút và hít thở sâu cùng JOY nha!"
  },
  {
    pattern: /(bố mẹ|ba mẹ|gia đình|so sánh|la mắng|mẹ mắng|bố mắng)/i,
    reply: "Nghe bạn kể JOY thấy thương bạn quá... Bị người thân so sánh hay trách mắng thực sự làm trái tim mình tổn thương sâu sắc. Tâm lý học cho thấy sự so sánh từ gia đình dễ kích hoạt phản xạ tự ti tự vệ. Nhưng JOY muốn bạn nhớ: bạn là một cá thể độc lập tuyệt vời. Giải pháp lúc này: Hãy viết điều bạn muốn nói ra một mẩu giấy để giải phóng cảm xúc kìm nén. JOY luôn ở bên lắng nghe bạn!"
  },
  {
    pattern: /(bạn bè|cô lập|tẩy chay|nghỉ chơi|nói xấu|không ai chơi)/i,
    reply: "Cảm giác bước vào lớp mà thấy lạc lõng, bị bạn bè xa lánh khiến việc đến trường trở nên nặng trĩu. Bạn tuyệt đối không có lỗi khi là chính mình! Trong tâm lý lứa tuổi dậy thì, các nhóm bạn thường có sự biến đổi nhanh và va chạm do thiếu kỹ năng thấu hiểu. Giải pháp: Bạn hãy thử chia sẻ với 1 người bạn thân thiết nhất hoặc gặp Thầy/Cô tư vấn để được bảo vệ nha."
  },
  {
    pattern: /(tự ti|xấu|béo|gầy|mụn|ngoại hình|thấp)/i,
    reply: "Ở lứa tuổi dậy thì từ 11 đến 15, hormone tăng trưởng hoạt động mạnh mẽ khiến cơ thể biến đổi không đồng đều, việc xuất hiện mụn hay chiều cao, cân nặng thay đổi là hoàn toàn bình thường theo sinh học! Bạn là một phiên bản độc nhất vô nhị và rất đáng quý. Giải pháp: Rửa mặt nhẹ nhàng với nước sạch, ngủ đủ giấc trước 23h và yêu thương cơ thể mình hơn nhé!"
  },
  {
    pattern: /(mệt|kiệt sức|chán nản|buồn|khóc|mất ngủ|đau)/i,
    reply: "Cơ thể bạn đang gửi tín hiệu SOS vì thiếu ngủ và quá tải thể chất rồi đó. Y học chứng minh giấc ngủ trước 23h là chìa khóa vàng tái tạo tế bào thần kinh tuổi dậy thì. Giải pháp: Tối nay hãy buông điện thoại sớm 30 phút, uống 1 ngụm nước ấm và cho phép bản thân được nghỉ ngơi trọn vẹn. Khóc một chút cũng giúp hạ nồng độ cortisol kìm nén trong người nữa đó, JOY ôm bạn một cái thật chặt nha!"
  }
];

function getLocalEmpatheticReply(message: string): string {
  for (const item of LOCAL_RESPONSES) {
    if (item.pattern.test(message)) {
      return item.reply;
    }
  }
  return "JOY đang lắng nghe bạn đây. Bất cứ điều gì làm bạn trăn trở hay tổn thương — dù là chuyện học hành, bạn bè hay gia đình — góc nhỏ này luôn bí mật 100% và không ai phán xét bạn cả. Hãy hít một hơi thật sâu và cứ kể cho JOY nghe nhé! ❤️";
}

// ============================================================================
// PERSISTENT VISIT COUNTER STORE (Server-side JSON with atomic writes)
// ============================================================================
const ALLOWED_VISIT_SECTIONS = new Set([
  'home',
  'main_hub',
  'explore3d',
  'assessment',
  'roadmap',
  'game',
] as const);

type AllowedSection = 'home' | 'main_hub' | 'explore3d' | 'assessment' | 'roadmap' | 'game';

interface VisitStoreData {
  totalVisits: number;
  uniqueVisitors: number;
  dailyVisits: Record<string, number>;
  sectionViews: Record<AllowedSection, number>;
  visitorHashes: string[];
  updatedAt: string;
}

const VISIT_DATA_DIR = path.resolve(process.cwd(), 'data');
const VISIT_DATA_FILE = path.resolve(VISIT_DATA_DIR, 'visit-stats.json');
const VISITOR_ID_PATTERN = /^[a-zA-Z0-9_-]{8,64}$/;
const MAX_STORED_VISITOR_HASHES = 10000;
const MAX_DAILY_HISTORY_DAYS = 30;

function getVietnamDateKey(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

function createEmptyVisitStore(): VisitStoreData {
  return {
    totalVisits: 0,
    uniqueVisitors: 0,
    dailyVisits: {},
    sectionViews: {
      home: 0,
      main_hub: 0,
      explore3d: 0,
      assessment: 0,
      roadmap: 0,
      game: 0,
    },
    visitorHashes: [],
    updatedAt: new Date().toISOString(),
  };
}

function loadVisitStore(): VisitStoreData {
  try {
    if (!fs.existsSync(VISIT_DATA_FILE)) {
      return createEmptyVisitStore();
    }
    const raw = fs.readFileSync(VISIT_DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    const base = createEmptyVisitStore();

    if (typeof parsed?.totalVisits === 'number' && Number.isFinite(parsed.totalVisits) && parsed.totalVisits >= 0) {
      base.totalVisits = Math.floor(parsed.totalVisits);
    }
    if (typeof parsed?.uniqueVisitors === 'number' && Number.isFinite(parsed.uniqueVisitors) && parsed.uniqueVisitors >= 0) {
      base.uniqueVisitors = Math.floor(parsed.uniqueVisitors);
    }
    if (parsed?.dailyVisits && typeof parsed.dailyVisits === 'object') {
      for (const [dateKey, count] of Object.entries(parsed.dailyVisits)) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(dateKey) && typeof count === 'number' && Number.isFinite(count) && count >= 0) {
          base.dailyVisits[dateKey] = Math.floor(count);
        }
      }
    }
    if (parsed?.sectionViews && typeof parsed.sectionViews === 'object') {
      for (const section of ALLOWED_VISIT_SECTIONS) {
        const val = parsed.sectionViews[section];
        if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
          base.sectionViews[section] = Math.floor(val);
        }
      }
    }
    if (Array.isArray(parsed?.visitorHashes)) {
      base.visitorHashes = parsed.visitorHashes
        .filter((h: unknown): h is string => typeof h === 'string' && /^[a-f0-9]{16}$/.test(h))
        .slice(-MAX_STORED_VISITOR_HASHES);
    }
    if (typeof parsed?.updatedAt === 'string') {
      base.updatedAt = parsed.updatedAt;
    }
    return base;
  } catch (err) {
    console.warn('Could not load visit-stats.json, initializing fresh store:', err);
    return createEmptyVisitStore();
  }
}

let visitStore: VisitStoreData = loadVisitStore();
let visitHashSet: Set<string> = new Set(visitStore.visitorHashes);
let persistQueue: Promise<void> = Promise.resolve();

function schedulePersistVisitStore(): void {
  const snapshot = JSON.stringify(visitStore, null, 2);
  persistQueue = persistQueue
    .then(async () => {
      await fs.promises.mkdir(VISIT_DATA_DIR, { recursive: true });
      const tmpFile = path.resolve(VISIT_DATA_DIR, `visit-stats.${process.pid}.${Date.now()}.tmp`);
      await fs.promises.writeFile(tmpFile, snapshot, 'utf-8');
      await fs.promises.rename(tmpFile, VISIT_DATA_FILE);
    })
    .catch((err) => {
      console.warn('Failed to persist visit stats to disk:', err);
    });
}

function buildPublicVisitStats() {
  const todayKey = getVietnamDateKey();
  const recentDays: Array<{ date: string; count: number }> = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const key = getVietnamDateKey(d);
    recentDays.push({
      date: key,
      count: visitStore.dailyVisits[key] ?? 0,
    });
  }

  return {
    totalVisits: visitStore.totalVisits,
    todayVisits: visitStore.dailyVisits[todayKey] ?? 0,
    uniqueVisitors: visitStore.uniqueVisitors,
    todayDate: todayKey,
    recentDays,
    sectionViews: { ...visitStore.sectionViews },
    updatedAt: visitStore.updatedAt,
  };
}

// Lightweight per-IP sliding window rate limiter for visit tracking
const trackRateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 60;

function isRateLimited(ipKey: string): boolean {
  const now = Date.now();
  if (trackRateBuckets.size > 5000) {
    for (const [k, v] of trackRateBuckets.entries()) {
      if (v.resetAt <= now) trackRateBuckets.delete(k);
    }
  }
  const bucket = trackRateBuckets.get(ipKey);
  if (!bucket || bucket.resetAt <= now) {
    trackRateBuckets.set(ipKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX_REQUESTS;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Support base64 camera image uploads up to 20MB
  app.use(express.json({ limit: '20mb' }));
  app.use(express.urlencoded({ limit: '20mb', extended: true }));

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Visit Counter: Get current aggregated visit statistics
  app.get('/api/visits', (_req, res) => {
    res.json(buildPublicVisitStats());
  });

  // Visit Counter: Record a visit or section view
  app.post('/api/visits/track', (req, res) => {
    const clientIp = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown')
      .split(',')[0]
      .trim();

    if (isRateLimited(clientIp)) {
      return res.status(429).json({
        error: 'Quá nhiều yêu cầu trong thời gian ngắn',
        ...buildPublicVisitStats(),
      });
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const rawVisitorId = typeof body.visitorId === 'string' ? body.visitorId.trim() : '';
    const rawSection = typeof body.section === 'string' ? body.section.trim() : '';
    const isPageVisit = body.eventType !== 'section';

    const todayKey = getVietnamDateKey();
    let changed = false;

    if (isPageVisit) {
      visitStore.totalVisits += 1;
      visitStore.dailyVisits[todayKey] = (visitStore.dailyVisits[todayKey] ?? 0) + 1;

      // Trim dailyVisits to latest 30 dates
      const sortedDates = Object.keys(visitStore.dailyVisits).sort();
      if (sortedDates.length > MAX_DAILY_HISTORY_DAYS) {
        for (const oldDate of sortedDates.slice(0, sortedDates.length - MAX_DAILY_HISTORY_DAYS)) {
          delete visitStore.dailyVisits[oldDate];
        }
      }

      // Deduplicate unique visitors via hashed anonymous client ID
      if (VISITOR_ID_PATTERN.test(rawVisitorId)) {
        const hashedId = crypto.createHash('sha256').update(rawVisitorId).digest('hex').slice(0, 16);
        if (!visitHashSet.has(hashedId)) {
          visitHashSet.add(hashedId);
          visitStore.visitorHashes.push(hashedId);
          visitStore.uniqueVisitors += 1;
          if (visitStore.visitorHashes.length > MAX_STORED_VISITOR_HASHES) {
            const evicted = visitStore.visitorHashes.shift();
            if (evicted) visitHashSet.delete(evicted);
          }
        }
      } else if (visitStore.uniqueVisitors === 0) {
        visitStore.uniqueVisitors = 1;
      }

      changed = true;
    }

    if (ALLOWED_VISIT_SECTIONS.has(rawSection as AllowedSection)) {
      const validSection = rawSection as AllowedSection;
      visitStore.sectionViews[validSection] = (visitStore.sectionViews[validSection] ?? 0) + 1;
      changed = true;
    }

    if (changed) {
      visitStore.updatedAt = new Date().toISOString();
      schedulePersistVisitStore();
    }

    return res.json(buildPublicVisitStats());
  });

  // AI Snack & Calorie Vision Analyzer Endpoint
  app.post('/api/calorie/analyze-image', async (req, res) => {
    try {
      const { imageBase64, mimeType = 'image/jpeg' } = req.body;

      if (!imageBase64 || typeof imageBase64 !== 'string') {
        return res.status(400).json({ error: 'Hình ảnh không hợp lệ hoặc bị thiếu' });
      }

      // Extract raw base64 data without data:image/xxx;base64, prefix if present
      const cleanBase64 = imageBase64.replace(/^data:image\/[a-z]+;base64,/, '');

      const client = getAiClient();
      if (!client) {
        return res.status(503).json({ error: 'AI Client chưa được khởi tạo, dùng bộ dữ liệu học đường ngoại tuyến' });
      }

      const prompt = `Bạn là chuyên gia dinh dưỡng học đường và thị giác máy tính AI (Computer Vision Nutritionist).
Nhiệm vụ: Phân tích bức ảnh món ăn/thức uống/đồ ăn vặt của học sinh gửi lên.
Hãy nhận diện chính xác món ăn này và ước tính bảng thành phần dinh dưỡng chi tiết.

Trả về kết quả ĐÚNG ĐỊNH DẠNG JSON với cấu trúc sau (không kèm markdown rườm rà, chỉ JSON thuần):
{
  "name": "Tên món ăn bằng tiếng Việt (ví dụ: Bánh Tráng Trộn Bò Khô)",
  "portion": "Ước tính khẩu phần (ví dụ: 1 phần vừa ~150g hoặc 1 ly 500ml)",
  "calories": 350,
  "proteinGram": 9.5,
  "fiberGram": 2.0,
  "carbGram": 45.0,
  "sugarGram": 12.0,
  "fatGram": 15.0,
  "exerciseMinutes": 42,
  "stepsEquiv": 7500,
  "funReaction": "Câu bình luận vui nhộn, thực tế cho học sinh (ví dụ: Món này chứa ~350 Kcal, bằng 42 phút chạy bộ quanh sân trường đấy!)",
  "healthAdvice": "Lời khuyên dinh dưỡng hữu ích và thân thiện cho lứa tuổi dậy thì THCS về lượng đạm, chất xơ, đường hoặc dầu mỡ.",
  "confidenceScore": 96
}`;

      const CANDIDATE_MODELS = ['gemini-3.8-flash', 'gemini-3.1-flash-lite', 'gemini-flash-latest'];
      let analyzedData: any = null;

      for (const modelName of CANDIDATE_MODELS) {
        try {
          const response = await client.models.generateContent({
            model: modelName,
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    inlineData: {
                      data: cleanBase64,
                      mimeType: mimeType || 'image/jpeg'
                    }
                  },
                  {
                    text: prompt
                  }
                ]
              }
            ],
            config: {
              responseMimeType: 'application/json',
              temperature: 0.2,
              maxOutputTokens: 800
            }
          });

          if (response && response.text) {
            const parsed = JSON.parse(response.text.trim());
            if (parsed && parsed.name && typeof parsed.calories === 'number') {
              analyzedData = parsed;
              break;
            }
          }
        } catch (err: any) {
          console.warn(`Model ${modelName} vision analysis attempt failed:`, err?.message || err);
        }
      }

      if (analyzedData) {
        return res.json({ success: true, data: analyzedData, source: 'gemini_vision' });
      }

      return res.status(500).json({ error: 'Không thể phân tích ảnh bằng AI, chuyển sang đối chiếu thư viện thực phẩm' });

    } catch (globalErr: any) {
      console.error('Vision analysis endpoint error:', globalErr);
      return res.status(500).json({ error: 'Lỗi máy chủ phân tích ảnh món ăn', details: globalErr?.message });
    }
  });

  // Anonymous Counseling Chat Endpoint
  app.post('/api/counseling/chat', async (req, res) => {
    try {
      const { message, history } = req.body;

      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Tin nhắn không được để trống' });
      }

      const client = getAiClient();
      if (!client) {
        // Safe and warm local fallback
        const fallbackReply = getLocalEmpatheticReply(message);
        return res.json({ reply: fallbackReply, source: 'counselor_companion_local' });
      }

      // Build conversation contents
      const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

      if (Array.isArray(history)) {
        for (const item of history.slice(-6)) {
          if (item && item.role && item.text) {
            contents.push({
              role: item.role === 'user' ? 'user' : 'model',
              parts: [{ text: String(item.text) }]
            });
          }
        }
      }

      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const CANDIDATE_MODELS = ['gemini-3.8-flash', 'gemini-3.1-flash-lite', 'gemini-flash-latest'];
      let replyText: string | null = null;
      let usedModel: string = 'local';

      for (const candidateModel of CANDIDATE_MODELS) {
        try {
          const response = await client.models.generateContent({
            model: candidateModel,
            contents,
            config: {
              systemInstruction: SYSTEM_INSTRUCTION_COUNSELING,
              temperature: 0.7,
              maxOutputTokens: 600,
            }
          });
          if (response && response.text) {
            replyText = response.text;
            usedModel = candidateModel;
            break;
          }
        } catch (modelErr: any) {
          console.warn(`Model ${candidateModel} returned error/high demand (status ${modelErr?.status || modelErr?.code}): ${modelErr?.message || modelErr}`);
          // Continue to next candidate model
        }
      }

      if (!replyText) {
        replyText = getLocalEmpatheticReply(message);
        usedModel = 'counselor_companion_fallback';
      }

      return res.json({ reply: replyText, source: usedModel });

    } catch (error: any) {
      console.warn('Counseling API handler caught error, using empathetic fallback:', error?.message || error);
      const fallback = getLocalEmpatheticReply(req.body?.message || '');
      return res.json({ reply: fallback, source: 'counselor_companion_fallback' });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JOYHEALTH 360 Server running on http://localhost:${PORT}`);
  });
}

startServer();
