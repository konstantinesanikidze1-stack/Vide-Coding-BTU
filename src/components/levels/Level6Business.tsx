import { useEffect, useState } from 'react';
import { Coins, TrendingUp, CheckCircle2 } from 'lucide-react';
import { CharacterSprite } from '../CharacterSprite';
import { sound } from '../../utils/sound';

interface LevelProps {
  onScoreChange: (score: number) => void;
  onWin: (finalScore: number) => void;
  timeLeft: number;
  won: boolean;
}

const FIXED_COST = 600;
const BONUS_COINS = [
  { id: 'c1', label: 'სტუდკლუბი', value: 120 },
  { id: 'c2', label: 'საერთო საცხ.', value: 180 },
  { id: 'c3', label: 'ტურნირი', value: 150 },
];

export function Level6Business({ onScoreChange, onWin, timeLeft, won }: LevelProps) {
  const [premiumGroups, setPremiumGroups] = useState(30);
  const [pricePerGroup, setPricePerGroup] = useState(12);
  const [claimed, setClaimed] = useState<string[]>([]);

  const bonusRevenue = BONUS_COINS.filter((c) => claimed.includes(c.id)).reduce(
    (sum, c) => sum + c.value,
    0,
  );
  const revenue = premiumGroups * pricePerGroup + bonusRevenue;
  const profit = revenue - FIXED_COST;
  const profitable = profit > 0;
  const maxBar = Math.max(FIXED_COST, revenue, 1200);

  useEffect(() => {
    const score = profitable ? Math.min(180, 100 + Math.round(profit / 15)) : Math.max(0, Math.round((revenue / FIXED_COST) * 80));
    onScoreChange(score);
  }, [revenue, profit, profitable, onScoreChange]);

  useEffect(() => {
    if (!won && timeLeft <= 0) {
      const score = profitable ? Math.min(180, 100 + Math.round(profit / 15)) : 100;
      onScoreChange(score);
      onWin(score);
    }
  }, [timeLeft, won, profitable, profit, onScoreChange, onWin]);

  const handleClaim = (id: string) => {
    if (claimed.includes(id) || won) return;
    sound.coin();
    setClaimed((prev) => [...prev, id]);
  };

  const handleConfirm = () => {
    if (!profitable || won) return;
    sound.win();
    const score = Math.min(180, 110 + Math.round(profit / 12));
    onScoreChange(score);
    onWin(score);
  };

  return (
    <div className="flex-1 w-full bg-[#0F172A]/60 p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
      {/* Controls */}
      <div className="md:col-span-7 space-y-5">
        <div className="space-y-4 bg-[#1E293B] border border-white/10 rounded-2xl p-5">
          <div>
            <div className="flex items-center justify-between text-sm font-semibold mb-2">
              <span className="text-white/90">პრემიუმ ჯგუფები</span>
              <span className="font-mono font-bold text-[#34D399] tabular-nums">{premiumGroups}</span>
            </div>
            <input
              type="range"
              min={10}
              max={120}
              step={5}
              value={premiumGroups}
              onChange={(e) => setPremiumGroups(Number(e.target.value))}
              className="mint-slider w-full"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm font-semibold mb-2">
              <span className="text-white/90">თვიური ფასი ჯგუფზე</span>
              <span className="font-mono font-bold text-[#34D399] tabular-nums">{pricePerGroup} ₾</span>
            </div>
            <input
              type="range"
              min={5}
              max={25}
              step={1}
              value={pricePerGroup}
              onChange={(e) => setPricePerGroup(Number(e.target.value))}
              className="mint-slider w-full"
            />
          </div>
        </div>

        {/* Bonus Coin Boosts */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-white/60">დამატებითი პარტნიორი ჯგუფები</div>
          <div className="grid grid-cols-3 gap-2.5">
            {BONUS_COINS.map((coin) => {
              const isClaimed = claimed.includes(coin.id);
              return (
                <button
                  key={coin.id}
                  type="button"
                  disabled={isClaimed}
                  onClick={() => handleClaim(coin.id)}
                  className={`p-3 rounded-xl border text-center transition-all text-xs sm:text-sm font-bold flex flex-col items-center gap-1 ${
                    isClaimed
                      ? 'bg-[#34D399]/18 border-[#34D399] text-[#34D399]'
                      : 'bg-[#0F172A] border-white/15 hover:border-[#34D399] text-white'
                  }`}
                >
                  <Coins className={`w-4 h-4 ${isClaimed ? 'text-[#34D399]' : 'text-[#34D399]'}`} />
                  <span className="truncate w-full">{coin.label}</span>
                  <span className="font-mono tabular-nums text-[11px] opacity-80">+{coin.value} ₾</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handleConfirm}
          disabled={!profitable || won}
          className={`w-full py-3.5 px-5 rounded-xl font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all ${
            profitable
              ? 'bg-[#34D399] hover:bg-[#10B981] text-[#0F172A] shadow-lg shadow-[#34D399]/20'
              : 'bg-white/10 text-white/40 cursor-not-allowed'
          }`}
        >
          <CheckCircle2 className="w-5 h-5" />
          {profitable ? 'მოდელის დადასტურება' : 'შემოსავალი ხარჯზე მეტი უნდა იყოს'}
        </button>
      </div>

      {/* Live Bar Comparison + Character */}
      <div className="md:col-span-5 flex flex-col gap-4">
        <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-white inline-flex items-center gap-1.5">
              <TrendingUp className={`w-4 h-4 ${profitable ? 'text-[#34D399]' : 'text-rose-400'}`} />
              თვიური ბალანსი
            </span>
            <span
              className={`font-mono font-bold text-sm tabular-nums ${
                profitable ? 'text-[#34D399]' : 'text-rose-400'
              }`}
            >
              {profit >= 0 ? `+${profit}` : profit} ₾
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-white/75">შემოსავალი</span>
                <span className="font-mono font-bold text-[#34D399] tabular-nums">{revenue} ₾</span>
              </div>
              <div className="h-6 rounded-lg bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#34D399] rounded-lg transition-all duration-200"
                  style={{ width: `${Math.min(100, (revenue / maxBar) * 100)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-white/75">ხარჯი (სერვერები/მხარდაჭერა)</span>
                <span className="font-mono font-bold text-white/80 tabular-nums">{FIXED_COST} ₾</span>
              </div>
              <div className="h-6 rounded-lg bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-rose-400/80 rounded-lg transition-all duration-200"
                  style={{ width: `${Math.min(100, (FIXED_COST / maxBar) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-center pt-1">
          <CharacterSprite
            pose={won || profitable ? 'celebrate' : 'idle'}
            className="h-28 w-auto"
            alt="ბიზნეს მოდელი"
          />
        </div>
      </div>
    </div>
  );
}
