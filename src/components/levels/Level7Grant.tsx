import { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { GRANT_FORMULA } from '../../data/levels';
import { CharacterSprite } from '../CharacterSprite';
import { sound } from '../../utils/sound';

interface LevelProps {
  onScoreChange: (score: number) => void;
  onWin: (finalScore: number) => void;
  timeLeft: number;
  won: boolean;
}

const TOTAL_GRANT = 15000;
const TARGET = { product: 8000, marketing: 5000, servers: 2000 };

export function Level7Grant({ onScoreChange, onWin, timeLeft, won }: LevelProps) {
  const [product, setProduct] = useState(TARGET.product);
  const [marketing, setMarketing] = useState(TARGET.marketing);
  const [servers, setServers] = useState(TARGET.servers);

  const total = product + marketing + servers;
  const remaining = TOTAL_GRANT - total;
  const isBalanced = remaining === 0;
  const isExactTarget =
    product === TARGET.product &&
    marketing === TARGET.marketing &&
    servers === TARGET.servers;

  useEffect(() => {
    const score = isBalanced ? (isExactTarget ? 250 : 210) : Math.max(80, 180 - Math.round(Math.abs(remaining) / 100));
    onScoreChange(score);
  }, [isBalanced, isExactTarget, remaining, onScoreChange]);

  useEffect(() => {
    if (!won && timeLeft <= 0) {
      onScoreChange(isExactTarget ? 250 : 200);
      onWin(isExactTarget ? 250 : 200);
    }
  }, [timeLeft, won, isExactTarget, onScoreChange, onWin]);

  // Adjust slider while keeping UX effortless
  const updateField = (field: 'product' | 'marketing' | 'servers', nextVal: number) => {
    sound.step();
    if (field === 'product') {
      const clamped = Math.max(1000, Math.min(12000, nextVal));
      setProduct(clamped);
    } else if (field === 'marketing') {
      const clamped = Math.max(1000, Math.min(10000, nextVal));
      setMarketing(clamped);
    } else {
      const clamped = Math.max(500, Math.min(6000, nextVal));
      setServers(clamped);
    }
  };

  const resetToRecommended = () => {
    sound.click();
    setProduct(TARGET.product);
    setMarketing(TARGET.marketing);
    setServers(TARGET.servers);
  };

  const handleApprove = () => {
    if (!isBalanced || won) return;
    sound.win();
    const score = isExactTarget ? 250 : 210;
    onScoreChange(score);
    onWin(score);
  };

  // SVG Donut math
  const radius = 56;
  const circ = 2 * Math.PI * radius;
  const denom = Math.max(1, total);
  const pLen = (product / denom) * circ;
  const mLen = (marketing / denom) * circ;
  const sLen = (servers / denom) * circ;

  return (
    <div className="flex-1 w-full bg-[#0F172A]/60 p-4 sm:p-6 flex flex-col justify-between gap-5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Sliders */}
        <div className="md:col-span-7 space-y-4">
          <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-5 space-y-4">
            {/* Product */}
            <div>
              <div className="flex items-center justify-between text-sm font-bold mb-1.5">
                <span className="inline-flex items-center gap-2 text-white">
                  <span className="w-3 h-3 rounded-sm bg-[#34D399]" />
                  პროდუქტი
                </span>
                <span className="font-mono tabular-nums text-[#34D399]">
                  {product.toLocaleString('en-US')} ₾
                </span>
              </div>
              <input
                type="range"
                min={2000}
                max={12000}
                step={500}
                value={product}
                onChange={(e) => updateField('product', Number(e.target.value))}
                className="mint-slider w-full"
              />
            </div>

            {/* Marketing */}
            <div>
              <div className="flex items-center justify-between text-sm font-bold mb-1.5">
                <span className="inline-flex items-center gap-2 text-white">
                  <span className="w-3 h-3 rounded-sm bg-white" />
                  მარკეტინგი
                </span>
                <span className="font-mono tabular-nums text-white">
                  {marketing.toLocaleString('en-US')} ₾
                </span>
              </div>
              <input
                type="range"
                min={1000}
                max={10000}
                step={500}
                value={marketing}
                onChange={(e) => updateField('marketing', Number(e.target.value))}
                className="mint-slider w-full"
              />
            </div>

            {/* Servers */}
            <div>
              <div className="flex items-center justify-between text-sm font-bold mb-1.5">
                <span className="inline-flex items-center gap-2 text-white">
                  <span className="w-3 h-3 rounded-sm bg-slate-400" />
                  სერვერები
                </span>
                <span className="font-mono tabular-nums text-slate-300">
                  {servers.toLocaleString('en-US')} ₾
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={6000}
                step={500}
                value={servers}
                onChange={(e) => updateField('servers', Number(e.target.value))}
                className="mint-slider w-full"
              />
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className={isBalanced ? 'text-[#34D399] font-bold' : 'text-rose-300 font-bold'}>
                სულ: {total.toLocaleString('en-US')} ₾ / 15,000 ₾
                {!isBalanced && (
                  <span className="ml-2 font-mono tabular-nums">
                    ({remaining > 0 ? `დარჩა ${remaining.toLocaleString('en-US')} ₾` : `ზედმეტი ${Math.abs(remaining).toLocaleString('en-US')} ₾`})
                  </span>
                )}
              </span>

              {!isExactTarget && (
                <button
                  type="button"
                  onClick={resetToRecommended}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white/75 hover:text-[#34D399] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  8k / 5k / 2k
                </button>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleApprove}
            disabled={!isBalanced || won}
            className={`w-full py-3.5 px-6 rounded-xl font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all ${
              isBalanced
                ? 'bg-[#34D399] hover:bg-[#10B981] text-[#0F172A] shadow-lg shadow-[#34D399]/25'
                : 'bg-white/10 text-white/40 cursor-not-allowed'
            }`}
          >
            <CheckCircle2 className="w-5 h-5" />
            {isBalanced ? 'გრანტის დამტკიცება (15,000 ₾)' : 'ჯამი ზუსტად 15,000 ₾ უნდა იყოს'}
          </button>
        </div>

        {/* SVG Donut + Celebrating Mascot */}
        <div className="md:col-span-5 flex flex-col items-center gap-4">
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="16"
              />
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="#34D399"
                strokeWidth="16"
                strokeDasharray={`${pLen} ${circ}`}
                strokeDashoffset={0}
                className="transition-all duration-200"
              />
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="16"
                strokeDasharray={`${mLen} ${circ}`}
                strokeDashoffset={-pLen}
                className="transition-all duration-200"
              />
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="#94A3B8"
                strokeWidth="16"
                strokeDasharray={`${sLen} ${circ}`}
                strokeDashoffset={-(pLen + mLen)}
                className="transition-all duration-200"
              />
            </svg>
            <div className="absolute text-center">
              <div className="font-mono text-lg font-extrabold text-white tabular-nums">
                15,000 ₾
              </div>
              <div className="text-[11px] text-[#34D399] font-semibold">
                500 სტუდენტი
              </div>
            </div>
          </div>

          <CharacterSprite
            pose={won || isExactTarget ? 'celebrate' : 'idle'}
            className="h-28 w-auto"
            alt="გრანტის პრეზენტაცია"
          />
        </div>
      </div>

      {/* Exact Formula Strip */}
      <div className="rounded-xl bg-[#34D399]/12 border border-[#34D399]/40 px-4 sm:px-5 py-3.5 text-center">
        <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
          {GRANT_FORMULA}
        </p>
      </div>
    </div>
  );
}
