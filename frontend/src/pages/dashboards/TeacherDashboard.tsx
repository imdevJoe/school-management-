import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import StatCard from '@/components/StatCard';
import { School, Users, ClipboardCheck } from 'lucide-react';

export default function TeacherDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    if (user) api.getTeacherStats(user.id).then(setStats);
  }, [user]);

  if (!stats) return <div className="flex h-40 items-center justify-center text-muted-foreground">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Teacher Dashboard</h2>
        <p className="text-sm text-muted-foreground">Your classes and attendance</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Assigned Classes"
          value={stats.assignedClasses}
          icon={School}
          variant="cream"
          subtitle={stats.classNames.join(', ')}
        />
        <StatCard title="Total Students" value={stats.totalStudents} icon={Users} variant="peach" />
        <StatCard
          title="Attendance Today"
          value={stats.attendanceMarked ? 'Marked' : 'Pending'}
          icon={ClipboardCheck}
          variant="coral"
        />
      </div>
    </div>
  );
}
