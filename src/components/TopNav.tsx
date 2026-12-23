import { Check, Volume2, VolumeX, Trophy } from 'lucide-react';
import { LEVELS } from '../data/levels';
import { LevelId, ViewMode } from '../types';

interface TopNavProps {
  view: ViewMode;
  totalScore: number;
  completedLevels: LevelId[];
  soundEnabled: boolean;
  onNavigate: (view: ViewMode) => void;
  onToggleSound: () => void;
}

export function TopNav({
  view,
  totalScore,
  completedLevels,
  soundEnabled,
  onNavigate,
  onToggleSound,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#0F172A]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Brand wordmark returning to Landing Page */}
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="text-lg sm:text-xl font-extrabold tracking-tight text-white hover:text-[#34D399] transition-colors whitespace-nowrap shrink-0 font-[Outfit,var(--font-sans)]"
          title="მთავარ გვერდზე დაბრუნება"
        >
          Split<span className="text-[#34D399]">Geo</span>
        </button>

        {/* Zone 2: Direct jump buttons to Landing + Levels 1-7 */}
        <nav
          aria-label="დონეებზე გადასვლა"
          className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar py-1"
        >
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className={`px-2.5 sm:px-3 h-8 sm:h-9 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              view === 'landing'
                ? 'bg-white text-[#0F172A] font-semibold'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            მთავარი
          </button>

          <div className="w-px h-4 bg-white/15 mx-0.5 shrink-0" aria-hidden="true" />

          {LEVELS.map((lvl) => {
            const isActive = view === lvl.id;
            const isDone = completedLevels.includes(lvl.id);
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onNavigate(lvl.id)}
                title={`${lvl.id}. ${lvl.title}`}
                aria-label={`დონე ${lvl.id}: ${lvl.title}`}
                className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-xs sm:text-sm font-bold tabular-nums transition-all whitespace-nowrap shrink-0 flex items-center justify-center ${
                  isActive
                    ? 'bg-[#34D399] text-[#0F172A] shadow-sm shadow-[#34D399]/30'
                    : isDone
                      ? 'bg-[#34D399]/20 text-[#34D399] hover:bg-[#34D399]/30'
                      : 'bg-white/5 text-white/80 hover:bg-white/15 hover:text-white'
                }`}
              >
                {lvl.id}
                {isDone && !isActive && (
                  <Check
                    className="w-2.5 h-2.5 absolute -top-0.5 -right-0.5 text-[#34D399] bg-[#0F172A] rounded-full"
                    strokeWidth={3}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Score + Sound toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold tabular-nums text-white whitespace-nowrap shrink-0"
            title="შენახული ჯამური ქულა"
          >
            <Trophy className="w-4 h-4 text-[#34D399]" />
            <span>{totalScore}</span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'ხმის გამორთვა' : 'ხმის ჩართვა'}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center text-white/75 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
