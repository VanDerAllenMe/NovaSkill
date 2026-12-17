import { MONTHS, type MonthKey } from '@/data/report';

interface Props {
  value: MonthKey;
  onChange: (m: MonthKey) => void;
}

export default function PeriodSwitcher({ value, onChange }: Props) {
  return (
    <div
      className="inline-flex w-full rounded-xl bg-slate-200/70 p-1 sm:w-auto"
      role="tablist"
      aria-label="Отчётный период"
    >
      {MONTHS.map((m) => (
        <button
          key={m.key}
          role="tab"
          aria-selected={value === m.key}
          onClick={() => onChange(m.key)}
          className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 sm:flex-none sm:px-5 ${
            value === m.key
              ? 'bg-white text-slate-900 shadow'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}
