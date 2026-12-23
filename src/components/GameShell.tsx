import { ReactNode } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Clock, Trophy, Home } from 'lucide-react';
import { LevelMeta } from '../types';
import { CharacterSprite } from './CharacterSprite';

interface GameShellProps {
  level: LevelMeta;
  timeLeft: number;
  score: number;
  won: boolean;
  isLastLevel: boolean;
  onReplay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onBackHome: () => void;
  children: ReactNode;
}

const CONFETTI_COLORS = ['#34D399', '#FFFFFF', '#10B981', '#6EE7B7', '#94A3B8'];

export function GameShell({
  level,
  timeLeft,
  score,
  won,
  isLastLevel,
  onReplay,
  onPrev,
  onNext,
  onBackHome,
  children,
}: GameShellProps) {
  const timePercent = Math.max(0, Math.min(100, (timeLeft / level.durationSec) * 100));

  return (
    <main className="max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col gap-4">
      {/* Top Level HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-sm font-bold text-[#34D399] tabular-nums shrink-0">
            {level.id} / 7
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white truncate">
            {level.title}
          </h1>
        </div>

        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <div className="flex items-center gap-1.5 text-sm font-bold font-mono tabular-nums text-white/90">
            <Clock className={`w-4 h-4 ${timeLeft <= 5 && !won ? 'text-rose-400' : 'text-[#34D399]'}`} />
            <span>{Math.ceil(timeLeft)}წმ</span>
          </div>

          <div className="flex items-center gap-1.5 text-sm font-bold font-mono tabular-nums text-white">
            <Trophy className="w-4 h-4 text-[#34D399]" />
            <span>{score}</span>
          </div>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            თავიდან
          </button>
        </div>
      </div>

      {/* Slim Timer Bar */}
      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
        <div
          className={`h-full rounded-full transition-all duration-150 ${
            won ? 'bg-[#34D399]' : timeLeft <= 5 ? 'bg-rose-400' : 'bg-[#34D399]'
          }`}
          style={{ width: `${won ? 100 : timePercent}%` }}
        />
      </div>

      {/* Single Short Georgian Thesis */}
      <div className="bg-[#1E293B] border border-white/10 rounded-xl px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="text-sm sm:text-base font-semibold text-white leading-snug">
          {level.thesis}
        </p>
        <span className="text-xs text-[#34D399] font-medium shrink-0">
          {level.shortObjective}
        </span>
      </div>

      {/* Interactive Arena */}
      <div className="relative bg-[#1E293B]/90 border border-white/10 rounded-2xl overflow-hidden min-h-[430px] sm:min-h-[460px] flex flex-col">
        {children}

        {/* Celebration Overlay on Win */}
        {won && (
          <div className="absolute inset-0 z-30 bg-[#0F172A]/88 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center overflow-hidden animate-pop-in">
            {/* Simple confetti dots */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="animate-confetti absolute top-0 w-2.5 h-2.5 rounded-sm"
                  style={{
                    left: `${6 + ((i * 5.2) % 88)}%`,
                    backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                    animationDelay: `${(i % 6) * 0.12}s`,
                  }}
                />
              ))}
            </div>

            <CharacterSprite
              pose="celebrate"
              className="h-44 sm:h-52 w-auto"
              alt="გამარჯვება!"
            />

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
              {isLastLevel ? 'პრეზენტაცია დასრულდა!' : 'დონე გავლილია!'}
            </h2>
            <p className="text-sm sm:text-base text-white/80 max-w-xl mt-2 leading-relaxed">
              {level.thesis}
            </p>
            <div className="mt-4 font-mono text-xl font-bold text-[#34D399] tabular-nums">
              +{score} ქულა
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
              <button
                type="button"
                onClick={onReplay}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                თავიდან
              </button>

              {isLastLevel ? (
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#34D399] hover:bg-[#10B981] text-[#0F172A] font-extrabold text-sm transition-colors"
                >
                  <Home className="w-4 h-4" />
                  მთავარ გვერდზე
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#34D399] hover:bg-[#10B981] text-[#0F172A] font-extrabold text-sm transition-colors"
                >
                  შემდეგი დონე
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Clean Bottom Navigation Strip */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium text-white/80 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {level.id === 1 ? 'მთავარი' : `დონე ${level.id - 1}`}
        </button>

        <button
          type="button"
          onClick={isLastLevel ? onBackHome : onNext}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium text-[#34D399] hover:text-white transition-colors"
        >
          {isLastLevel ? 'მთავარი გვერდი' : `შემდეგი (${level.id + 1})`}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </main>
  );
}
