import { useState } from 'react';
import {
  Users,
  PhoneCall,
  MessageSquare,
  Timer,
  Activity,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { ASSUMPTIONS, LAUNCH, TEAM, fmtDecimal, fmtInt } from '@/data/report';

const outsourceStats = [
  { icon: Users, label: 'Менеджеров у подрядчика', value: fmtInt(TEAM.headcount) },
  { icon: Users, label: 'В смене', value: fmtDecimal(TEAM.perShift) },
  { icon: PhoneCall, label: 'Попыток звонка / день', value: `${TEAM.callsPerDay}` },
  { icon: MessageSquare, label: 'Сообщений / день', value: `${TEAM.messagesPerDay}` },
  { icon: Timer, label: 'Телефон / день', value: `${TEAM.phoneMinutes} мин` },
  { icon: Activity, label: 'Активность / менеджер', value: `${fmtDecimal(TEAM.activityHours)} ч` },
];

const STATUS = {
  deficit: {
    ring: 'ring-rose-200',
    bar: 'bg-rose-500',
    badge: 'bg-rose-50 text-rose-700',
    icon: AlertTriangle,
    title: 'Дефицит мощности',
    text: 'Менеджерам нужно больше рабочего времени, чем смена, — команда не справляется с потоком.',
  },
  balance: {
    ring: 'ring-emerald-200',
    bar: 'bg-emerald-500',
    badge: 'bg-emerald-50 text-emerald-700',
    icon: CheckCircle2,
    title: 'Баланс',
    text: 'Нагрузка соответствует смене — люди работают на пределе, но без перегруза.',
  },
  reserve: {
    ring: 'ring-blue-200',
    bar: 'bg-blue-500',
    badge: 'bg-blue-50 text-blue-700',
    icon: ShieldCheck,
    title: 'Резерв мощности',
    text: 'У менеджеров остаётся запас времени — его можно направить на скорость ответа и пики запуска.',
  },
} as const;

export default function StaffingBlock() {
  const [n, setN] = useState(TEAM.perShift);
  const load = ASSUMPTIONS.workHoursPerDay / (n * ASSUMPTIONS.shiftHours);
  const status = load > 1.05 ? 'deficit' : load >= 0.95 ? 'balance' : 'reserve';
  const s = STATUS[status];
  const StatusIcon = s.icon;
  const hoursPerPerson = ASSUMPTIONS.workHoursPerDay / n;
  const managersNeeded = Math.ceil(ASSUMPTIONS.workHoursPerDay / ASSUMPTIONS.shiftHours);
  const staffNeeded = Math.ceil((managersNeeded * 7) / 5);

  return (
    <section aria-label="Загрузка команды и расчёт штата" className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 sm:p-6">
          <h2 className="text-lg font-semibold">Аутсорс сегодня</h2>
          <p className="mt-0.5 text-sm text-slate-500">Фактическая активность подрядчика</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {outsourceStats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-xl bg-slate-50 p-3.5">
                <Icon className="h-4.5 w-4.5 h-5 w-5 text-slate-400" />
                <p className="mt-2 text-lg font-bold leading-none">{value}</p>
                <p className="mt-1 text-xs leading-snug text-slate-500">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-amber-50 p-4">
            <p className="flex items-start gap-2 text-sm leading-relaxed text-amber-800">
              <Zap className="mt-0.5 h-4 w-4 flex-none text-amber-500" />
              Пик запуска: в среднем {fmtInt(LAUNCH.avgContacts)} новых контактов в день,
              в пике — {fmtInt(LAUNCH.peakContacts)} и {LAUNCH.peakHot} горячих за день.
              Это почти ×4 к августу — всего на {LAUNCH.days} дня.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 sm:p-6">
          <h2 className="text-lg font-semibold">Калькулятор штата</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Нагрузка на 1 менеджера = {ASSUMPTIONS.workHoursPerDay} ч ÷ (N × {ASSUMPTIONS.shiftHours} ч)
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {[
              `${ASSUMPTIONS.workHoursPerDay} ч работы в день`,
              `${ASSUMPTIONS.shiftHours} ч смена`,
              'Без выходных',
              `График ${ASSUMPTIONS.schedule}`,
            ].map((chip) => (
              <span
                key={chip}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
              >
                {chip}
              </span>
            ))}
          </div>

          <label htmlFor="managers" className="mt-6 block text-sm font-medium text-slate-700">
            Менеджеров в смене:{' '}
            <span className="font-bold text-blue-600">{fmtDecimal(n)}</span>
          </label>
          <input
            id="managers"
            type="range"
            min={5}
            max={14}
            step={0.2}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="mt-3 w-full"
          />
          <div className="mt-1 flex justify-between text-xs text-slate-400">
            <span>5</span>
            <span>14</span>
          </div>

          <div className={`mt-5 rounded-2xl p-4 ring-1 ${s.ring}`}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500">Нагрузка на 1 менеджера</p>
                <p className="text-3xl font-bold tracking-tight">
                  {Math.round(load * 100)}%
                  <span className="text-base font-medium text-slate-400"> смены</span>
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  ≈ {fmtDecimal(hoursPerPerson)} ч полезной работы из {ASSUMPTIONS.shiftHours} ч
                </p>
              </div>
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ${s.badge}`}>
                <StatusIcon className="h-4 w-4" />
                {s.title}
              </span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-300 ${s.bar}`}
                style={{ width: `${Math.min(load, 1) * 100}%` }}
              />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.text}</p>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { value: `${ASSUMPTIONS.workHoursPerDay} ч`, label: 'Нужно закрывать в день' },
              { value: `${managersNeeded}`, label: `Менеджеров в смену (${ASSUMPTIONS.workHoursPerDay} ÷ ${ASSUMPTIONS.shiftHours})` },
              { value: `≈${staffNeeded}`, label: `В штате при графике ${ASSUMPTIONS.schedule}` },
            ].map((c) => (
              <div key={c.label} className="rounded-xl bg-slate-50 p-3 text-center">
                <p className="text-xl font-bold">{c.value}</p>
                <p className="mt-1 text-xs leading-snug text-slate-500">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
