import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import StatCard from '@/components/StatCard';
import { Users, UserCog, DollarSign, AlertCircle, ClipboardCheck } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [monthlyFees, setMonthlyFees] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any[]>([]);

  useEffect(() => {
    api.getAdminStats().then(setStats);
    api.getMonthlyFees().then(setMonthlyFees);
    api.getAttendanceTrend().then(setAttendance);
  }, []);

  if (!stats) return <div className="flex h-40 items-center justify-center text-muted-foreground">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Admin Dashboard</h2>
        <p className="text-sm text-muted-foreground">Overview of school operations</p>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Students" value={stats.totalStudents} icon={Users} variant="cream" />
        <StatCard title="Total Staff" value={stats.totalStaff} icon={UserCog} variant="peach" />
        <StatCard
          title="Fees Collected"
          value={`N${stats.feesCollected.toLocaleString()}`}
          icon={DollarSign}
          variant="coral"
          subtitle="This term"
        />
        <StatCard
          title="Outstanding Fees"
          value={`N${stats.outstandingFees.toLocaleString()}`}
          icon={AlertCircle}
          variant="rose"
        />
      </div>

      {/* Attendance summary */}
      <div className="rounded-lg border border-border bg-card p-4">
        <div className="flex items-center gap-2 mb-2">
          <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold text-foreground">Today's Attendance</h3>
        </div>
        <div className="flex gap-6 text-sm">
          <span className="text-success font-medium">Present: {stats.attendanceToday.present}</span>
          <span className="text-destructive font-medium">Absent: {stats.attendanceToday.absent}</span>
          <span className="text-muted-foreground">Total: {stats.attendanceToday.total}</span>
        </div>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-4 text-sm font-semibold text-foreground">Monthly Fee Collection</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyFees}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
              <XAxis dataKey="month" fontSize={12} />
              <YAxis fontSize={12} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip formatter={(v: number) => `N${v.toLocaleString()}`} />
              <Bar dataKey="collected" fill="hsl(342,60%,48%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-4 text-sm font-semibold text-foreground">Attendance Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={attendance}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
              <XAxis dataKey="date" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Line type="monotone" dataKey="present" stroke="hsl(142,71%,45%)" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="absent" stroke="hsl(0,72%,51%)" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
