import { ClassStepRank } from '../types';
import { INITIAL_SCHOOL_LEADERBOARD } from '../data/pedometerSnackData';

const STEPS_STORAGE_KEY = 'joyhealth_pedometer_user_steps';
const LAST_SYNC_KEY = 'joyhealth_pedometer_last_sync';

export function getUserSteps(): number {
  try {
    const saved = localStorage.getItem(STEPS_STORAGE_KEY);
    if (saved) {
      const num = parseInt(saved, 10);
      if (!isNaN(num) && num >= 0) return num;
    }
  } catch (e) {
    console.error('Failed to read steps from localStorage', e);
  }
  return 6450; // Realistic student starting steps for today
}

export function saveUserSteps(steps: number): void {
  try {
    localStorage.setItem(STEPS_STORAGE_KEY, steps.toString());
    localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString());
  } catch (e) {
    console.error('Failed to save steps to localStorage', e);
  }
}

export function getLastSyncTime(): string {
  try {
    const time = localStorage.getItem(LAST_SYNC_KEY);
    if (time) {
      const d = new Date(time);
      return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')} hôm nay`;
    }
  } catch (e) {
    // fallback
  }
  return 'Vừa xong';
}

export function getLeaderboardData(): ClassStepRank[] {
  const currentSteps = getUserSteps();
  const baselineUserClassTotal = 348200;
  const userClassIncrement = Math.max(0, currentSteps - 6450);

  return INITIAL_SCHOOL_LEADERBOARD.map((item: ClassStepRank) => {
    if (item.isUserClass) {
      const updatedTotal = baselineUserClassTotal + userClassIncrement;
      return {
        ...item,
        totalSteps: updatedTotal,
        avgStepsPerStudent: Math.round(updatedTotal / item.studentCount)
      };
    }
    return item;
  });
}

// Simulates connecting with Google Fit / Apple Health / phone pedometer sensor
export async function syncHealthApiSteps(): Promise<{ steps: number; added: number }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const current = getUserSteps();
      // Add random steps walked (e.g., 350 - 750 steps)
      const added = Math.floor(Math.random() * 400) + 350;
      const newSteps = current + added;
      saveUserSteps(newSteps);
      resolve({ steps: newSteps, added });
    }, 900);
  });
}
