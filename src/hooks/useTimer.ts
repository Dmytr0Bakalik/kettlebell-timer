'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import {
  TimerConfig,
  TimerState,
  calculateTimerState,
} from '@/lib/exercises';
import {
  resumeAudio,
  playWorkStart,
  playRestStart,
  playWarning,
  playComplete,
} from '@/lib/audio';

export type RunState = 'idle' | 'running' | 'paused' | 'complete';

export function useTimer(config: TimerConfig) {
  const [runState, setRunState] = useState<RunState>('idle');
  const [timerState, setTimerState] = useState<TimerState | null>(null);

  const workerRef = useRef<Worker | null>(null);
  const startTimestampRef = useRef<number>(0);
  const pausedOffsetRef = useRef<number>(0);
  const lastPhaseRef = useRef<string>('');
  const lastIntervalRef = useRef<number>(-1);
  const lastWarningFiredRef = useRef<boolean>(false);

  // Init Web Worker
  useEffect(() => {
    workerRef.current = new Worker('/timer-worker.js');
    workerRef.current.onmessage = (e) => {
      if (e.data.type === 'TICK') tick(e.data.timestamp);
    };
    return () => workerRef.current?.terminate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tick = useCallback(
    (now: number) => {
      const elapsed = now - startTimestampRef.current;
      const state = calculateTimerState(elapsed, config);
      setTimerState(state);

      // Audio cues
      const phaseKey = `${state.intervalIndex}-${state.phase}`;
      if (phaseKey !== lastPhaseRef.current) {
        lastPhaseRef.current = phaseKey;
        lastWarningFiredRef.current = false;
        if (!config.noVocalCues) {
          if (state.phase === 'work') {
            const loud = config.louderRoundChange && state.exerciseIndex === 0;
            playWorkStart(loud);
          } else if (state.phase === 'rest') {
            playRestStart(false);
          }
        }
      }

      // Warning beep
      if (
        !config.noVocalCues &&
        !lastWarningFiredRef.current &&
        state.phase === 'work' &&
        state.timeRemaining <= config.warningTime + 0.15 &&
        state.timeRemaining > config.warningTime - 0.5
      ) {
        lastWarningFiredRef.current = true;
        playWarning();
      }

      if (state.phase === 'complete') {
        workerRef.current?.postMessage({ type: 'STOP' });
        setRunState('complete');
        if (!config.noVocalCues) playComplete();
      }
    },
    [config]
  );

  // Page Visibility API — resync when tab regains focus
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'visible' && runState === 'running') {
        const elapsed = Date.now() - startTimestampRef.current;
        const state = calculateTimerState(elapsed, config);
        setTimerState(state);
        if (state.phase === 'complete') {
          workerRef.current?.postMessage({ type: 'STOP' });
          setRunState('complete');
        }
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [runState, config]);

  const start = useCallback(() => {
    resumeAudio();
    pausedOffsetRef.current = 0;
    lastPhaseRef.current = '';
    lastIntervalRef.current = -1;
    startTimestampRef.current = Date.now();
    workerRef.current?.postMessage({ type: 'START' });
    setRunState('running');
  }, []);

  const pause = useCallback(() => {
    pausedOffsetRef.current = Date.now() - startTimestampRef.current;
    workerRef.current?.postMessage({ type: 'STOP' });
    setRunState('paused');
  }, []);

  const resume = useCallback(() => {
    resumeAudio();
    startTimestampRef.current = Date.now() - pausedOffsetRef.current;
    workerRef.current?.postMessage({ type: 'START' });
    setRunState('running');
  }, []);

  const stop = useCallback(() => {
    workerRef.current?.postMessage({ type: 'STOP' });
    pausedOffsetRef.current = 0;
    lastPhaseRef.current = '';
    setRunState('idle');
    setTimerState(null);
  }, []);

  return { runState, timerState, start, pause, resume, stop };
}
