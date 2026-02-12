import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Loader2, Search } from 'lucide-react';
import { mockStudents, mockPayments } from '@/lib/mock-data';

export default function RecordPayment() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const searchResults = searchQuery.length >= 2
    ? mockStudents.filter(s => s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || s.studentId.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const studentPayment = selectedStudent
    ? mockPayments.find(p => p.studentId === selectedStudent.id)
    : null;

  const totalFees = studentPayment?.totalFees || 75000;
  const amountPaid = studentPayment?.amountPaid || 0;
  const balance = totalFees - amountPaid;

  const handleConfirm = async () => {
    if (!amount || !method) {
      toast({ title: 'Please fill all fields', variant: 'destructive' });
      return;
    }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1000));
    setSubmitting(false);
    setConfirmed(true);
    toast({ title: 'Payment recorded successfully' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate('/fees')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Record Payment</h2>
          <p className="text-sm text-muted-foreground">Search for a student and record their payment</p>
        </div>
      </div>

      <div className="max-w-lg space-y-4">
        {/* Search */}
        {!selectedStudent && (
          <div className="space-y-2">
            <Label>Search Student</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search by name or ID..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-9" />
            </div>
            {searchResults.length > 0 && (
              <div className="rounded-md border border-border bg-card">
                {searchResults.map(s => (
                  <button key={s.id} className="w-full px-4 py-2 text-left text-sm hover:bg-muted transition-colors" onClick={() => { setSelectedStudent(s); setSearchQuery(''); }}>
                    <span className="font-medium text-foreground">{s.fullName}</span>
                    <span className="ml-2 text-muted-foreground">{s.studentId} - {s.className}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Student info */}
        {selectedStudent && (
          <div className="rounded-lg border border-border bg-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">{selectedStudent.fullName}</h3>
              {!confirmed && <Button variant="ghost" size="sm" onClick={() => { setSelectedStudent(null); setConfirmed(false); }}>Change</Button>}
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm">
              <div><p className="text-muted-foreground">Total Fees</p><p className="font-medium text-foreground">N{totalFees.toLocaleString()}</p></div>
              <div><p className="text-muted-foreground">Paid</p><p className="font-medium text-success">N{amountPaid.toLocaleString()}</p></div>
              <div><p className="text-muted-foreground">Balance</p><p className="font-medium text-destructive">N{balance.toLocaleString()}</p></div>
            </div>

            {!confirmed && (
              <div className="space-y-3 pt-2 border-t border-border">
                <div className="space-y-2">
                  <Label>Payment Amount</Label>
                  <Input type="number" placeholder="Enter amount" value={amount} onChange={e => setAmount(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Payment Method</Label>
                  <Select value={method} onValueChange={setMethod}>
                    <SelectTrigger><SelectValue placeholder="Select method" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cash">Cash</SelectItem>
                      <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                      <SelectItem value="POS">POS</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleConfirm} disabled={submitting} className="w-full">
                  {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Confirm Payment
                </Button>
              </div>
            )}

            {confirmed && (
              <div className="rounded-md bg-success/10 p-3 text-sm text-success border border-success/20">
                Payment recorded and locked. All fields are now disabled.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
