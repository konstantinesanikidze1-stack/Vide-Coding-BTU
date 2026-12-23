import { useState } from 'react';
import { ArrowRight, Check, Play, RotateCcw, UserCheck, LogIn } from 'lucide-react';
import { LEVELS, TOTAL_POSSIBLE_SCORE } from '../data/levels';
import { GameProgress, LevelId, ViewMode } from '../types';
import { CharacterSprite } from './CharacterSprite';

interface LandingPageProps {
  progress: GameProgress;
  totalScore: number;
  onStartGame: () => void;
  onNavigateLevel: (id: ViewMode) => void;
  onOpenAuth: () => void;
  onSelectGuest: () => void;
  onResetScores: () => void;
}

export function LandingPage({
  progress,
  totalScore,
  onStartGame,
  onNavigateLevel,
  onOpenAuth,
  onSelectGuest,
  onResetScores,
}: LandingPageProps) {
  const [heroHovered, setHeroHovered] = useState(false);

  const modeLabel =
    progress.userMode === 'signed-in'
      ? `შესულია: ${progress.userName}`
      : progress.userMode === 'guest'
        ? 'სტუმრის რეჟიმი ჩართულია'
        : null;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-16 sm:pt-12 sm:pb-20">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-12 sm:pb-16 border-b border-white/10">
        <div className="lg:col-span-7 space-y-6">
          <div className="text-xs sm:text-sm text-[#34D399] font-semibold tracking-wide">
            სტუდენტური სტარტაპის ინტერაქტიული პრეზენტაცია
            <span className="text-white/40 mx-2">·</span>
            <span className="text-white/70 font-normal">7 დონე</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-white font-[Outfit,var(--font-sans)]">
              Split<span className="text-[#34D399]">Geo</span>
            </h1>
            <p className="text-2xl sm:text-3xl font-bold text-white/95 leading-snug text-balance max-w-xl">
              გაყავი ხარჯები უხერხულობის გარეშე
            </p>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-xl">
              ქვითრის სკანერი და ავტომატური ბმული გადმოსარიცხად — გაიარე 7 მოკლე დონე და ნახე, როგორ ვხარჯავთ 15,000 ₾ გრანტს.
            </p>
          </div>

          {/* Primary Action + Auth / Guest Toggle */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartGame}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#34D399] hover:bg-[#10B981] active:scale-[0.98] text-[#0F172A] font-extrabold text-base transition-all shadow-lg shadow-[#34D399]/20 whitespace-nowrap"
              >
                <Play className="w-5 h-5 fill-current" />
                თამაშის დაწყება
              </button>

              <div className="inline-flex items-center p-1 rounded-xl bg-white/5 border border-white/10">
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                    progress.userMode === 'signed-in'
                      ? 'bg-white text-[#0F172A]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  შესვლა
                </button>
                <button
                  type="button"
                  onClick={onSelectGuest}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                    progress.userMode === 'guest'
                      ? 'bg-white text-[#0F172A]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <UserCheck className="w-4 h-4" />
                  სტუმრის რეჟიმი
                </button>
              </div>
            </div>

            {modeLabel && (
              <p className="text-sm text-[#34D399] font-medium">
                {modeLabel}
                {totalScore > 0 && (
                  <>
                    <span className="text-white/30 mx-2">·</span>
                    <span className="text-white/75 tabular-nums">
                      შენახული ქულა: {totalScore} / {TOTAL_POSSIBLE_SCORE}
                    </span>
                  </>
                )}
              </p>
            )}
          </div>
        </div>

        {/* Character Showcase */}
        <div
          className="lg:col-span-5 flex items-center justify-center"
          onMouseEnter={() => setHeroHovered(true)}
          onMouseLeave={() => setHeroHovered(false)}
        >
          <div className="relative w-full max-w-sm aspect-square rounded-3xl bg-[#1E293B] border border-white/10 flex flex-col items-center justify-end overflow-hidden pt-6 pb-4 px-6">
            {/* Subtle geometric backdrop rings */}
            <div
              className="w-56 h-56 rounded-full border border-[#34D399]/20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="w-72 h-72 rounded-full bg-[#34D399]/8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-end justify-center h-[82%]">
              <CharacterSprite
                pose={heroHovered ? 'celebrate' : 'idle'}
                className="h-64 sm:h-72 w-auto"
                alt="SplitGeo სტუდენტი გმირი"
              />
            </div>

            <div className="relative z-10 w-full flex items-center justify-between text-xs text-white/60 border-t border-white/10 pt-3 mt-1">
              <span>სტუდენტური ბიუჯეტი</span>
              <span className="font-mono tabular-nums text-[#34D399] font-bold">15,000 ₾ გრანტი</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem · Product · Grant */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 py-12 sm:py-14 border-b border-white/10">
        <article className="bg-[#1E293B]/80 border border-white/10 rounded-2xl p-6 space-y-3">
          <div className="text-xs font-semibold text-white/50">01. პრობლემა</div>
          <h2 className="text-xl font-bold text-white leading-snug">
            მეგობრებთან ფულის გაყოფა და შეხსენება მოუხერხებელია.
          </h2>
          <p className="text-sm text-white/65 leading-relaxed">
            უხერხული მესიჯები, დაკარგული ქვითრები და ხელით დათვლილი წილები.
          </p>
        </article>

        <article className="bg-[#1E293B]/80 border border-white/10 rounded-2xl p-6 space-y-3">
          <div className="text-xs font-semibold text-[#34D399]">02. პროდუქტი</div>
          <h2 className="text-xl font-bold text-white leading-snug">
            ქვითრის სკანერი და ავტომატური ბმული გადმოსარიცხად.
          </h2>
          <p className="text-sm text-white/65 leading-relaxed">
            2 კლიკით გაყავი ხარჯი და მიიღე მზა ბმული ქართულ ბანკებზე მორგებული გადარიცხვისთვის.
          </p>
        </article>

        <article className="bg-[#1E293B]/80 border border-[#34D399]/35 rounded-2xl p-6 space-y-3">
          <div className="text-xs font-semibold text-[#34D399]">03. მოთხოვნილი გრანტი</div>
          <div className="text-4xl font-extrabold text-[#34D399] font-mono tabular-nums tracking-tight">
            15,000 ₾
          </div>
          <p className="text-sm text-white/80 font-medium leading-relaxed">
            3 თვეში 500 აქტიური სტუდენტი — პროდუქტი (8,000 ₾), მარკეტინგი (5,000 ₾), სერვერები (2,000 ₾).
          </p>
        </article>
      </section>

      {/* 7-Level Direct Jump Roadmap */}
      <section className="pt-12 sm:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">7-დონიანი თამაში</h2>
            <p className="text-sm text-white/60 mt-1">
              დააჭირე ნებისმიერ დონეს პირდაპირ გადასასვლელად
            </p>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <span className="text-white/75 tabular-nums font-medium">
              გავლილია: {progress.completedLevels.length} / 7
            </span>
            {totalScore > 0 && (
              <button
                type="button"
                onClick={onResetScores}
                className="inline-flex items-center gap-1.5 text-white/55 hover:text-white transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                ქულების განულება
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LEVELS.map((lvl) => {
            const completed = progress.completedLevels.includes(lvl.id as LevelId);
            const best = progress.bestScores[lvl.id as LevelId];
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onNavigateLevel(lvl.id)}
                className={`group text-left rounded-2xl p-5 border transition-all duration-150 flex flex-col justify-between gap-4 min-h-[132px] ${
                  completed
                    ? 'bg-[#34D399]/10 border-[#34D399]/40 hover:bg-[#34D399]/15'
                    : 'bg-[#1E293B]/65 border-white/10 hover:border-[#34D399]/50 hover:bg-[#1E293B]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono text-white/50 tabular-nums">
                      დონე {lvl.id} · {lvl.durationSec} წმ
                    </div>
                    <h3 className="text-lg font-bold text-white mt-0.5">{lvl.title}</h3>
                  </div>
                  {completed ? (
                    <span className="w-6 h-6 rounded-full bg-[#34D399] text-[#0F172A] flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4" strokeWidth={3} />
                    </span>
                  ) : (
                    <ArrowRight className="w-4 h-4 text-white/35 group-hover:text-[#34D399] group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                  )}
                </div>

                <div className="flex items-center justify-between text-xs pt-2 border-t border-white/10">
                  <span className="text-white/60">
                    {best !== undefined ? 'საუკეთესო' : 'მაქს. ქულა'}
                  </span>
                  <span className={`font-mono font-bold tabular-nums ${best !== undefined ? 'text-[#34D399]' : 'text-white/75'}`}>
                    {best !== undefined ? `${best} / ${lvl.maxScore}` : lvl.maxScore}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
