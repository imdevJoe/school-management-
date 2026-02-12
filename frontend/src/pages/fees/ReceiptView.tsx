import { useParams, useNavigate } from 'react-router-dom';
import { mockPayments, mockSchool } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Printer } from 'lucide-react';

export default function ReceiptView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const payment = mockPayments.find(p => p.id === id);

  if (!payment) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-muted-foreground">Receipt not found</p>
        <Button variant="outline" onClick={() => navigate('/fees')} className="mt-4">Go back</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate('/fees')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h2 className="text-2xl font-bold text-foreground">Receipt</h2>
      </div>

      <div className="mx-auto max-w-md rounded-lg border border-border bg-card p-6 space-y-6">
        {/* Header */}
        <div className="text-center border-b border-border pb-4">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
            <span className="text-lg font-bold text-primary-foreground">{mockSchool.name.charAt(0)}</span>
          </div>
          <h3 className="text-lg font-bold text-foreground">{mockSchool.name}</h3>
          <p className="text-xs text-muted-foreground">{mockSchool.address}</p>
          <p className="mt-2 text-sm font-medium text-foreground">PAYMENT RECEIPT</p>
        </div>

        {/* Details */}
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Receipt No:</span>
            <span className="font-medium text-foreground">{payment.receiptNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Student:</span>
            <span className="font-medium text-foreground">{payment.studentName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Class:</span>
            <span className="text-foreground">{payment.className}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Date:</span>
            <span className="text-foreground">{payment.paymentDate}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Method:</span>
            <span className="text-foreground">{payment.paymentMethod}</span>
          </div>
          <div className="border-t border-border pt-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Fees:</span>
              <span className="text-foreground">N{payment.totalFees.toLocaleString()}</span>
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-muted-foreground">Amount Paid:</span>
              <span className="font-bold text-foreground">N{payment.amountPaid.toLocaleString()}</span>
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-muted-foreground">Balance:</span>
              <span className={payment.balance > 0 ? 'font-medium text-destructive' : 'font-medium text-success'}>
                N{payment.balance.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <Button className="w-full gap-2" onClick={() => window.print()}>
          <Printer className="h-4 w-4" />
          Print Receipt
        </Button>
      </div>
    </div>
  );
}
