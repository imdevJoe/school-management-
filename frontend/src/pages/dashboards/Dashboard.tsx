import { useAuth } from '@/contexts/AuthContext';
import AdminDashboard from './AdminDashboard';
import AccountantDashboard from './AccountantDashboard';
import TeacherDashboard from './TeacherDashboard';

export default function Dashboard() {
  const { user } = useAuth();
  if (!user) return null;

  switch (user.role) {
    case 'admin':
      return <AdminDashboard />;
    case 'accountant':
      return <AccountantDashboard />;
    case 'teacher':
      return <TeacherDashboard />;
    default:
      return <AdminDashboard />;
  }
}
