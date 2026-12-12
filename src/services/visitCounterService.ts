import { SectionType } from '../types';

export interface DailyVisitPoint {
  date: string;
  count: number;
}

export interface VisitStats {
  totalVisits: number;
  todayVisits: number;
  uniqueVisitors: number;
  todayDate: string;
  recentDays: DailyVisitPoint[];
  sectionViews: Record<SectionType, number>;
  updatedAt: string;
}

const VISITOR_ID_KEY = 'joyhealth_anonymous_visitor_id_v1';
const LOCAL_FALLBACK_KEY = 'joyhealth_visit_stats_fallback_v1';

function getTodayDateKey(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function getOrCreateAnonymousVisitorId(): string {
  try {
    const existing = localStorage.getItem(VISITOR_ID_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const randomPart =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID().replace(/-/g, '')
        : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
    const newId = `jh_${randomPart}`.slice(0, 48);
    localStorage.setItem(VISITOR_ID_KEY, newId);
    return newId;
  } catch {
    return `jh_ephemeral_${Date.now().toString(36)}`;
  }
}

function buildFallbackStats(incrementVisit: boolean, section?: SectionType): VisitStats {
  const todayKey = getTodayDateKey();
  let stored: {
    totalVisits: number;
    dailyVisits: Record<string, number>;
    sectionViews: Record<SectionType, number>;
  } = {
    totalVisits: 0,
    dailyVisits: {},
    sectionViews: {
      home: 0,
      main_hub: 0,
      explore3d: 0,
      assessment: 0,
      roadmap: 0,
      game: 0,
    },
  };

  try {
    const raw = localStorage.getItem(LOCAL_FALLBACK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed?.totalVisits === 'number') stored.totalVisits = parsed.totalVisits;
      if (parsed?.dailyVisits && typeof parsed.dailyVisits === 'object') {
        stored.dailyVisits = parsed.dailyVisits;
      }
      if (parsed?.sectionViews && typeof parsed.sectionViews === 'object') {
        stored.sectionViews = { ...stored.sectionViews, ...parsed.sectionViews };
      }
    }
  } catch {
    // Ignore storage read errors
  }

  if (incrementVisit) {
    stored.totalVisits += 1;
    stored.dailyVisits[todayKey] = (stored.dailyVisits[todayKey] ?? 0) + 1;
  }
  if (section) {
    stored.sectionViews[section] = (stored.sectionViews[section] ?? 0) + 1;
  }

  try {
    localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(stored));
  } catch {
    // Ignore storage write errors
  }

  const recentDays: DailyVisitPoint[] = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const key = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(d);
    recentDays.push({ date: key, count: stored.dailyVisits[key] ?? 0 });
  }

  return {
    totalVisits: stored.totalVisits,
    todayVisits: stored.dailyVisits[todayKey] ?? 0,
    uniqueVisitors: stored.totalVisits > 0 ? 1 : 0,
    todayDate: todayKey,
    recentDays,
    sectionViews: stored.sectionViews,
    updatedAt: new Date().toISOString(),
  };
}

// Module-level promise ensures React StrictMode double-mount never double-counts a single page load
let initialVisitPromise: Promise<VisitStats> | null = null;

export function recordInitialPageVisit(initialSection: SectionType = 'home'): Promise<VisitStats> {
  if (initialVisitPromise) {
    return initialVisitPromise;
  }

  const visitorId = getOrCreateAnonymousVisitorId();

  initialVisitPromise = fetch('/api/visits/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      visitorId,
      section: initialSection,
      eventType: 'visit',
    }),
  })
    .then(async (res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as VisitStats;
      return data;
    })
    .catch(() => buildFallbackStats(true, initialSection));

  return initialVisitPromise;
}

export async function recordSectionView(section: SectionType): Promise<VisitStats | null> {
  const visitorId = getOrCreateAnonymousVisitorId();
  try {
    const res = await fetch('/api/visits/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        visitorId,
        section,
        eventType: 'section',
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as VisitStats;
  } catch {
    return buildFallbackStats(false, section);
  }
}

export async function fetchVisitStats(): Promise<VisitStats> {
  try {
    const res = await fetch('/api/visits');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as VisitStats;
  } catch {
    return buildFallbackStats(false);
  }
}
