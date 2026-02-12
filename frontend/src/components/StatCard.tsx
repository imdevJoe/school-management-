import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  variant?: 'cream' | 'peach' | 'coral' | 'rose';
  subtitle?: string;
}

const variantClasses: Record<string, string> = {
  cream: 'stat-card-cream',
  peach: 'stat-card-peach',
  coral: 'stat-card-coral',
  rose: 'stat-card-rose',
};

export default function StatCard({ title, value, icon: Icon, variant = 'cream', subtitle }: StatCardProps) {
  return (
    <div className={cn('rounded-lg border border-border p-5', variantClasses[variant])}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-foreground/70">{title}</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-foreground/60">{subtitle}</p>}
        </div>
        <div className="rounded-md bg-foreground/10 p-2">
          <Icon className="h-5 w-5 text-foreground/70" />
        </div>
      </div>
    </div>
  );
}
