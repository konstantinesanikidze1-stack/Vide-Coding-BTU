import { useEffect, useState } from 'react';
import { ScanLine, Split, Send, CheckCircle2, ReceiptText } from 'lucide-react';
import { CharacterSprite } from '../CharacterSprite';
import { sound } from '../../utils/sound';

interface LevelProps {
  onScoreChange: (score: number) => void;
  onWin: (finalScore: number) => void;
  timeLeft: number;
  won: boolean;
}

const ITEMS = [
  { name: 'ამერიკანო ×2', price: 18 },
  { name: 'ხაჭაპური', price: 24 },
  { name: 'პასტა კარბონარა', price: 32 },
  { name: 'ლიმონათი ×4', price: 26 },
];
const TOTAL = 100;
const FRIENDS = ['ნინო', 'გიორგი', 'მარიამი', 'ლუკა'];

export function Level3Product({ onScoreChange, onWin, timeLeft, won }: LevelProps) {
  const [stage, setStage] = useState<'raw' | 'scanning' | 'scanned' | 'split'>('raw');
  const [sentFriends, setSentFriends] = useState<string[]>([]);

  useEffect(() => {
    if (!won && timeLeft <= 0) {
      const score = Math.max(80, (stage === 'split' ? 100 : 50) + sentFriends.length * 25);
      onScoreChange(score);
      onWin(score);
    }
  }, [timeLeft, won, stage, sentFriends.length, onScoreChange, onWin]);

  const handleScan = () => {
    if (stage !== 'raw') return;
    sound.scan();
    setStage('scanning');
    onScoreChange(40);
    window.setTimeout(() => {
      setStage('scanned');
      onScoreChange(60);
    }, 850);
  };

  const handleSplit = () => {
    if (stage !== 'scanned') return;
    sound.coin();
    setStage('split');
    onScoreChange(100);
  };

  const handleSendOne = (friend: string) => {
    if (stage !== 'split' || sentFriends.includes(friend) || won) return;
    sound.click();
    const next = [...sentFriends, friend];
    setSentFriends(next);
    const score = 100 + next.length * 25;
    onScoreChange(score);
    if (next.length === FRIENDS.length) {
      window.setTimeout(() => onWin(200), 300);
    }
  };

  const handleSendAll = () => {
    if (stage !== 'split' || won) return;
    sound.coin();
    setSentFriends([...FRIENDS]);
    onScoreChange(200);
    window.setTimeout(() => onWin(200), 350);
  };

  const charPose = won ? 'celebrate' : stage === 'scanning' ? 'run' : 'idle';

  return (
    <div className="flex-1 w-full bg-[#0F172A]/60 p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
      {/* Receipt Card */}
      <div className="md:col-span-5 flex justify-center">
        <div className="relative w-full max-w-xs bg-white text-[#0F172A] rounded-2xl p-5 shadow-xl overflow-hidden">
          {stage === 'scanning' && (
            <div
              className="animate-scan-line absolute inset-x-0 top-0 h-1 bg-[#34D399] shadow-[0_0_18px_4px_rgba(52,211,153,0.75)] z-20"
              aria-hidden="true"
            />
          )}

          <div className="flex items-center justify-between pb-3 border-b border-dashed border-slate-300">
            <div className="flex items-center gap-2 font-extrabold text-sm">
              <ReceiptText className="w-4 h-4 text-[#10B981]" />
              კაფე „სტუდენტი“
            </div>
            <span className="text-xs font-mono text-slate-500">4 სტუმარი</span>
          </div>

          <ul className="py-3 space-y-2 text-sm">
            {ITEMS.map((item) => (
              <li key={item.name} className="flex items-center justify-between">
                <span className="text-slate-700">{item.name}</span>
                <span className="font-mono font-bold tabular-nums">{item.price}.00 ₾</span>
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t-2 border-slate-900 flex items-center justify-between font-extrabold text-lg">
            <span>სულ</span>
            <span className="font-mono tabular-nums">{TOTAL}.00 ₾</span>
          </div>

          {stage === 'split' && (
            <div className="mt-3 pt-3 border-t border-dashed border-[#10B981] flex items-center justify-between text-sm font-bold text-[#059669]">
              <span>თითოეულის წილი</span>
              <span className="font-mono text-lg tabular-nums">25.00 ₾</span>
            </div>
          )}

          <div className="mt-4">
            {stage === 'raw' && (
              <button
                type="button"
                onClick={handleScan}
                className="w-full py-2.5 px-4 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <ScanLine className="w-4 h-4 text-[#34D399]" />
                ქვითრის სკანირება
              </button>
            )}
            {stage === 'scanning' && (
              <div className="w-full py-2.5 px-4 rounded-xl bg-[#34D399]/20 text-[#059669] font-bold text-sm text-center">
                სკანირდება...
              </div>
            )}
            {stage === 'scanned' && (
              <button
                type="button"
                onClick={handleSplit}
                className="w-full py-2.5 px-4 rounded-xl bg-[#34D399] hover:bg-[#10B981] text-[#0F172A] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Split className="w-4 h-4" />
                4 მეგობარზე გაყოფა
              </button>
            )}
            {stage === 'split' && (
              <button
                type="button"
                onClick={handleSendAll}
                className="w-full py-2.5 px-4 rounded-xl bg-[#34D399] hover:bg-[#10B981] text-[#0F172A] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4" />
                ყველას გაგზავნა
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Right Column: Friends payment links + character */}
      <div className="md:col-span-7 flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {FRIENDS.map((friend) => {
            const isSent = sentFriends.includes(friend);
            const shareText = stage === 'split' ? '25.00 ₾' : '—';
            return (
              <button
                key={friend}
                type="button"
                disabled={stage !== 'split' || isSent}
                onClick={() => handleSendOne(friend)}
                className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                  isSent
                    ? 'bg-[#34D399]/15 border-[#34D399] text-white'
                    : stage === 'split'
                      ? 'bg-[#0F172A] border-white/20 hover:border-[#34D399] text-white'
                      : 'bg-[#0F172A]/45 border-white/10 text-white/50 cursor-default'
                }`}
              >
                <div>
                  <div className="font-bold text-base">{friend}</div>
                  <div className="font-mono text-sm tabular-nums text-[#34D399]">{shareText}</div>
                </div>
                {isSent ? (
                  <CheckCircle2 className="w-6 h-6 text-[#34D399] shrink-0" />
                ) : (
                  <span className="text-xs font-semibold text-white/75 inline-flex items-center gap-1 shrink-0">
                    <Send className="w-3.5 h-3.5" />
                    ბმული
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-end justify-between bg-[#0F172A]/50 border border-white/10 rounded-xl px-5 pt-3 pb-2">
          <div className="pb-2 space-y-1">
            <div className="text-xs font-mono text-[#34D399] tabular-nums">
              გაგზავნილია: {sentFriends.length} / 4
            </div>
            <p className="text-sm font-medium text-white/85">
              {stage === 'raw' && 'ჯერ დაასკანერე ქვითარი.'}
              {stage === 'scanning' && 'აპი ამოიცნობს ფასებს...'}
              {stage === 'scanned' && 'ახლა გაყავი თანხა 4 მეგობარზე.'}
              {stage === 'split' && 'გაუგზავნე თითოეულს გადარიცხვის ბმული!'}
            </p>
          </div>
          <CharacterSprite
            pose={charPose}
            className="h-24 sm:h-28 w-auto"
            alt="SplitGeo ასისტენტი"
          />
        </div>
      </div>
    </div>
  );
}
