import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { mockTenants } from '../../data/tenants';
import { Card, CardContent } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { CheckCircle2, AlertTriangle, CreditCard, Clock, FileText, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Rent() {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  // Local state to simulate paying rent
  const [tenant, setTenant] = useState(() => {
    return mockTenants.find(t => t.name === user?.name) || mockTenants[0];
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayRent = () => {
    setIsProcessing(true);
    // Simulate network request
    setTimeout(() => {
      setTenant(prev => ({ ...prev, rentStatus: 'Paid' }));
      setIsProcessing(false);
      toast({
        title: 'Payment Successful',
        message: `₹${tenant.rent.toLocaleString('en-IN')} paid for ${tenant.property} Unit ${tenant.unit}.`,
        type: 'success'
      });
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="border-b border-border pb-4">
        <h2 className="text-2xl font-bold text-foreground">My Rent</h2>
        <p className="text-secondary mt-1">View current rent details and payment options.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className={`border-2 ${tenant.rentStatus === 'Paid' ? 'border-green-200' : 'border-orange-200'}`}>
          <CardContent className="p-8 space-y-8">
            <div className="text-center space-y-2">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary">Amount Due</h3>
              <div className="text-5xl font-bold text-foreground">
                ₹{tenant.rent.toLocaleString('en-IN')}
              </div>
              <p className="text-sm font-medium text-secondary">for the current month</p>
            </div>

            <div className="bg-background rounded-lg p-4 space-y-3 text-sm border border-border">
              <div className="flex justify-between items-center">
                <span className="text-secondary">Property</span>
                <span className="font-semibold">{tenant.property}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary">Unit</span>
                <span className="font-semibold">{tenant.unit}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary">Due Date</span>
                <span className="font-semibold text-foreground flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-secondary" /> {tenant.dueDate}
                </span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-border">
                <span className="text-secondary">Status</span>
                {tenant.rentStatus === 'Paid' ? (
                  <span className="font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-full text-xs uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" /> Paid
                  </span>
                ) : (
                  <span className="font-bold text-orange-700 bg-orange-50 px-2.5 py-1 rounded-full text-xs uppercase tracking-wider flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" /> Pending
                  </span>
                )}
              </div>
            </div>

            {tenant.rentStatus !== 'Paid' && (
              <Button 
                className="w-full text-lg h-12 font-bold gap-2 bg-orange-600 hover:bg-orange-700 text-white" 
                onClick={handlePayRent}
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : (
                  <><CreditCard className="h-5 w-5" /> Pay ₹{tenant.rent.toLocaleString('en-IN')} Now</>
                )}
              </Button>
            )}
            
            {tenant.rentStatus === 'Paid' && (
              <Button variant="outline" className="w-full text-green-700 border-green-200 hover:bg-green-50">
                <FileText className="h-4 w-4 mr-2" /> Download Receipt
              </Button>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Payment Methods</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-background">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded">
                      <CreditCard className="h-4 w-4 text-blue-700" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">UPI AutoPay</p>
                      <p className="text-xs text-secondary">Active • ending in @okaxis</p>
                    </div>
                  </div>
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                </div>
                <div className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-background/50 cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="bg-gray-100 p-2 rounded">
                      <CreditCard className="h-4 w-4 text-gray-700" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Add Credit/Debit Card</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="cursor-pointer hover:shadow-md transition-shadow border-primary/20" onClick={() => navigate('/tenant/payments')}>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-foreground">Payment History</h3>
                <p className="text-sm text-secondary mt-1">View all past rent receipts.</p>
              </div>
              <div className="bg-primary/10 p-2 rounded-full">
                <ArrowRight className="h-5 w-5 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
