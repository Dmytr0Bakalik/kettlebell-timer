'use client';
import { useState } from 'react';
import { DEFAULT_CONFIG, TimerConfig } from '@/lib/exercises';
import { useTimer } from '@/hooks/useTimer';
import TimerSetup from '@/components/TimerSetup';
import ActiveWorkout from '@/components/ActiveWorkout';
import BottomNav from '@/components/BottomNav';

export default function HomePage() {
  const [config, setConfig] = useState<TimerConfig>(DEFAULT_CONFIG);
  const [activeNav, setActiveNav] = useState<'home' | 'progress' | 'timer' | 'techniques' | 'more'>('timer');
  const { runState, timerState, start, pause, resume, stop } = useTimer(config);

  const isActive = runState === 'running' || runState === 'paused' || runState === 'complete';

  const handleStart = () => {
    start();
  };

  const handleStop = () => {
    stop();
    setActiveNav('timer');
  };

  return (
    <main className="relative min-h-screen bg-[#1A0B2E] overflow-y-auto">
      {isActive ? (
        <ActiveWorkout
          config={config}
          timerState={timerState}
          runState={runState}
          onPause={pause}
          onResume={resume}
          onStop={handleStop}
        />
      ) : (
        <TimerSetup config={config} onChange={setConfig} onStart={handleStart} />
      )}
      {!isActive && <BottomNav active={activeNav} onChange={setActiveNav} />}
    </main>
  );
}
