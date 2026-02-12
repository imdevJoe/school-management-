import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import StatCard from '@/components/StatCard';
import { DollarSign, AlertCircle, Receipt, TrendingUp } from 'lucide-react';

export default function AccountantDashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    api.getAccountantStats().then(setStats);
  }, []);

  if (!stats) return <div className="flex h-40 items-center justify-center text-muted-foreground">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Accountant Dashboard</h2>
        <p className="text-sm text-muted-foreground">Financial overview</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Fees Today" value={`N${stats.feesToday.toLocaleString()}`} icon={DollarSign} variant="cream" />
        <StatCard title="Total Collected" value={`N${stats.totalCollected.toLocaleString()}`} icon={TrendingUp} variant="peach" subtitle="This term" />
        <StatCard title="Outstanding" value={`N${stats.outstandingFees.toLocaleString()}`} icon={AlertCircle} variant="coral" />
        <StatCard title="Payments Today" value={stats.paymentsToday} icon={Receipt} variant="rose" />
      </div>
    </div>
  );
}
