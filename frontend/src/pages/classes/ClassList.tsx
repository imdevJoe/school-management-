import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { ClassInfo } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';

export default function ClassList() {
  const [classes, setClasses] = useState<ClassInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getClasses().then(c => { setClasses(c); setLoading(false); });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Classes</h2>
          <p className="text-sm text-muted-foreground">{classes.length} classes</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create Class
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <p className="text-muted-foreground col-span-full text-center py-8">Loading...</p>
        ) : (
          classes.map(c => (
            <div key={c.id} className="rounded-lg border border-border bg-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">{c.name}</h3>
                <Badge variant="secondary">{c.totalStudents} students</Badge>
              </div>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Teacher: {c.teacherName || 'Unassigned'}</p>
                <p>Fees: N{c.fees.toLocaleString()}</p>
              </div>
              <div className="flex flex-wrap gap-1">
                {c.subjects.map(s => (
                  <Badge key={s} variant="outline" className="text-xs">{s}</Badge>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
