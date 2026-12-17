import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import RecommendationModal from '@/components/RecommendationModal';

export default function ConclusionBlock() {
  const [open, setOpen] = useState(false);

  return (
    <section
      aria-label="Вывод"
      className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white shadow-sm sm:p-8"
    >
      <h2 className="text-lg font-semibold sm:text-xl">Вывод</h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
        Поток вырос на 91% за лето и продолжает расти, но аутсорс отвечает медленно:
        медиана первого касания — 8 ч 40 мин, две трети сообщений встречает автоматика.
        Горячая заявка оплачивает в 6 раз чаще тёплой — теряется именно скорость.
        Свой штат из ~10 менеджеров закроет 48 ч ежедневной работы, усилит вечер
        (64% контактов приходят с 18:30 до 22:30) и даст резерв на пики запуска.
      </p>
      <button
        onClick={() => setOpen(true)}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-500 px-5 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:bg-teal-400 hover:shadow-lg hover:shadow-teal-500/25 sm:w-auto"
      >
        <Sparkles className="h-4.5 w-4.5 h-5 w-5" />
        Показать рекомендацию
      </button>
      <RecommendationModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
