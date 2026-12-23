import { GameProgress, LevelId } from '../types';

const STORAGE_KEY = 'splitgeo_pitch_game_v1';

export const DEFAULT_PROGRESS: GameProgress = {
  bestScores: {},
  completedLevels: [],
  userMode: 'none',
  userName: '',
  soundEnabled: true,
};

export function loadProgress(): GameProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<GameProgress>;
    const validLevels = Array.isArray(parsed.completedLevels)
      ? parsed.completedLevels.filter((id): id is LevelId => Number.isInteger(id) && id >= 1 && id <= 7)
      : [];
    return {
      bestScores: parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {},
      completedLevels: validLevels,
      userMode:
        parsed.userMode === 'guest' || parsed.userMode === 'signed-in' ? parsed.userMode : 'none',
      userName: typeof parsed.userName === 'string' ? parsed.userName.slice(0, 40) : '',
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: GameProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function getTotalScore(progress: GameProgress): number {
  return Object.values(progress.bestScores).reduce<number>((sum, val) => sum + (val ?? 0), 0);
}
