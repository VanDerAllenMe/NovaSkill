import { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
  type ChartOptions,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { MONTHS, type MonthKey } from '@/data/report';
import PeriodSwitcher from '@/components/PeriodSwitcher';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
);

interface Props {
  selected: MonthKey;
  onSelect: (m: MonthKey) => void;
}

export default function FlowChart({ selected, onSelect }: Props) {
  const data = useMemo(() => {
    const radius = MONTHS.map((m) => (m.key === selected ? 7 : 4));
    return {
      labels: MONTHS.map((m) => m.label),
      datasets: [
        {
          label: 'Тёплые контакты / день',
          data: MONTHS.map((m) => m.warm),
          borderColor: '#2563eb',
          backgroundColor: 'rgba(37, 99, 235, 0.10)',
          fill: true,
          tension: 0.35,
          borderWidth: 2.5,
          pointRadius: radius,
          pointHoverRadius: 9,
          pointBackgroundColor: MONTHS.map((m) => (m.key === selected ? '#2563eb' : '#ffffff')),
          pointBorderColor: '#2563eb',
          pointBorderWidth: 2,
          yAxisID: 'y',
        },
        {
          label: 'Горячие заявки / день',
          data: MONTHS.map((m) => m.hot),
          borderColor: '#0d9488',
          backgroundColor: 'rgba(13, 148, 136, 0.10)',
          fill: true,
          tension: 0.35,
          borderWidth: 2.5,
          pointRadius: radius,
          pointHoverRadius: 9,
          pointBackgroundColor: MONTHS.map((m) => (m.key === selected ? '#0d9488' : '#ffffff')),
          pointBorderColor: '#0d9488',
          pointBorderWidth: 2,
          yAxisID: 'y1',
        },
      ],
    };
  }, [selected]);

  const options: ChartOptions<'line'> = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      onClick: (_e, elements) => {
        if (elements.length > 0) onSelect(MONTHS[elements[0].index].key);
      },
      plugins: {
        legend: {
          position: 'bottom',
          labels: { usePointStyle: true, boxWidth: 8, boxHeight: 8, font: { size: 12 } },
        },
        tooltip: {
          backgroundColor: 'rgba(15, 23, 42, 0.92)',
          padding: 12,
          cornerRadius: 10,
          titleFont: { size: 13, weight: 'bold' },
          bodyFont: { size: 12 },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 12 } } },
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(148, 163, 184, 0.18)' },
          ticks: { font: { size: 11 }, callback: (v) => `${v}` },
          title: { display: true, text: 'Тёплые', font: { size: 11 }, color: '#2563eb' },
        },
        y1: {
          beginAtZero: true,
          position: 'right',
          grid: { display: false },
          ticks: { font: { size: 11 } },
          title: { display: true, text: 'Горячие', font: { size: 11 }, color: '#0d9488' },
        },
      },
    }),
    [onSelect],
  );

  return (
    <section
      aria-label="Динамика потока"
      className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Динамика потока</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Тёплые контакты и горячие заявки в день · нажмите на точку, чтобы выбрать месяц
          </p>
        </div>
        <PeriodSwitcher value={selected} onChange={onSelect} />
      </div>

      <div className="mt-5 h-64 sm:h-80">
        <Line data={data} options={options} />
      </div>
    </section>
  );
}
