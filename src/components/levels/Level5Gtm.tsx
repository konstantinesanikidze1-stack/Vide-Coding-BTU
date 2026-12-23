import { useEffect, useRef, useState } from 'react';
import { BookOpen, Coffee, Users, Code2, GraduationCap, Home, Check } from 'lucide-react';
import { CharacterSprite } from '../CharacterSprite';
import { sound } from '../../utils/sound';

interface CampusSpot {
  id: string;
  label: string;
  users: number;
  icon: 'book' | 'coffee' | 'club' | 'hack' | 'hall' | 'dorm';
}

const SPOTS: CampusSpot[] = [
  { id: 'club', label: 'სტუდკლუბი', users: 25, icon: 'club' },
  { id: 'cafe', label: 'კაფეტერია', users: 20, icon: 'coffee' },
  { id: 'hack', label: 'ჰაკათონი', users: 20, icon: 'hack' },
  { id: 'lib', label: 'ბიბლიოთეკა', users: 15, icon: 'book' },
  { id: 'hall', label: 'აუდიტორია', users: 15, icon: 'hall' },
  { id: 'dorm', label: 'საერთო საცხ.', users: 20, icon: 'dorm' },
];

const TARGET_USERS = 100;

interface LevelProps {
  onScoreChange: (score: number) => void;
  onWin: (finalScore: number) => void;
  timeLeft: number;
  won: boolean;
}

export function Level5Gtm({ onScoreChange, onWin, timeLeft, won }: LevelProps) {
  const [recruitedIds, setRecruitedIds] = useState<string[]>([]);
  const [userCount, setUserCount] = useState(0);
  const [running, setRunning] = useState(false);
  const [charX, setCharX] = useState(12);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!won && timeLeft <= 0) {
      const score = Math.max(80, Math.min(200, userCount * 2));
      onScoreChange(score);
      onWin(score);
    }
  }, [timeLeft, won, userCount, onScoreChange, onWin]);

  const handleRecruit = (spot: CampusSpot, idx: number) => {
    if (won || recruitedIds.includes(spot.id)) return;
    sound.coin();
    const nextIds = [...recruitedIds, spot.id];
    const nextUsers = Math.min(TARGET_USERS, userCount + spot.users);
    setRecruitedIds(nextIds);
    setUserCount(nextUsers);
    onScoreChange(Math.min(200, nextUsers * 2));

    setCharX(14 + (idx % 3) * 36);
    setRunning(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setRunning(false), 450);

    if (nextUsers >= TARGET_USERS) {
      window.setTimeout(() => onWin(200), 380);
    }
  };

  const renderIcon = (icon: CampusSpot['icon']) => {
    const cls = 'w-6 h-6';
    switch (icon) {
      case 'book':
        return <BookOpen className={cls} />;
      case 'coffee':
        return <Coffee className={cls} />;
      case 'club':
        return <Users className={cls} />;
      case 'hack':
        return <Code2 className={cls} />;
      case 'hall':
        return <GraduationCap className={cls} />;
      case 'dorm':
        return <Home className={cls} />;
    }
  };

  const pct = Math.min(100, (userCount / TARGET_USERS) * 100);

  return (
    <div className="relative flex-1 w-full bg-[#0F172A]/60 p-4 sm:p-6 flex flex-col justify-between gap-5">
      {/* Progress bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm font-bold">
          <span className="text-white/90">მოზიდული სტუდენტები</span>
          <span className="font-mono text-[#34D399] tabular-nums">
            {userCount} / {TARGET_USERS}
          </span>
        </div>
        <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#34D399] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Campus Spots Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {SPOTS.map((spot, idx) => {
          const done = recruitedIds.includes(spot.id);
          return (
            <button
              key={spot.id}
              type="button"
              disabled={done}
              onClick={() => handleRecruit(spot, idx)}
              className={`rounded-2xl p-4 sm:p-5 border text-left transition-all flex flex-col gap-3 min-h-[108px] justify-between ${
                done
                  ? 'bg-[#34D399]/18 border-[#34D399] text-white'
                  : 'bg-[#1E293B] border-white/15 hover:border-[#34D399] hover:-translate-y-0.5 text-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={done ? 'text-[#34D399]' : 'text-[#34D399]'}>
                  {done ? <Check className="w-6 h-6" strokeWidth={3} /> : renderIcon(spot.icon)}
                </span>
                <span className="font-mono text-sm font-bold text-[#34D399] tabular-nums">
                  +{spot.users}
                </span>
              </div>
              <span className="font-bold text-sm sm:text-base">{spot.label}</span>
            </button>
          );
        })}
      </div>

      {/* Campus walkway with character */}
      <div className="relative h-24 rounded-xl bg-[#0F172A]/70 border border-white/10 overflow-hidden">
        <div
          className="absolute bottom-1 -translate-x-1/2 transition-all duration-400 ease-out"
          style={{ left: `${charX}%` }}
        >
          <CharacterSprite
            pose={won ? 'celebrate' : running ? 'run' : 'idle'}
            className="h-20 w-auto"
            alt="კამპუსის ელჩი"
          />
        </div>
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-white/55">
          დააჭირე კამპუსის წერტილებს
        </span>
      </div>
    </div>
  );
}
