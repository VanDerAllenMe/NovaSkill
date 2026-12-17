import { Users, Flame, Timer, Target, ArrowUpRight, Minus } from 'lucide-react';
import { MONTHS, SPEED, fmtDecimal, fmtInt, type MonthKey } from '@/data/report';

interface Props {
  month: MonthKey;
}

interface Card {
  icon: typeof Users;
  tint: string;
  label: string;
  value: string;
  sub: string;
  grows: boolean;
}

export default function KpiCards({ month }: Props) {
  const cur = MONTHS.find((m) => m.key === month)!;
  const base = MONTHS[0];

  const growth = (value: number, baseValue: number) => {
    if (cur.key === base.key) return null;
    return `+${Math.round((value / baseValue - 1) * 100)}% к июню`;
  };

  const warmGrowth = growth(cur.warm, base.warm);
  const hotGrowth = growth(cur.hot, base.hot);
  const conv = (cur.hot / cur.warm) * 100;
  const perHot = cur.warm / cur.hot;

  const cards: Card[] = [
    {
      icon: Users,
      tint: 'bg-blue-50 text-blue-600',
      label: 'Тёплые контакты в день',
      value: fmtInt(cur.warm),
      sub: warmGrowth ?? 'Базовый месяц',
      grows: Boolean(warmGrowth),
    },
    {
      icon: Flame,
      tint: 'bg-teal-50 text-teal-600',
      label: 'Горячие заявки в день',
      value: fmtInt(cur.hot),
      sub: hotGrowth ?? 'Базовый месяц',
      grows: Boolean(hotGrowth),
    },
    {
      icon: Timer,
      tint: 'bg-amber-50 text-amber-600',
      label: 'Первое касание (медиана)',
      value: SPEED.medianFirstTouch,
      sub: `Только ${SPEED.within15min}% — за 15 минут`,
      grows: false,
    },
    {
      icon: Target,
      tint: 'bg-rose-50 text-rose-600',
      label: 'Конверсия в горячую',
      value: `${fmtDecimal(conv)}%`,
      sub: `1 горячая ≈ на ${fmtDecimal(perHot)} тёплых`,
      grows: false,
    },
  ];

  return (
    <section aria-label="Ключевые показатели">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ icon: Icon, tint, label, value, sub, grows }) => (
          <div
            key={label}
            className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${tint}`}>
                <Icon className="h-5 w-5" />
              </span>
              {grows ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  {sub}
                </span>
              ) : null}
            </div>
            <p className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">{value}</p>
            <p className="mt-1 text-sm text-slate-500">
              {label}
              {!grows && sub ? ` · ${sub}` : ''}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
