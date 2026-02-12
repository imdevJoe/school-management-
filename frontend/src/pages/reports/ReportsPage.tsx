import { useAuth } from '@/contexts/AuthContext';
import { BarChart3, FileText } from 'lucide-react';

const adminReports = [
  { title: 'Fee Collection Report', description: 'Total fees collected per term/month' },
  { title: 'Outstanding Fees Report', description: 'Students with pending balances' },
  { title: 'Attendance Report', description: 'Daily/weekly attendance summary' },
  { title: 'Class Performance Report', description: 'Academic performance by class' },
];

const accountantReports = [
  { title: 'Fee Collection Report', description: 'Total fees collected per term/month' },
  { title: 'Outstanding Fees Report', description: 'Students with pending balances' },
];

const teacherReports = [
  { title: 'Class Attendance Report', description: 'Attendance for your assigned classes' },
  { title: 'Performance List', description: 'Student scores and rankings' },
];

export default function ReportsPage() {
  const { user } = useAuth();
  const reports = user?.role === 'admin' ? adminReports : user?.role === 'accountant' ? accountantReports : teacherReports;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Reports</h2>
        <p className="text-sm text-muted-foreground">Generate and export reports</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {reports.map(r => (
          <button key={r.title} className="rounded-lg border border-border bg-card p-5 text-left hover:bg-muted/50 transition-colors">
            <div className="flex items-start gap-3">
              <div className="rounded-md bg-muted p-2">
                <FileText className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{r.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{r.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
