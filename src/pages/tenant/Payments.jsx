import React, { useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { mockPayments } from '../../data/payments';
import { Card, CardContent } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { CheckCircle2, Clock, AlertCircle, FileText, Download } from 'lucide-react';

export default function TenantPayments() {
  const { user } = useAuth();
  
  const myPayments = useMemo(() => {
    return mockPayments.filter(p => p.tenantName === user?.name);
  }, [user]);

  const getStatusBadge = (status) => {
    if (status === 'Paid') return <span className="bg-green-100 text-green-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 w-max"><CheckCircle2 className="h-3 w-3" /> Paid</span>;
    if (status === 'Pending') return <span className="bg-orange-100 text-orange-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 w-max"><Clock className="h-3 w-3" /> Pending</span>;
    if (status === 'Overdue') return <span className="bg-red-100 text-red-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 w-max"><AlertCircle className="h-3 w-3" /> Overdue</span>;
    return null;
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div className="border-b border-border pb-4">
        <h2 className="text-2xl font-bold text-foreground">Payment History</h2>
        <p className="text-secondary mt-1">Review your past rent payments and receipts.</p>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-background/30 border-b border-border">
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Type & Period</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {myPayments.length > 0 ? (
                myPayments.map(payment => (
                  <tr key={payment.id} className="hover:bg-background/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-foreground">Rent Payment</div>
                      <div className="text-xs text-secondary mt-1 font-medium">{payment.dueDate.split(' ').slice(1).join(' ')}</div>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-foreground">
                      ₹{payment.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-secondary">
                      {payment.dueDate}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(payment.status)}
                      {payment.status === 'Paid' && (
                        <div className="text-xs text-secondary mt-1">On {payment.paymentDate}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {payment.status === 'Paid' ? (
                        <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                          <Download className="h-4 w-4" />
                        </Button>
                      ) : (
                        <span className="text-xs text-secondary italic">Not available</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-secondary">
                    <FileText className="h-8 w-8 mx-auto mb-3 opacity-20" />
                    <p className="text-sm font-medium text-foreground">No payment history found.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
