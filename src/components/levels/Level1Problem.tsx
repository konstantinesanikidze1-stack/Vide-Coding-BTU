import { useEffect, useRef, useState } from 'react';
import { ReceiptText, MessageSquareWarning, ChevronLeft, ChevronRight } from 'lucide-react';
import { CharacterSprite } from '../CharacterSprite';
import { sound } from '../../utils/sound';

interface FallingItem {
  id: number;
  x: number; // percentage 8..92
  y: number; // percentage 0..100
  speed: number;
  kind: 'bill' | 'awkward';
  label: string;
}

interface LevelProps {
  onScoreChange: (score: number) => void;
  onWin: (finalScore: number) => void;
  timeLeft: number;
  won: boolean;
}

const TARGET_CATCHES = 5;
const AWKWARD_LABELS = ['გახსოვს?', 'როდის?', 'უხერხული...'];
const BILL_LABELS = ['ქვითარი', '25 ₾', 'კაფე'];

export function Level1Problem({ onScoreChange, onWin, timeLeft, won }: LevelProps) {
  const arenaRef = useRef<HTMLDivElement>(null);
  const [playerX, setPlayerX] = useState(50);
  const [facingLeft, setFacingLeft] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [items, setItems] = useState<FallingItem[]>([]);
  const [caught, setCaught] = useState(0);
  const [hitFlash, setHitFlash] = useState(false);
  const [goodFlash, setGoodFlash] = useState(false);

  const playerXRef = useRef(50);
  const itemsRef = useRef<FallingItem[]>([]);
  const scoreRef = useRef(0);
  const caughtRef = useRef(0);
  const nextIdRef = useRef(1);
  const spawnAccumRef = useRef(0);
  const keysRef = useRef({ left: false, right: false });
  const moveTimeoutRef = useRef<number | null>(null);
  const flashTimerRef = useRef<number | null>(null);
  const wonRef = useRef(won);
  wonRef.current = won;

  const triggerMoveAnim = (dir: -1 | 1) => {
    setFacingLeft(dir < 0);
    setIsMoving(true);
    if (moveTimeoutRef.current) window.clearTimeout(moveTimeoutRef.current);
    moveTimeoutRef.current = window.setTimeout(() => {
      moveTimeoutRef.current = null;
      setIsMoving(false);
    }, 180);
  };

  const setPlayerClamped = (nextX: number) => {
    const clamped = Math.max(10, Math.min(90, nextX));
    const delta = clamped - playerXRef.current;
    if (Math.abs(delta) > 0.3) {
      triggerMoveAnim(delta < 0 ? -1 : 1);
    }
    playerXRef.current = clamped;
    setPlayerX(clamped);
  };

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') keysRef.current.left = true;
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') keysRef.current.right = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') keysRef.current.left = false;
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') keysRef.current.right = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      if (moveTimeoutRef.current) window.clearTimeout(moveTimeoutRef.current);
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  // Game loop
  useEffect(() => {
    if (won) return;
    let last = performance.now();
    let rafId = 0;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // Keyboard movement
      let moveDir = 0;
      if (keysRef.current.left) moveDir -= 1;
      if (keysRef.current.right) moveDir += 1;
      if (moveDir !== 0) {
        const nextX = Math.max(10, Math.min(90, playerXRef.current + moveDir * 72 * dt));
        playerXRef.current = nextX;
        setPlayerX(nextX);
        setFacingLeft(moveDir < 0);
        setIsMoving(true);
      } else if (moveTimeoutRef.current === null) {
        setIsMoving(false);
      }

      // Spawn falling items
      const nextItems = [...itemsRef.current];
      spawnAccumRef.current += dt;
      if (spawnAccumRef.current > 0.78) {
        spawnAccumRef.current = 0;
        const isAwkward = Math.random() < 0.42;
        nextItems.push({
          id: nextIdRef.current++,
          x: 12 + Math.random() * 76,
          y: -8,
          speed: isAwkward ? 32 + Math.random() * 14 : 26 + Math.random() * 12,
          kind: isAwkward ? 'awkward' : 'bill',
          label: isAwkward
            ? AWKWARD_LABELS[Math.floor(Math.random() * AWKWARD_LABELS.length)]
            : BILL_LABELS[Math.floor(Math.random() * BILL_LABELS.length)],
        });
      }

      // Move items and handle collisions outside setState updater
      const surviving: FallingItem[] = [];
      let caughtDelta = 0;
      let badHit = false;
      let goodHit = false;

      for (const item of nextItems) {
        const ny = item.y + item.speed * dt;
        const hitPlayer = ny >= 64 && ny <= 90 && Math.abs(item.x - playerXRef.current) < 11;
        if (hitPlayer && !wonRef.current) {
          if (item.kind === 'bill') {
            caughtDelta += 1;
            goodHit = true;
          } else {
            badHit = true;
          }
          continue;
        }
        if (ny < 105) {
          surviving.push({ ...item, y: ny });
        }
      }

      itemsRef.current = surviving.slice(-12);
      setItems(itemsRef.current);

      if (goodHit) {
        sound.coin();
        caughtRef.current += caughtDelta;
        scoreRef.current = Math.min(150, scoreRef.current + caughtDelta * 30);
        setCaught(caughtRef.current);
        onScoreChange(scoreRef.current);
        setGoodFlash(true);
        if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
        flashTimerRef.current = window.setTimeout(() => {
          setGoodFlash(false);
          setHitFlash(false);
        }, 180);
        if (caughtRef.current >= TARGET_CATCHES && !wonRef.current) {
          wonRef.current = true;
          onWin(scoreRef.current);
          return;
        }
      } else if (badHit) {
        sound.bad();
        scoreRef.current = Math.max(0, scoreRef.current - 15);
        onScoreChange(scoreRef.current);
        setHitFlash(true);
        if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
        flashTimerRef.current = window.setTimeout(() => {
          setHitFlash(false);
          setGoodFlash(false);
        }, 200);
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [won, onScoreChange, onWin]);

  // Finish automatically when timer expires
  useEffect(() => {
    if (!won && timeLeft <= 0) {
      const finalScore = Math.max(50, scoreRef.current);
      onScoreChange(finalScore);
      onWin(finalScore);
    }
  }, [timeLeft, won, onScoreChange, onWin]);

  const handlePointerMove = (clientX: number) => {
    if (!arenaRef.current || won) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPlayerClamped(pct);
  };

  return (
    <div
      ref={arenaRef}
      onPointerMove={(e) => {
        if (e.buttons === 1 || e.pointerType === 'touch') {
          handlePointerMove(e.clientX);
        } else {
          handlePointerMove(e.clientX);
        }
      }}
      onPointerDown={(e) => handlePointerMove(e.clientX)}
      className={`relative flex-1 w-full select-none touch-none overflow-hidden transition-colors duration-150 ${
        hitFlash ? 'bg-rose-950/50' : goodFlash ? 'bg-emerald-950/40' : 'bg-[#0F172A]/60'
      }`}
    >
      {/* Top Counter */}
      <div className="absolute top-3 left-4 right-4 z-10 flex items-center justify-between text-xs sm:text-sm">
        <span className="font-semibold text-white/85">
          დაჭერილი ქვითრები:{' '}
          <span className="text-[#34D399] font-mono tabular-nums">
            {caught} / {TARGET_CATCHES}
          </span>
        </span>
        <div className="flex items-center gap-3 text-white/60">
          <span className="inline-flex items-center gap-1">
            <ReceiptText className="w-3.5 h-3.5 text-[#34D399]" /> +30
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageSquareWarning className="w-3.5 h-3.5 text-rose-400" /> -15
          </span>
        </div>
      </div>

      {/* Falling items */}
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ left: `${item.x}%`, top: `${item.y}%` }}
        >
          {item.kind === 'bill' ? (
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white text-[#0F172A] shadow-lg border-2 border-[#34D399] font-bold text-xs">
              <ReceiptText className="w-4 h-4 text-[#10B981] shrink-0" />
              <span>{item.label}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500 text-white shadow-lg font-bold text-xs">
              <MessageSquareWarning className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </div>
          )}
        </div>
      ))}

      {/* Ground track */}
      <div className="absolute bottom-0 inset-x-0 h-14 bg-[#0F172A]/80 border-t border-white/10" />

      {/* Player character */}
      <div
        className="absolute bottom-4 -translate-x-1/2 transition-none pointer-events-none z-10"
        style={{ left: `${playerX}%` }}
      >
        <CharacterSprite
          pose={won ? 'celebrate' : isMoving ? 'run' : 'idle'}
          flipX={facingLeft}
          className="h-28 sm:h-32 w-auto"
          alt="SplitGeo მოთამაშე"
        />
      </div>

      {/* On-screen mobile steer controls */}
      <div className="sm:hidden absolute bottom-3 left-3 right-3 flex items-center justify-between z-20 pointer-events-none">
        <button
          type="button"
          onClick={() => setPlayerClamped(playerXRef.current - 12)}
          aria-label="მარცხნივ"
          className="pointer-events-auto w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center active:bg-[#34D399] active:text-[#0F172A]"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          type="button"
          onClick={() => setPlayerClamped(playerXRef.current + 12)}
          aria-label="მარჯვნივ"
          className="pointer-events-auto w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center active:bg-[#34D399] active:text-[#0F172A]"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
