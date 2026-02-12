import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export default function SettingsPage() {
  const { school } = useAuth();
  const { toast } = useToast();
  const [schoolName, setSchoolName] = useState(school.name);
  const [academicTerm, setAcademicTerm] = useState(school.academicTerm);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    setSaving(false);
    toast({ title: 'Settings saved successfully' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Settings</h2>
        <p className="text-sm text-muted-foreground">School configuration</p>
      </div>

      <div className="max-w-lg space-y-6">
        <div className="rounded-lg border border-border bg-card p-5 space-y-4">
          <h3 className="font-semibold text-foreground">School Profile</h3>
          <div className="space-y-2">
            <Label>School Name</Label>
            <Input value={schoolName} onChange={e => setSchoolName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Academic Term</Label>
            <Input value={academicTerm} onChange={e => setAcademicTerm(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>School Logo</Label>
            <div className="flex h-20 w-20 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted text-xs text-muted-foreground">
              Upload
            </div>
          </div>
        </div>

        <Button onClick={handleSave} disabled={saving}>
          {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save Settings
        </Button>
      </div>
    </div>
  );
}
