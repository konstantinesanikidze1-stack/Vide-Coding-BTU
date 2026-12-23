export type LevelId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type ViewMode = 'landing' | LevelId;

export type CharacterPose = 'idle' | 'run' | 'celebrate';

export type UserMode = 'guest' | 'signed-in' | 'none';

export interface LevelMeta {
  id: LevelId;
  title: string;
  durationSec: number;
  thesis: string;
  shortObjective: string;
  maxScore: number;
}

export interface GameProgress {
  bestScores: Partial<Record<LevelId, number>>;
  completedLevels: LevelId[];
  userMode: UserMode;
  userName: string;
  soundEnabled: boolean;
}
