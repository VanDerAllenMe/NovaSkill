import { useState } from 'react';
import { Filter } from 'lucide-react';
import { FUNNEL } from '@/data/report';

type Side = 'warm' | 'hot';

const STAGES = [
  { key: 'dialog', label: 'Начали диалог' },
  { key: 'order', label: 'Оформили заказ' },
  { key: 'paid', label: 'Полностью оплатили (за 14 дней)' },
] as const;

const THEME: Record<Side, { from: string; to: string; text: string }> = {
  warm: { from: 'from-blue-600', to: 'to-blue-400', text: 'text-blue-600' },
  hot: { from: 'from-teal-600', to: 'to-teal-400', text: 'text-teal-600' },
};

export default function FunnelBlock() {
  const [side, setSide] = useState<Side>('warm');
  const values = FUNNEL[side];
  const theme = THEME[side];

  return (
    <section
      aria-label="Воронка"
      className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Filter className="h-5 w-5 text-slate-400" />
            Воронка
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Из каждых 100 {side === 'warm' ? 'тёплых контактов' : 'горячих заявок'}
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-200/70 p-1" role="tablist" aria-label="Тип воронки">
          {(
            [
              { key: 'warm', label: 'Тёплые' },
              { key: 'hot', label: 'Горячие' },
            ] as const
          ).map((o) => (
            <button
              key={o.key}
              role="tab"
              aria-selected={side === o.key}
              onClick={() => setSide(o.key)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                side === o.key
                  ? 'bg-white text-slate-900 shadow'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-1">
        {STAGES.map((stage, i) => {
          const value = values[stage.key];
          const prev = i > 0 ? values[STAGES[i - 1].key] : null;
          const step = prev ? Math.round((value / prev) * 100) : null;
          return (
            <div key={stage.key}>
              {step !== null && (
                <p className="pb-1 pl-1 text-xs font-medium text-slate-400">
                  → далее {step}% с предыдущего шага
                </p>
              )}
              <div className="flex items-center gap-3">
                <div className="h-14 flex-1 overflow-hidden rounded-xl bg-slate-100">
                  <div
                    className={`flex h-full items-center rounded-xl bg-gradient-to-r ${theme.from} ${theme.to} px-4 transition-all duration-500`}
                    style={{ width: `${Math.max(value, 14)}%` }}
                  >
                    <span className="whitespace-nowrap text-lg font-bold text-white">
                      {value}
                    </span>
                  </div>
                </div>
              </div>
              <p className="pb-3 pt-1.5 text-sm text-slate-600">
                {stage.label} · <span className={`font-semibold ${theme.text}`}>{value}%</span>
              </p>
            </div>
          );
        })}
      </div>

      <p className="mt-2 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
        Горячая заявка оплачивает в {'6'} раз чаще тёплой
        ({FUNNEL.hot.paid}% против {FUNNEL.warm.paid}%) — скорость ответа напрямую
        определяет выручку.
      </p>
    </section>
  );
}
