import { useEffect, useRef, useState } from 'react';
import { ScanLine, Users, Link2, Check } from 'lucide-react';
import { CharacterSprite } from '../CharacterSprite';
import { sound } from '../../utils/sound';

interface Clue {
  id: number;
  x: number;
  y: number;
  title: string;
  desc: string;
  icon: 'scan' | 'split' | 'link';
}

const CLUES: Clue[] = [
  { id: 1, x: 22, y: 36, title: 'ქვითრის სკანერი', desc: 'ერთი ფოტო — სრული სია', icon: 'scan' },
  { id: 2, x: 52, y: 26, title: 'ავტო-გაყოფა', desc: '2 კლიკით ითვლის წილს', icon: 'split' },
  { id: 3, x: 80, y: 38, title: 'გადარიცხვის ბმული', desc: 'უხერხულობის გარეშე', icon: 'link' },
];

interface LevelProps {
  onScoreChange: (score: number) => void;
  onWin: (finalScore: number) => void;
  timeLeft: number;
  won: boolean;
}

export function Level2Idea({ onScoreChange, onWin, timeLeft, won }: LevelProps) {
  const [collected, setCollected] = useState<number[]>([]);
  const [charX, setCharX] = useState(14);
  const [facingLeft, setFacingLeft] = useState(false);
  const [running, setRunning] = useState(false);
  const [activeNote, setActiveNote] = useState<string>('დააჭირე 3 მანათობელ მინიშნებას!');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!won && timeLeft <= 0) {
      const score = Math.max(50, collected.length * 50);
      onScoreChange(score);
      onWin(score);
    }
  }, [timeLeft, won, collected.length, onScoreChange, onWin]);

  const handleCollect = (clue: Clue) => {
    if (won || collected.includes(clue.id)) return;
    sound.coin();
    setFacingLeft(clue.x < charX);
    setCharX(clue.x);
    setRunning(true);
    setActiveNote(`${clue.title}: ${clue.desc}`);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setRunning(false), 550);

    const nextCollected = [...collected, clue.id];
    setCollected(nextCollected);
    const nextScore = nextCollected.length * 50;
    onScoreChange(nextScore);

    if (nextCollected.length === CLUES.length) {
      window.setTimeout(() => {
        onWin(150);
      }, 420);
    }
  };

  const renderIcon = (icon: Clue['icon']) => {
    if (icon === 'scan') return <ScanLine className="w-7 h-7" />;
    if (icon === 'split') return <Users className="w-7 h-7" />;
    return <Link2 className="w-7 h-7" />;
  };

  return (
    <div className="relative flex-1 w-full bg-[#0F172A]/60 p-4 sm:p-6 overflow-hidden select-none">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #34D399 1px, transparent 1px), linear-gradient(to bottom, #34D399 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
        aria-hidden="true"
      />

      {/* Top progress strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-semibold text-white/90">{activeNote}</span>
        <span className="font-mono font-bold text-[#34D399] tabular-nums">
          {collected.length} / 3 ნაპოვნია
        </span>
      </div>

      {/* 3 Glowing Insight Nodes */}
      {CLUES.map((clue) => {
        const isGot = collected.includes(clue.id);
        return (
          <button
            key={clue.id}
            type="button"
            onClick={() => handleCollect(clue)}
            disabled={isGot}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-20 group"
            style={{ left: `${clue.x}%`, top: `${clue.y}%` }}
          >
            <div className="relative">
              {!isGot && (
                <span
                  className="animate-pulse-ring absolute -inset-2 rounded-2xl bg-[#34D399]/40 pointer-events-none"
                  aria-hidden="true"
                />
              )}
              <div
                className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center border-2 transition-transform duration-150 ${
                  isGot
                    ? 'bg-[#34D399] text-[#0F172A] border-white scale-95'
                    : 'bg-[#1E293B] text-[#34D399] border-[#34D399] shadow-[0_0_24px_rgba(52,211,153,0.35)] group-hover:scale-108'
                }`}
              >
                {isGot ? <Check className="w-8 h-8" strokeWidth={3} /> : renderIcon(clue.icon)}
              </div>
            </div>
            <span
              className={`text-xs sm:text-sm font-bold whitespace-nowrap px-2.5 py-0.5 rounded-lg ${
                isGot ? 'text-[#34D399]' : 'text-white bg-[#0F172A]/85'
              }`}
            >
              {clue.title}
            </span>
          </button>
        );
      })}

      {/* Ground track */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-[#0F172A]/80 border-t border-white/10" />

      {/* Moving character */}
      <div
        className="absolute bottom-5 -translate-x-1/2 transition-all duration-500 ease-out pointer-events-none z-10"
        style={{ left: `${charX}%` }}
      >
        <CharacterSprite
          pose={won ? 'celebrate' : running ? 'run' : 'idle'}
          flipX={facingLeft}
          className="h-32 sm:h-36 w-auto"
          alt="SplitGeo იდეების მაძიებელი"
        />
      </div>
    </div>
  );
}
