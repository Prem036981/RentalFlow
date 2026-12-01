import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockTenants } from '../../data/tenants';
import { mockProperties } from '../../data/properties';
import { mockPayments } from '../../data/payments';
import { mockUtilities } from '../../data/utilities';
import { mockComplaints } from '../../data/complaints';
import { useToast } from '../../context/ToastContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/common/Card';
import { Button, cn } from '../../components/common/Button';
import { 
  ArrowLeft, Phone, Mail, Building2, MapPin, Calendar, 
  IndianRupee, Wrench, FileText, CheckCircle2, Clock 
} from 'lucide-react';

export default function TenantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const tenant = mockTenants.find(t => t.id === id);
  
  if (!tenant) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">Tenant Not Found</h2>
        <p className="text-secondary mb-6">The tenant you are looking for does not exist.</p>
        <Button onClick={() => navigate('/owner/tenants')}>Back to Tenants</Button>
      </div>
    );
  }

  const property = mockProperties.find(p => p.id === tenant.propertyId);
  const tenantPayments = mockPayments.filter(p => p.tenantId === tenant.id);
  // Match utility and complaint by tenant name for now as mock data doesn't use tenantId universally
  const tenantUtilities = mockUtilities.filter(u => u.tenantName === tenant.name);
  const tenantComplaints = mockComplaints.filter(c => c.tenantName === tenant.name);
  const activeComplaints = tenantComplaints.filter(c => c.status !== 'Completed');

  const handleRemind = () => {
    toast({
      title: 'Reminder Sent',
      message: `Rent reminder sent to ${tenant.name}.`,
      type: 'success'
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-border pb-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/owner/tenants')} className="shrink-0 -ml-2">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-foreground">{tenant.name}</h2>
          <p className="text-sm font-medium text-secondary flex items-center gap-2">
            <Building2 className="h-4 w-4" /> {tenant.property} • Unit {tenant.unit}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Profile & Property Details */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              <div className="flex items-center gap-3 text-sm">
                <div className="h-8 w-8 rounded-full bg-background flex items-center justify-center text-secondary border border-border">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-secondary font-medium uppercase tracking-wider">Phone</p>
                  <p className="font-medium text-foreground">{tenant.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="h-8 w-8 rounded-full bg-background flex items-center justify-center text-secondary border border-border">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-secondary font-medium uppercase tracking-wider">Email</p>
                  <p className="font-medium text-foreground">{tenant.email}</p>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-2 gap-2">
                <Mail className="h-4 w-4" /> Message Tenant
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Lease & Property</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-sm text-secondary">Property</span>
                <span className="text-sm font-medium text-foreground">{tenant.property}</span>
              </div>
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-sm text-secondary">Unit</span>
                <span className="text-sm font-medium text-foreground">{tenant.unit}</span>
              </div>
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-sm text-secondary">Location</span>
                <span className="text-xs font-medium text-foreground max-w-[150px] text-right truncate">
                  {property?.location || 'N/A'}
                </span>
              </div>
              <Button variant="outline" className="w-full gap-2 mt-2" onClick={() => navigate(`/owner/properties/${tenant.propertyId}/units`)}>
                <MapPin className="h-4 w-4" /> View on Building Map
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Middle & Right Columns */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Financial Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className={cn(
              "border-t-4", 
              tenant.paymentStatus === 'Paid' ? "border-t-green-500" : "border-t-red-500"
            )}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <p className="text-sm font-semibold text-secondary uppercase tracking-wider">Current Rent</p>
                  <span className={cn(
                    "px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider",
                    tenant.paymentStatus === 'Paid' ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                  )}>
                    {tenant.paymentStatus}
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-foreground mb-1">
                  ₹{tenant.rent.toLocaleString('en-IN')}
                </h3>
                <p className="text-sm font-medium text-secondary mb-6">Due on 05 Oct 2026</p>
                
                {tenant.paymentStatus !== 'Paid' ? (
                  <Button className="w-full gap-2" onClick={handleRemind}>
                    <Clock className="h-4 w-4" /> Send Reminder
                  </Button>
                ) : (
                  <Button variant="outline" className="w-full text-green-700 border-green-200 bg-green-50/50 hover:bg-green-100">
                    <CheckCircle2 className="h-4 w-4 mr-2" /> Mark as Unpaid
                  </Button>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 h-full flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <p className="text-sm font-semibold text-secondary uppercase tracking-wider">Utility Dues</p>
                  <FileText className="h-5 w-5 text-secondary" />
                </div>
                {tenantUtilities.length > 0 ? (
                  <>
                    <h3 className="text-3xl font-bold text-foreground mb-1">
                      ₹{tenantUtilities.filter(u => u.status !== 'Paid').reduce((acc, u) => acc + u.total, 0).toLocaleString('en-IN')}
                    </h3>
                    <p className="text-sm font-medium text-secondary mb-6">Pending utilities</p>
                    <Button variant="outline" className="w-full mt-auto" onClick={() => navigate('/owner/utilities')}>View Bills</Button>
                  </>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <CheckCircle2 className="h-8 w-8 text-green-500 mb-2 opacity-50" />
                    <p className="text-sm text-secondary">No pending utility bills.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Active Issues Alert */}
          {activeComplaints.length > 0 && (
            <Card className="bg-orange-50 border-orange-200">
              <CardContent className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="bg-orange-100 p-2 rounded-full">
                    <Wrench className="h-5 w-5 text-orange-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-orange-900">Active Maintenance Issue</h4>
                    <p className="text-sm text-orange-800 mt-0.5">
                      {activeComplaints[0].title} — <span className="uppercase text-xs font-bold bg-orange-200 px-2 py-0.5 rounded ml-1">{activeComplaints[0].status}</span>
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="bg-white border-orange-300 text-orange-800 hover:bg-orange-100 shrink-0" onClick={() => navigate('/owner/complaints')}>
                  View Issue
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Payment History Table */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Recent Payments</CardTitle>
              <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10" onClick={() => navigate('/owner/payments')}>View All</Button>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-background/30 border-y border-border">
                    <th className="px-6 py-3 text-xs font-semibold text-secondary uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-xs font-semibold text-secondary uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-3 text-xs font-semibold text-secondary uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {tenantPayments.length > 0 ? (
                    tenantPayments.map(payment => (
                      <tr key={payment.id} className="hover:bg-background/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-secondary" />
                            <span className="text-sm font-medium text-foreground">{payment.dueDate}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-foreground">
                          ₹{payment.amount.toLocaleString('en-IN')}
                        </td>
                        <td className="px-6 py-4">
                          <span className={cn(
                            "px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                            payment.status === 'Paid' ? "bg-green-100 text-green-800" :
                            payment.status === 'Pending' ? "bg-orange-100 text-orange-800" : "bg-red-100 text-red-800"
                          )}>
                            {payment.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="px-6 py-8 text-center text-secondary text-sm">
                        No payment records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
}
