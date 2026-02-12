import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { FeePayment } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Printer, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function FeesPage() {
  const navigate = useNavigate();
  const [payments, setPayments] = useState<FeePayment[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getPayments().then(p => { setPayments(p); setLoading(false); });
  }, []);

  const filtered = payments.filter(p =>
    p.studentName.toLowerCase().includes(search.toLowerCase()) ||
    p.receiptNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Fees</h2>
          <p className="text-sm text-muted-foreground">Payment records and balances</p>
        </div>
        <Button onClick={() => navigate('/fees/record')} className="gap-2">
          <DollarSign className="h-4 w-4" />
          Record Payment
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search by name or receipt..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
      </div>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Receipt</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Student</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden md:table-cell">Class</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Paid</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Balance</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden lg:table-cell">Method</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">Loading...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">No records found</td></tr>
            ) : (
              filtered.map(p => (
                <tr key={p.id} className="bg-card hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs">{p.receiptNumber}</td>
                  <td className="px-4 py-3 font-medium text-foreground">{p.studentName}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-muted-foreground">{p.className}</td>
                  <td className="px-4 py-3 text-right font-medium">N{p.amountPaid.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right">
                    <span className={p.balance > 0 ? 'text-destructive font-medium' : 'text-success font-medium'}>
                      N{p.balance.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell text-muted-foreground">{p.paymentMethod}</td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="sm" onClick={() => navigate(`/fees/receipt/${p.id}`)}>
                      <Printer className="h-4 w-4" />
                    </Button>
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
