import { useEffect } from 'react';
import { X, CheckCircle2, ListChecks, Route } from 'lucide-react';
import { LAUNCH, SPEED, EVENING_SHARE, fmtInt } from '@/data/report';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function RecommendationModal({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Рекомендация"
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-xl font-bold sm:text-2xl">Рекомендация</h2>
          <button
            onClick={onClose}
            aria-label="Закрыть"
            className="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 rounded-2xl bg-emerald-50 p-4">
          <p className="flex items-start gap-2.5 text-sm leading-relaxed text-emerald-900 sm:text-base">
            <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-emerald-600" />
            <span>
              <span className="font-semibold">Да, переходить на свой отдел продаж.</span>{' '}
              Аутсорс больше не справляется ни со скоростью ответа, ни с пиковыми
              нагрузками — а именно скорость определяет конверсию в оплату.
            </span>
          </p>
        </div>

        <h3 className="mt-6 flex items-center gap-2 text-base font-semibold">
          <ListChecks className="h-5 w-5 text-blue-600" />
          Почему сейчас
        </h3>
        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
          <li className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-blue-500" />
            Поток вырос на 91% за лето (92 → 176 тёплых в день), горячие заявки —
            в 2 раза (9 → 18 в день).
          </li>
          <li className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-blue-500" />
            Скорость просела: медиана первого касания — {SPEED.medianFirstTouch},
            лишь {SPEED.within15min}% ответов за 15 минут, {SPEED.within3h}% — за 3 рабочих
            часа, {SPEED.automationFirst}% сообщений сначала встречает только автоматика.
          </li>
          <li className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-blue-500" />
            {EVENING_SHARE}% контактов приходят с 18:30 до 22:30 — свой штат позволяет
            целенаправленно ставить усиленные вечерние смены.
          </li>
          <li className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-blue-500" />
            Горячая заявка оплачивает в 6 раз чаще тёплой (43% против 7%) — каждый час
            задержки стоит оплаченных заказов.
          </li>
        </ul>

        <h3 className="mt-6 flex items-center gap-2 text-base font-semibold">
          <Route className="h-5 w-5 text-teal-600" />
          Как переходить
        </h3>
        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
          <li className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-teal-500" />
            ~7 менеджеров в смену: 48 ч полезной работы в день ÷ 7 ч смены.
          </li>
          <li className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-teal-500" />
            ≈10 человек в штате при графике 5/2 и работе отдела без выходных.
          </li>
          <li className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-teal-500" />
            Заложить резерв на пики запуска: до {fmtInt(LAUNCH.peakContacts)} контактов
            и {LAUNCH.peakHot} горячих за день в течение {LAUNCH.days} дней.
          </li>
          <li className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-teal-500" />
            На пиковые дни запуска сохранить подрядчика как временный буфер —
            затем полный переход на свой штат.
          </li>
        </ul>

        <button
          onClick={onClose}
          className="mt-7 w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
        >
          Понятно, закрыть
        </button>
      </div>
    </div>
  );
}
