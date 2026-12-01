import React, { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { mockUtilities } from '../../data/utilities';
import { Card, CardContent } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { FileText, Droplets, Zap, Flame, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function TenantUtilities() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [utilities, setUtilities] = useState(() => {
    const flattened = [];
    mockUtilities.forEach(ub => {
      if (ub.tenantName !== user?.name) return;
      
      const baseData = {
        period: ub.month,
        dueDate: '10 ' + ub.month,
        status: ub.status,
      };

      if (ub.electricity > 0) flattened.push({ ...baseData, id: ub.id + '-elec', type: 'Electricity', amount: ub.electricity });
      if (ub.water > 0) flattened.push({ ...baseData, id: ub.id + '-water', type: 'Water', amount: ub.water });
      if (ub.other > 0) flattened.push({ ...baseData, id: ub.id + '-other', type: 'Other', amount: ub.other });
    });
    return flattened;
  });

  const handlePayBill = (id, amount) => {
    setUtilities(prev => prev.map(u => u.id === id ? { ...u, status: 'Paid' } : u));
    toast({
      title: 'Payment Successful',
      message: `₹${amount.toLocaleString('en-IN')} paid successfully.`,
      type: 'success'
    });
  };

  const getTypeIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'water': return <Droplets className="h-5 w-5 text-blue-500" />;
      case 'electricity': return <Zap className="h-5 w-5 text-yellow-500" />;
      case 'gas': return <Flame className="h-5 w-5 text-orange-500" />;
      default: return <FileText className="h-5 w-5 text-secondary" />;
    }
  };

  const totalPending = useMemo(() => 
    utilities.filter(u => u.status !== 'Paid').reduce((sum, u) => sum + u.amount, 0)
  , [utilities]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Bills</h2>
          <p className="text-secondary mt-1">Manage and pay your utility charges.</p>
        </div>
        {totalPending > 0 && (
          <div className="bg-orange-50 text-orange-800 px-4 py-2 rounded-lg font-bold flex items-center gap-2 border border-orange-200">
            <AlertTriangle className="h-4 w-4" /> Total Due: ₹{totalPending.toLocaleString('en-IN')}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {utilities.length > 0 ? (
          utilities.map(utility => (
            <Card key={utility.id} className={`border-l-4 ${utility.status === 'Paid' ? 'border-l-green-500 opacity-75' : 'border-l-orange-500 shadow-md'}`}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-background border border-border p-2.5 rounded-lg">
                      {getTypeIcon(utility.type)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-foreground leading-tight">{utility.type}</h3>
                      <p className="text-xs text-secondary font-medium">{utility.period}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block text-2xl font-bold text-foreground">₹{utility.amount.toLocaleString('en-IN')}</span>
                    {utility.status === 'Paid' ? (
                      <span className="text-xs font-bold text-green-700 uppercase tracking-wider flex items-center justify-end gap-1 mt-1">
                        <CheckCircle2 className="h-3 w-3" /> Paid
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-orange-700 uppercase tracking-wider flex items-center justify-end gap-1 mt-1">
                        Due: {utility.dueDate}
                      </span>
                    )}
                  </div>
                </div>

                {utility.status !== 'Paid' ? (
                  <Button className="w-full bg-foreground hover:bg-foreground/90" onClick={() => handlePayBill(utility.id, utility.amount)}>
                    Pay Bill Now
                  </Button>
                ) : (
                  <Button variant="outline" className="w-full text-secondary" disabled>
                    Payment Cleared
                  </Button>
                )}
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="col-span-full py-12 text-center bg-background border-2 border-dashed border-border rounded-xl">
            <FileText className="h-10 w-10 mx-auto text-secondary/30 mb-3" />
            <p className="font-medium text-foreground">No utility bills found</p>
            <p className="text-sm text-secondary mt-1">You do not have any bills assigned for this period.</p>
          </div>
        )}
      </div>
    </div>
  );
}
