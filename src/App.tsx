import { useCallback, useEffect, useState } from 'react';
import { LEVELS } from './data/levels';
import { GameProgress, LevelId, ViewMode } from './types';
import { DEFAULT_PROGRESS, getTotalScore, loadProgress, saveProgress } from './utils/storage';
import { sound } from './utils/sound';
import { TopNav } from './components/TopNav';
import { LandingPage } from './components/LandingPage';
import { AuthModal } from './components/AuthModal';
import { GameShell } from './components/GameShell';
import { Level1Problem } from './components/levels/Level1Problem';
import { Level2Idea } from './components/levels/Level2Idea';
import { Level3Product } from './components/levels/Level3Product';
import { Level4Market } from './components/levels/Level4Market';
import { Level5Gtm } from './components/levels/Level5Gtm';
import { Level6Business } from './components/levels/Level6Business';
import { Level7Grant } from './components/levels/Level7Grant';

export default function App() {
  const [progress, setProgress] = useState<GameProgress>(() => {
    const loaded = loadProgress();
    sound.setEnabled(loaded.soundEnabled);
    return loaded;
  });
  const [view, setView] = useState<ViewMode>('landing');
  const [authOpen, setAuthOpen] = useState(false);

  // Active level transient state
  const [runKey, setRunKey] = useState(0);
  const [levelScore, setLevelScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [won, setWon] = useState(false);

  // Persist progress to localStorage on every update
  useEffect(() => {
    saveProgress(progress);
    sound.setEnabled(progress.soundEnabled);
  }, [progress]);

  const currentLevel = view === 'landing' ? null : LEVELS.find((l) => l.id === view) ?? null;
  const totalScore = getTotalScore(progress);

  const startLevel = useCallback((target: ViewMode) => {
    sound.click();
    setView(target);
    if (target !== 'landing') {
      const meta = LEVELS.find((l) => l.id === target);
      setTimeLeft(meta ? meta.durationSec : 15);
      setLevelScore(0);
      setWon(false);
      setRunKey((k) => k + 1);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const replayLevel = useCallback(() => {
    if (!currentLevel) return;
    sound.click();
    setTimeLeft(currentLevel.durationSec);
    setLevelScore(0);
    setWon(false);
    setRunKey((k) => k + 1);
  }, [currentLevel]);

  // Countdown timer when actively playing a level
  useEffect(() => {
    if (!currentLevel || won) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => Math.max(0, Number((prev - 0.1).toFixed(1))));
    }, 100);
    return () => window.clearInterval(id);
  }, [currentLevel, won, runKey]);

  const handleWin = useCallback(
    (finalScore: number) => {
      if (!currentLevel) return;
      sound.win();
      setWon(true);
      setLevelScore(finalScore);
      setProgress((prev) => {
        const id = currentLevel.id;
        const prevBest = prev.bestScores[id] ?? 0;
        const completed = prev.completedLevels.includes(id)
          ? prev.completedLevels
          : [...prev.completedLevels, id];
        return {
          ...prev,
          bestScores: {
            ...prev.bestScores,
            [id]: Math.max(prevBest, finalScore),
          },
          completedLevels: completed,
        };
      });
    },
    [currentLevel],
  );

  const handleToggleSound = () => {
    setProgress((prev) => {
      const next = !prev.soundEnabled;
      sound.setEnabled(next);
      if (next) sound.click();
      return { ...prev, soundEnabled: next };
    });
  };

  const handleSignIn = (name: string) => {
    sound.coin();
    setProgress((prev) => ({
      ...prev,
      userMode: 'signed-in',
      userName: name,
    }));
    setAuthOpen(false);
  };

  const handleGuestMode = () => {
    sound.click();
    setProgress((prev) => ({
      ...prev,
      userMode: 'guest',
      userName: 'სტუმარი',
    }));
    setAuthOpen(false);
  };

  const handleResetScores = () => {
    sound.click();
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      userMode: prev.userMode,
      userName: prev.userName,
      soundEnabled: prev.soundEnabled,
    }));
  };

  const renderLevelContent = (id: LevelId) => {
    const sharedProps = {
      onScoreChange: setLevelScore,
      onWin: handleWin,
      timeLeft,
      won,
    };

    switch (id) {
      case 1:
        return <Level1Problem key={runKey} {...sharedProps} />;
      case 2:
        return <Level2Idea key={runKey} {...sharedProps} />;
      case 3:
        return <Level3Product key={runKey} {...sharedProps} />;
      case 4:
        return <Level4Market key={runKey} {...sharedProps} />;
      case 5:
        return <Level5Gtm key={runKey} {...sharedProps} />;
      case 6:
        return <Level6Business key={runKey} {...sharedProps} />;
      case 7:
        return <Level7Grant key={runKey} {...sharedProps} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex flex-col">
      <TopNav
        view={view}
        totalScore={totalScore}
        completedLevels={progress.completedLevels}
        soundEnabled={progress.soundEnabled}
        onNavigate={startLevel}
        onToggleSound={handleToggleSound}
      />

      {view === 'landing' || !currentLevel ? (
        <LandingPage
          progress={progress}
          totalScore={totalScore}
          onStartGame={() => startLevel(1)}
          onNavigateLevel={startLevel}
          onOpenAuth={() => {
            sound.click();
            setAuthOpen(true);
          }}
          onSelectGuest={handleGuestMode}
          onResetScores={handleResetScores}
        />
      ) : (
        <GameShell
          level={currentLevel}
          timeLeft={timeLeft}
          score={levelScore}
          won={won}
          isLastLevel={currentLevel.id === 7}
          onReplay={replayLevel}
          onPrev={() =>
            startLevel(currentLevel.id === 1 ? 'landing' : ((currentLevel.id - 1) as LevelId))
          }
          onNext={() =>
            startLevel(currentLevel.id === 7 ? 'landing' : ((currentLevel.id + 1) as LevelId))
          }
          onBackHome={() => startLevel('landing')}
        >
          {renderLevelContent(currentLevel.id)}
        </GameShell>
      )}

      <footer className="mt-auto border-t border-white/10 py-5 px-4 text-center text-xs text-white/45">
        SplitGeo · გაყავი ხარჯები უხერხულობის გარეშე · 15,000 ₾ საგრანტო პრეზენტაცია
      </footer>

      <AuthModal
        open={authOpen}
        initialName={progress.userName === 'სტუმარი' ? '' : progress.userName}
        onClose={() => setAuthOpen(false)}
        onSignIn={handleSignIn}
        onGuestMode={handleGuestMode}
      />
    </div>
  );
}
