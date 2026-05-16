'use client';
import { TimerConfig, getTotalTime, formatTime } from '@/lib/exercises';
import SliderRow from './SliderRow';
import ToggleSwitch from './ToggleSwitch';

interface Props {
  config: TimerConfig;
  onChange: (c: TimerConfig) => void;
  onStart: () => void;
}

const WARNING_OPTIONS = [5, 10, 15, 20, 30];

function fmtTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  if (m === 0) return `${sec}s`;
  if (sec === 0) return `${m}m`;
  return `${m}m ${sec}s`;
}

export default function TimerSetup({ config, onChange, onStart }: Props) {
  const set = (patch: Partial<TimerConfig>) => onChange({ ...config, ...patch });
  const totalSec = getTotalTime(config);

  return (
    <div className="flex flex-col min-h-screen pb-28 animate-slide-up overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-14 pb-5">
        <h1 className="text-2xl font-black text-white tracking-wide">Timer</h1>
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

      {/* ── ROUNDS SECTION ── */}
      <div className="mx-4 rounded-2xl bg-[#2D1B4E] border border-[#3D2460] px-5 pt-4 pb-4 mb-4">
        <p className="text-[10px] font-black text-purple-400 tracking-widest uppercase mb-3">Rounds</p>

        {/* Rounds */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-semibold text-base">Rounds</span>
            <span className="text-3xl font-black text-white">{config.rounds}</span>
          </div>
          <input
            id="slider-rounds"
            type="range"
            min={1}
            max={100}
            step={1}
            value={config.rounds}
            onChange={(e) => set({ rounds: Number(e.target.value) })}
            className="w-full"
            style={{
              background: `linear-gradient(to right, #8B5CF6 ${config.rounds}%, #3D2460 ${config.rounds}%)`,
            }}
            aria-label="Rounds"
          />
          <div className="flex justify-between text-[10px] text-gray-500 mt-1">
            <span>1</span>
            <span>25</span>
            <span>50</span>
            <span>75</span>
            <span>100</span>
          </div>
        </div>

        <div className="h-px bg-[#3D2460] mb-4" />

        {/* Work time: 10s – 5min */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-semibold text-base">Work time</span>
            <span className="text-xl font-black text-amber-400">{fmtTime(config.workTime)}</span>
          </div>
          <input
            id="slider-work"
            type="range"
            min={10}
            max={300}
            step={5}
            value={config.workTime}
            onChange={(e) => set({ workTime: Number(e.target.value) })}
            className="w-full"
            style={{
              background: `linear-gradient(to right, #F59E0B ${((config.workTime - 10) / 290) * 100}%, #3D2460 ${((config.workTime - 10) / 290) * 100}%)`,
            }}
            aria-label="Work time"
          />
          <div className="flex justify-between text-[10px] text-gray-500 mt-1">
            <span>10s</span>
            <span>1m</span>
            <span>2m</span>
            <span>3m</span>
            <span>5m</span>
          </div>
        </div>

        <div className="h-px bg-[#3D2460] mb-4" />

        {/* Rest time: 10s – 2min */}
        <div className="mb-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-semibold text-base">Rest time</span>
            <span className="text-xl font-black text-purple-400">{fmtTime(config.restTime)}</span>
          </div>
          <input
            id="slider-rest"
            type="range"
            min={10}
            max={120}
            step={5}
            value={config.restTime}
            onChange={(e) => set({ restTime: Number(e.target.value) })}
            className="w-full"
            style={{
              background: `linear-gradient(to right, #A855F7 ${((config.restTime - 10) / 110) * 100}%, #3D2460 ${((config.restTime - 10) / 110) * 100}%)`,
            }}
            aria-label="Rest time"
          />
          <div className="flex justify-between text-[10px] text-gray-500 mt-1">
            <span>10s</span>
            <span>30s</span>
            <span>1m</span>
            <span>1.5m</span>
            <span>2m</span>
          </div>
        </div>

        {/* Total time */}
        <div className="mt-4 py-3 px-4 rounded-xl bg-[#1A0B2E] flex items-center justify-between">
          <span className="text-gray-400 text-sm font-medium">Total workout</span>
          <span className="text-white font-black text-xl">{formatTime(totalSec)}</span>
        </div>
      </div>

      {/* ── ADVANCED SECTION ── */}
      <div className="mx-4 rounded-2xl bg-[#2D1B4E] border border-[#3D2460] px-5 py-4 mb-6">
        <p className="text-[10px] font-black text-purple-400 tracking-widest uppercase mb-2">Advanced</p>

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
            className="bg-[#1A0B2E] text-white text-sm rounded-lg px-3 py-1.5 border border-[#5B3A8E] outline-none"
          >
            {WARNING_OPTIONS.map((s) => (
              <option key={s} value={s}>0:{String(s).padStart(2, '0')}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ── EXERCISES LIST ── */}
      <div className="mx-4 mb-4">
        <p className="text-[10px] font-black text-purple-400 tracking-widest uppercase mb-3">Exercises (cycling)</p>
        <div className="space-y-2">
          {[
            { n: 1, name: 'Kettlebell Swings', icon: '🏋️' },
            { n: 2, name: 'Clean & Press', icon: '🔥' },
            { n: 3, name: 'Push-up KB Drag', icon: '💪' },
            { n: 4, name: 'Around the World', icon: '🌀' },
            { n: 5, name: 'Goblet Squats', icon: '🦵' },
          ].map((ex) => (
            <div key={ex.n} className="flex items-center gap-3 bg-[#2D1B4E] rounded-xl px-4 py-2.5 border border-[#3D2460]">
              <span className="w-7 h-7 rounded-full bg-[#3D2460] flex items-center justify-center text-xs font-black text-purple-400">{ex.n}</span>
              <span className="text-lg">{ex.icon}</span>
              <span className="text-white font-semibold text-sm">{ex.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── START BUTTON ── */}
      <div className="mx-4 mt-2">
        <button
          id="btn-start-timer"
          onClick={onStart}
          className="w-full py-5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 text-black font-black text-xl tracking-widest uppercase glow-amber active:scale-95 transition-transform shadow-xl"
        >
          START TIMER
        </button>
      </div>
    </div>
  );
}
