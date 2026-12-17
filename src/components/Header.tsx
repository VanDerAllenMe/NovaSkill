import { GraduationCap, TrendingUp, Clock3, Bot } from 'lucide-react';
import { SPEED } from '@/data/report';

const highlights = [
  { icon: TrendingUp, label: '+91% потока за лето' },
  { icon: Clock3, label: `Первое касание — ${SPEED.medianFirstTouch}` },
  { icon: Bot, label: `${SPEED.automationFirst}% сообщений встречает автоматика` },
];

export default function Header() {
  return (
    <header className="rounded-3xl bg-slate-900 px-5 py-8 text-white sm:px-8 sm:py-10">
      <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
        <GraduationCap className="h-5 w-5 text-teal-400" />
        NovaSkill · Отчёт для коммерческого директора
      </div>

      <h1 className="mt-4 text-2xl font-bold leading-tight sm:text-4xl sm:leading-[1.2]">
        Аутсорс или свой отдел продаж:
        <span className="text-teal-400"> переходить ли?</span>
      </h1>

      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
        За лето поток тёплых контактов вырос на 91%, но медиана первого касания —
        {' '}8 ч 40 мин, и лишь 6% клиентов получают ответ за 15 минут. Аутсорс держит
        объём, но не скорость.{' '}
        <span className="font-semibold text-white">
          Вывод: переходить на свой штат — с вечерним усилением и резервом на пики запуска.
        </span>
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {highlights.map(({ icon: Icon, label }) => (
          <span
            key={label}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-slate-100 sm:text-sm"
          >
            <Icon className="h-4 w-4 text-teal-400" />
            {label}
          </span>
        ))}
      </div>
    </header>
  );
}
