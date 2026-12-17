import { useState } from 'react';
import Header from '@/components/Header';
import KpiCards from '@/components/KpiCards';
import FlowChart from '@/components/FlowChart';
import FunnelBlock from '@/components/FunnelBlock';
import StaffingBlock from '@/components/StaffingBlock';
import ConclusionBlock from '@/components/ConclusionBlock';
import type { MonthKey } from '@/data/report';

export default function App() {
  const [month, setMonth] = useState<MonthKey>('august');

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900">
      <main className="mx-auto max-w-6xl space-y-4 px-3 py-6 sm:space-y-6 sm:px-6 sm:py-10">
        <Header />
        <KpiCards month={month} />
        <FlowChart selected={month} onSelect={setMonth} />
        <FunnelBlock />
        <StaffingBlock />
        <ConclusionBlock />
      </main>
    </div>
  );
}
