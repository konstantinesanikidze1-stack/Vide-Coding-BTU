import { useEffect, useRef, useState } from 'react';
import { Zap, Flag } from 'lucide-react';
import { CharacterSprite } from '../CharacterSprite';
import { sound } from '../../utils/sound';

interface LevelProps {
  onScoreChange: (score: number) => void;
  onWin: (finalScore: number) => void;
  timeLeft: number;
  won: boolean;
}

export function Level4Market({ onScoreChange, onWin, timeLeft, won }: LevelProps) {
  const [splitPos, setSplitPos] = useState(0);
  const [excelPos, setExcelPos] = useState(0);
  const [calcPos, setCalcPos] = useState(0);
  const [taps, setTaps] = useState(0);
  const [sprinting, setSprinting] = useState(false);

  const splitRef = useRef(0);
  const wonRef = useRef(won);
  const sprintTimer = useRef<number | null>(null);
  wonRef.current = won;

  const advance = () => {
    if (wonRef.current) return;
    sound.step();
    setSprinting(true);
    if (sprintTimer.current) window.clearTimeout(sprintTimer.current);
    sprintTimer.current = window.setTimeout(() => setSprinting(false), 260);

    const next = Math.min(100, splitRef.current + 9.5);
    splitRef.current = next;
    setSplitPos(next);
    setTaps((t) => t + 1);

    const score = Math.min(180, Math.round(next * 1.8));
    onScoreChange(score);

    if (next >= 100) {
      wonRef.current = true;
      onScoreChange(180);
      onWin(180);
    }
  };

  // Slow competitors loop
  useEffect(() => {
    if (won) return;
    const id = window.setInterval(() => {
      setExcelPos((p) => Math.min(72, p + 1.05));
      setCalcPos((p) => Math.min(58, p + 0.72));
    }, 150);
    return () => window.clearInterval(id);
  }, [won]);

  // Spacebar support
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (sprintTimer.current) window.clearTimeout(sprintTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!won && timeLeft <= 0) {
      const score = Math.max(90, Math.round(splitRef.current * 1.8));
      onScoreChange(score);
      onWin(score);
    }
  }, [timeLeft, won, onScoreChange, onWin]);

  return (
    <div className="flex-1 w-full bg-[#0F172A]/60 p-4 sm:p-6 flex flex-col justify-between gap-5">
      <div className="space-y-4">
        {/* SplitGeo Lane */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-sm font-bold">
            <span className="text-[#34D399]">SplitGeo (ქართული ბანკები)</span>
            <span className="font-mono tabular-nums text-[#34D399]">{Math.round(splitPos)}%</span>
          </div>
          <div className="relative h-24 rounded-2xl bg-[#34D399]/10 border border-[#34D399]/40 overflow-hidden">
            <Flag className="w-5 h-5 text-[#34D399] absolute right-3 top-1/2 -translate-y-1/2 opacity-70" />
            <div
              className="absolute bottom-1 -translate-x-1/2 transition-all duration-100 ease-out"
              style={{ left: `${8 + splitPos * 0.82}%` }}
            >
              <CharacterSprite
                pose={won ? 'celebrate' : sprinting ? 'run' : 'idle'}
                className="h-20 w-auto"
                alt="SplitGeo მორბენალი"
              />
            </div>
          </div>
        </div>

        {/* Excel Lane */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-sm font-medium text-white/70">
            <span>Excel ცხრილი (ხელით)</span>
            <span className="font-mono tabular-nums">{Math.round(excelPos)}%</span>
          </div>
          <div className="relative h-12 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex items-center">
            <div
              className="h-full bg-white/15 transition-all duration-150"
              style={{ width: `${excelPos}%` }}
            />
            <span
              className="absolute text-xs font-mono font-bold text-white/75 -translate-x-1/2 transition-all duration-150 whitespace-nowrap"
              style={{ left: `${Math.max(10, Math.min(92, excelPos))}%` }}
            >
              XLS
            </span>
          </div>
        </div>

        {/* Calculator Lane */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-sm font-medium text-white/70">
            <span>კალკულატორი და ჩათი</span>
            <span className="font-mono tabular-nums">{Math.round(calcPos)}%</span>
          </div>
          <div className="relative h-12 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex items-center">
            <div
              className="h-full bg-white/10 transition-all duration-150"
              style={{ width: `${calcPos}%` }}
            />
            <span
              className="absolute text-xs font-mono font-bold text-white/60 -translate-x-1/2 transition-all duration-150 whitespace-nowrap"
              style={{ left: `${Math.max(10, Math.min(92, calcPos))}%` }}
            >
              2+2
            </span>
          </div>
        </div>
      </div>

      {/* Big Tactile Sprint Button */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <div className="text-sm text-white/70">
          დააჭირე ღილაკს ან <kbd className="px-2 py-0.5 rounded bg-white/10 font-mono text-xs text-white">Space</kbd>
          <span className="mx-2 text-white/30">·</span>
          <span className="font-mono tabular-nums text-white/90">{taps} კლიკი</span>
        </div>

        <button
          type="button"
          onClick={advance}
          disabled={won}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-4 rounded-2xl bg-[#34D399] hover:bg-[#10B981] active:scale-95 text-[#0F172A] font-extrabold text-lg transition-all shadow-lg shadow-[#34D399]/25"
        >
          <Zap className="w-5 h-5 fill-current" />
          სპრინტი!
        </button>
      </div>
    </div>
  );
}
