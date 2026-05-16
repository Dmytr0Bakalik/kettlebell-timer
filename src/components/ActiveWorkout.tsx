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

  const nextIdx = timerState ? timerState.intervalIndex + 1 : 1;
  const hasNext = nextIdx < (timerState?.totalIntervals ?? config.rounds);
  const nextEx = hasNext ? EXERCISES[nextIdx % EXERCISES.length] : null;
  const upNextLabel = isWork
    ? nextEx ? `Rest → ${nextEx.shortName}` : 'Last round!'
    : `Work → ${exercise.shortName}`;

  const timeDisplay = timerState
    ? formatTime(Math.ceil(timerState.timeRemaining))
    : formatTime(config.workTime);

  const phaseColor = isComplete ? '#10B981' : isWork ? '#F59E0B' : '#A855F7';
  const phaseLabel = isComplete ? 'Done!' : isWork ? 'WORK' : 'REST';

  // SVG ring
  const R = 120;
  const CIRC = 2 * Math.PI * R;
  const totalPhase = isWork ? config.workTime : config.restTime;
  const progress = timerState && totalPhase > 0
    ? Math.max(0, Math.min(1, 1 - timerState.timeRemaining / totalPhase))
    : 0;
  const dash = CIRC * progress;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#1A0B2E]">
      {/* ── FULL-SCREEN BACKGROUND IMAGE ── */}
      <div className="absolute inset-0">
        <Image
          src={exercise.image}
          alt={exercise.name}
          fill
          className="object-cover object-top"
          unoptimized
          priority
        />
        {/* Dark gradient overlay — top heavy so header readable, bottom solid */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-[#1A0B2E]/60 to-[#1A0B2E]" />
      </div>

      {/* ── CONTENT ── */}
      <div className="relative z-10 flex flex-col min-h-screen">

        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-14 pb-0">
          {/* Stop button */}
          <button
            id="btn-stop"
            onClick={onStop}
            className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/20 active:scale-90 transition-transform"
          >
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>

          {/* Round counter */}
          <div className="text-center">
            <p className="text-lg font-black text-white tracking-wide">
              Round{' '}
              <span style={{ color: phaseColor }}>
                {timerState ? timerState.intervalIndex + 1 : 1}
              </span>
              <span className="text-white/50"> / {config.rounds}</span>
            </p>
            <p className="text-xs font-bold uppercase tracking-widest mt-0.5" style={{ color: phaseColor }}>
              {phaseLabel}
            </p>
          </div>

          {/* Exercise number badge */}
          <div
            className="w-11 h-11 rounded-full flex flex-col items-center justify-center border border-white/20 bg-black/40 backdrop-blur-sm"
          >
            <span className="text-[10px] font-bold text-white/60 leading-none">Ex</span>
            <span className="text-sm font-black" style={{ color: phaseColor }}>
              {timerState ? timerState.exerciseIndex + 1 : 1}/5
            </span>
          </div>
        </div>

        {/* Exercise name — top area, on top of image */}
        <div className="px-6 mt-3 mb-0">
          <h2 className="text-2xl font-black text-white drop-shadow-lg leading-tight">
            {exercise.name}
          </h2>
          <p className="text-sm text-white/60 font-medium mt-0.5">{exercise.description}</p>
        </div>

        {/* ── TIMER — flex center, takes remaining space ── */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative">
            {/* Pulse ring (only when running) */}
            {runState === 'running' && (
              <div
                className="absolute rounded-full pulse-ring"
                style={{
                  width: 284, height: 284,
                  top: -2, left: -2,
                  border: `2px solid ${phaseColor}`,
                  opacity: 0.5,
                }}
              />
            )}

            {/* SVG ring */}
            <svg width={280} height={280} viewBox="0 0 280 280">
              {/* Background track */}
              <circle
                cx={140} cy={140} r={R}
                fill="rgba(0,0,0,0.35)"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth={14}
              />
              {/* Progress arc */}
              {progress > 0 && (
                <circle
                  cx={140} cy={140} r={R}
                  fill="none"
                  stroke={phaseColor}
                  strokeWidth={14}
                  strokeLinecap="round"
                  strokeDasharray={`${dash} ${CIRC - dash}`}
                  transform="rotate(-90 140 140)"
                  style={{ filter: `drop-shadow(0 0 14px ${phaseColor})`, transition: 'stroke-dasharray 0.1s linear' }}
                />
              )}
            </svg>

            {/* Timer text — inside the ring */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className="timer-digit text-glow select-none"
                style={{ fontSize: '5.5rem', lineHeight: 1, color: isComplete ? '#10B981' : 'white' }}
              >
                {isComplete ? '✓' : timeDisplay}
              </span>
              <span
                className="text-xs font-bold uppercase tracking-[0.2em] mt-2"
                style={{ color: phaseColor }}
              >
                {phaseLabel}
              </span>
            </div>
          </div>
        </div>

        {/* ── BOTTOM AREA ── */}
        <div className="px-4 pb-10 space-y-3">
          {/* Up Next */}
          {!isComplete && (
            <div className="rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 px-4 py-3 flex items-center gap-3">
              <span className="text-[10px] font-black text-white/40 uppercase tracking-widest whitespace-nowrap">
                Up Next
              </span>
              <span className="text-sm font-semibold text-white/90 truncate">{upNextLabel}</span>
            </div>
          )}

          {/* Controls */}
          <div className="flex gap-3">
            <button
              id="btn-stop-workout"
              onClick={onStop}
              className="flex-1 py-4 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15 text-white font-bold text-lg active:scale-95 transition-transform"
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
                className="flex-[2] py-4 rounded-2xl font-black text-xl text-black active:scale-95 transition-transform"
                style={{ background: `linear-gradient(135deg, ${phaseColor}, ${phaseColor}BB)` }}
              >
                ⏸ Pause
              </button>
            ) : (
              <button
                id="btn-resume"
                onClick={onResume}
                className="flex-[2] py-4 rounded-2xl font-black text-xl text-black active:scale-95 transition-transform"
                style={{ background: `linear-gradient(135deg, ${phaseColor}, ${phaseColor}BB)` }}
              >
                ▶ Resume
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
