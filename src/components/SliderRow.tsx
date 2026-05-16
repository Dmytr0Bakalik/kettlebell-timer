'use client';
interface Props {
  id?: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  display: string;
  onChange: (v: number) => void;
  trackColor?: string;
}

export default function SliderRow({ id, label, value, min, max, step = 1, display, onChange, trackColor }: Props) {
  const pct = ((value - min) / (max - min)) * 100;
  const gradient = `linear-gradient(to right, ${trackColor || '#8B5CF6'} ${pct}%, #3D2460 ${pct}%)`;

  return (
    <div className="flex items-center gap-3 py-3">
      <span className="w-40 text-white text-sm font-semibold shrink-0">{display}</span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1"
        style={{ background: gradient }}
        aria-label={label}
      />
    </div>
  );
}
