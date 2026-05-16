'use client';
interface Props {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  id: string;
}

export default function ToggleSwitch({ label, checked, onChange, id }: Props) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-white text-base font-medium">{label}</span>
      <button
        role="switch"
        aria-checked={checked}
        id={id}
        onClick={() => onChange(!checked)}
        className={`relative w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 ${
          checked ? 'bg-purple-500' : 'bg-[#3D2460]'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${
            checked ? 'translate-x-7' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}
