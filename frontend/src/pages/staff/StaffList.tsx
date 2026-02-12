import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Staff } from '@/lib/types';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Eye, Pencil } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function StaffList() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [staff, setStaff] = useState<Staff[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getStaff().then(s => { setStaff(s); setLoading(false); });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Staff</h2>
          <p className="text-sm text-muted-foreground">{staff.length} staff members</p>
        </div>
        {user?.role === 'admin' && (
          <Button onClick={() => navigate('/staff/add')} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Staff
          </Button>
        )}
      </div>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Name</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden sm:table-cell">Email</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Role</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">Loading...</td></tr>
            ) : (
              staff.map(s => (
                <tr key={s.id} className="bg-card hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{s.name}</td>
                  <td className="px-4 py-3 hidden sm:table-cell text-muted-foreground">{s.email}</td>
                  <td className="px-4 py-3">
                    <Badge variant="secondary" className="capitalize">{s.role}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge className={s.status === 'Active' ? 'bg-success text-success-foreground' : ''} variant={s.status === 'Active' ? 'default' : 'secondary'}>
                      {s.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="sm"><Pencil className="h-4 w-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
