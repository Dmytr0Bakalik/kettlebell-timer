'use client';
import { useState } from 'react';
import { TimerConfig, DEFAULT_CONFIG, getTotalTime, formatTime } from '@/lib/exercises';
import SliderRow from './SliderRow';
import ToggleSwitch from './ToggleSwitch';

interface Props {
  config: TimerConfig;
  onChange: (c: TimerConfig) => void;
  onStart: () => void;
}

const WARNING_OPTIONS = [5, 10, 15, 20, 30];

function formatWorkTime(s: number) {
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export default function TimerSetup({ config, onChange, onStart }: Props) {
  const set = (patch: Partial<TimerConfig>) => onChange({ ...config, ...patch });
  const totalSec = getTotalTime(config);
  const circuitsCount = Math.floor(config.rounds / 5);
  const extraRounds = config.rounds % 5;

  return (
    <div className="flex flex-col min-h-screen pb-24 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-14 pb-4">
        <h1 className="text-2xl font-bold text-white tracking-wide">Timer</h1>
        <button
          id="btn-download"
          className="w-10 h-10 rounded-full bg-[#2D1B4E] flex items-center justify-center text-purple-400 border border-[#3D2460]"
          title="Save timer"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M19 9h-4V3H9v6H5l7 7 7-7zm-8 2V5h2v6h1.17L12 13.17 9.83 11H11zm-6 7h14v2H5v-2z" />
          </svg>
        </button>
      </div>

      {/* ROUNDS SECTION */}
      <div className="mx-4 rounded-2xl bg-[#2D1B4E] border border-[#3D2460] px-5 py-3 mb-4">
        <p className="text-xs font-bold text-[#8B5CF6] tracking-widest uppercase mb-1">Rounds</p>

        <SliderRow
          id="slider-rounds"
          label="Rounds"
          value={config.rounds}
          min={1}
          max={100}
          display={`${config.rounds} rounds`}
          onChange={(v) => set({ rounds: v })}
        />
        <div className="flex gap-2 mt-1 mb-2">
          <span className="text-xs text-purple-400 font-semibold">
            {circuitsCount > 0 ? `${circuitsCount} full circuit${circuitsCount > 1 ? 's' : ''}` : ''}
            {extraRounds > 0 ? `${circuitsCount > 0 ? ' + ' : ''}${extraRounds} extra round${extraRounds > 1 ? 's' : ''}` : ''}
          </span>
        </div>
        <div className="h-px bg-[#3D2460] my-1" />
        <SliderRow
          id="slider-work"
          label="Work time"
          value={config.workTime}
          min={10}
          max={180}
          step={5}
          display={`${formatWorkTime(config.workTime)} / round`}
          onChange={(v) => set({ workTime: v })}
        />
        <div className="h-px bg-[#3D2460] my-1" />
        <SliderRow
          id="slider-rest"
          label="Rest time"
          value={config.restTime}
          min={5}
          max={120}
          step={5}
          display={`${formatWorkTime(config.restTime)} rest`}
          onChange={(v) => set({ restTime: v })}
        />

        <div className="mt-3 text-right">
          <span className="text-[#9CA3AF] text-sm">Total workout time: </span>
          <span className="text-white font-bold text-base">{formatTime(totalSec)}</span>
        </div>
      </div>

      {/* ADVANCED SECTION */}
      <div className="mx-4 rounded-2xl bg-[#2D1B4E] border border-[#3D2460] px-5 py-3 mb-6">
        <p className="text-xs font-bold text-[#8B5CF6] tracking-widest uppercase mb-1">Advanced</p>

        <ToggleSwitch
          id="toggle-no-vocal"
          label="No vocal cues"
          checked={config.noVocalCues}
          onChange={(v) => set({ noVocalCues: v })}
        />
        <div className="h-px bg-[#3D2460]" />
        <ToggleSwitch
          id="toggle-louder"
          label="Louder round change"
          checked={config.louderRoundChange}
          onChange={(v) => set({ louderRoundChange: v })}
        />
        <div className="h-px bg-[#3D2460]" />
        <div className="flex items-center justify-between py-3">
          <span className="text-white text-base font-medium">End of round warning</span>
          <select
            id="select-warning"
            value={config.warningTime}
            onChange={(e) => set({ warningTime: Number(e.target.value) })}
            className="bg-[#3D2460] text-white text-sm rounded-lg px-3 py-1.5 border border-[#5B3A8E] outline-none"
          >
            {WARNING_OPTIONS.map((s) => (
              <option key={s} value={s}>0:{String(s).padStart(2, '0')}</option>
            ))}
          </select>
        </div>
      </div>

      {/* EXERCISES PREVIEW */}
      <div className="mx-4 mb-6">
        <p className="text-xs font-bold text-[#8B5CF6] tracking-widest uppercase mb-3">Exercises</p>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {['KB Swings', 'Clean & Press', 'KB Drag', 'Around World', 'Goblet Squat'].map((name, i) => (
            <div key={i} className="flex-shrink-0 w-20 h-20 rounded-xl bg-[#2D1B4E] border border-[#3D2460] flex flex-col items-center justify-center gap-1 p-1">
              <span className="text-2xl">{['🏋️', '🔥', '💪', '🌀', '🦵'][i]}</span>
              <span className="text-[9px] text-center text-gray-300 leading-tight font-medium">{name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* START BUTTON */}
      <div className="mx-4 mt-auto">
        <button
          id="btn-start-timer"
          onClick={onStart}
          className="w-full py-5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 text-black font-black text-xl tracking-widest uppercase glow-amber active:scale-95 transition-transform"
        >
          Start Timer
        </button>
      </div>
    </div>
  );
}
