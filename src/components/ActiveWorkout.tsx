'use client';
import Image from 'next/image';
import { EXERCISES, TimerConfig, TimerState, formatTime } from '@/lib/exercises';
import { RunState } from '@/hooks/useTimer';

interface Props {
  config: TimerConfig;
  timerState: TimerState | null;
  runState: RunState;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

export default function ActiveWorkout({ config, timerState, runState, onPause, onResume, onStop }: Props) {
  const isWork = timerState?.phase === 'work';
  const isComplete = timerState?.phase === 'complete' || runState === 'complete';
  const exercise = timerState ? EXERCISES[timerState.exerciseIndex] : EXERCISES[0];

  const nextExIndex = timerState
    ? isWork
      ? timerState.intervalIndex + 1 < timerState.totalIntervals
        ? timerState.intervalIndex % EXERCISES.length === EXERCISES.length - 1
          ? 0
          : (timerState.exerciseIndex + 1) % EXERCISES.length
        : null
      : timerState.exerciseIndex
    : null;

  const nextEx = nextExIndex !== null ? EXERCISES[nextExIndex] : null;
  const upNextLabel = isWork
    ? nextEx ? `Rest → ${nextEx.shortName}` : 'Last interval!'
    : `Work → ${exercise.shortName}`;

  const timeDisplay = timerState ? formatTime(Math.ceil(timerState.timeRemaining)) : formatTime(config.workTime);

  // SVG ring progress
  const R = 110;
  const CIRC = 2 * Math.PI * R;
  const totalPhase = isWork ? config.workTime : config.restTime;
  const progress = timerState ? 1 - timerState.timeRemaining / totalPhase : 0;
  const dash = CIRC * progress;

  const phaseColor = isWork ? '#F59E0B' : '#8B5CF6';
  const bgColor = isWork ? 'rgba(245,158,11,0.08)' : 'rgba(139,92,246,0.08)';

  return (
    <div className="flex flex-col min-h-screen animate-slide-up" style={{ background: bgColor }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-14 pb-2">
        <button id="btn-stop" onClick={onStop} className="w-10 h-10 rounded-full bg-[#2D1B4E] flex items-center justify-center border border-[#3D2460]">
          <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        </button>
        <div className="text-center">
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">
            Round {timerState?.circuitNumber ?? 1} / {config.rounds}
          </p>
          <p className="text-sm font-bold" style={{ color: phaseColor }}>
            {isComplete ? '🎉 Complete!' : isWork ? 'Work' : 'Rest'}
          </p>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#2D1B4E] flex items-center justify-center border border-[#3D2460]">
          <span className="text-xs font-bold text-purple-400">
            {timerState ? `${timerState.intervalIndex + 1}/${timerState.totalIntervals}` : '–'}
          </span>
        </div>
      </div>

      {/* Exercise image */}
      <div className="mx-4 mt-2 rounded-2xl overflow-hidden" style={{ height: '38vh', background: '#2D1B4E' }}>
        <div className="relative w-full h-full">
          <Image
            src={exercise.image}
            alt={exercise.name}
            fill
            className="object-cover object-top"
            unoptimized
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0B2E] via-transparent to-transparent" />
          <div className="absolute bottom-3 left-4">
            <p className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">{exercise.muscles}</p>
          </div>
        </div>
      </div>

      {/* Exercise name */}
      <div className="px-5 mt-4 text-center">
        <h2 className="text-2xl font-black text-white leading-tight">{exercise.name}</h2>
        <p className="text-sm text-gray-400 mt-0.5">{exercise.description}</p>
      </div>

      {/* Circular timer */}
      <div className="flex justify-center mt-4 relative">
        {/* Pulse ring */}
        {runState === 'running' && (
          <div
            className="absolute rounded-full pulse-ring"
            style={{
              width: 256, height: 256,
              border: `3px solid ${phaseColor}`,
              top: 0, left: '50%', transform: 'translateX(-50%)',
            }}
          />
        )}
        <svg width={256} height={256} viewBox="0 0 256 256">
          {/* Track */}
          <circle cx={128} cy={128} r={R} fill="none" stroke="#2D1B4E" strokeWidth={12} />
          {/* Progress */}
          <circle
            cx={128} cy={128} r={R}
            fill="none"
            stroke={phaseColor}
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray={`${dash} ${CIRC - dash}`}
            className="progress-ring"
            style={{ filter: `drop-shadow(0 0 8px ${phaseColor})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="timer-digit text-glow" style={{ fontSize: '4.5rem', lineHeight: 1, color: isComplete ? '#10B981' : 'white' }}>
            {isComplete ? '✓' : timeDisplay}
          </span>
          {!isComplete && (
            <span className="text-xs font-bold uppercase tracking-widest mt-1" style={{ color: phaseColor }}>
              {isWork ? 'Work' : 'Rest'}
            </span>
          )}
        </div>
      </div>

      {/* Up Next */}
      {!isComplete && (
        <div className="mx-4 mt-3 rounded-xl bg-[#2D1B4E] border border-[#3D2460] px-4 py-2.5 flex items-center gap-3">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest whitespace-nowrap">Up Next</span>
          <span className="text-sm font-semibold text-purple-300 truncate">{upNextLabel}</span>
        </div>
      )}

      {/* Controls */}
      <div className="flex gap-4 mx-6 mt-4 mb-6">
        <button
          id="btn-stop-workout"
          onClick={onStop}
          className="flex-1 py-4 rounded-2xl bg-[#2D1B4E] border border-[#3D2460] text-white font-bold text-lg active:scale-95 transition-transform"
        >
          Stop
        </button>
        {isComplete ? (
          <button
            id="btn-finish"
            onClick={onStop}
            className="flex-[2] py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-400 text-black font-black text-xl active:scale-95 transition-transform"
          >
            🎉 Finish
          </button>
        ) : runState === 'running' ? (
          <button
            id="btn-pause"
            onClick={onPause}
            className="flex-[2] py-4 rounded-2xl font-black text-xl active:scale-95 transition-transform"
            style={{ background: `linear-gradient(135deg, ${phaseColor}, ${phaseColor}99)`, color: 'black' }}
          >
            ⏸ Pause
          </button>
        ) : (
          <button
            id="btn-resume"
            onClick={onResume}
            className="flex-[2] py-4 rounded-2xl font-black text-xl active:scale-95 transition-transform"
            style={{ background: `linear-gradient(135deg, ${phaseColor}, ${phaseColor}99)`, color: 'black' }}
          >
            ▶ Resume
          </button>
        )}
      </div>
    </div>
  );
}
