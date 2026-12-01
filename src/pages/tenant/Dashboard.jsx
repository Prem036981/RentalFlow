import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { mockTenants } from '../../data/tenants';
import { mockUtilities } from '../../data/utilities';
import { useComplaints } from '../../context/ComplaintContext';
import { Card, CardContent } from '../../components/common/Card';
import { Button, cn } from '../../components/common/Button';
import { mockNotifications } from '../../data/notifications';
import { Building2, IndianRupee, Droplets, Wrench, ChevronRight, CheckCircle2, AlertTriangle, Bell, Clock } from 'lucide-react';

export default function TenantDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { complaints } = useComplaints();

  // Find tenant data based on logged in name
  const tenant = useMemo(() => mockTenants.find(t => t.name === user?.name) || mockTenants[0], [user]);
  
  // Find utility dues for this tenant
  const pendingUtilities = useMemo(() => {
    return mockUtilities.filter(u => u.tenantName === tenant.name && u.status === 'Pending');
  }, [tenant]);
  const utilityTotal = pendingUtilities.reduce((sum, u) => sum + u.total, 0);

  // Find active complaint
  const activeComplaint = useMemo(() => {
    return complaints.find(c => c.tenantName === tenant.name && c.status !== 'Completed');
  }, [complaints, tenant]);

  const recentNotifications = mockNotifications.slice(0, 3); // In a real app, filter by tenant ID

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Greeting */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-border">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Welcome home, {tenant.name.split(' ')[0]}</h2>
          <p className="text-secondary mt-1 flex items-center gap-2">
            <Building2 className="h-4 w-4" /> {tenant.property} — Unit {tenant.unit}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Action Area (Rent & Utilities) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Rent Status Card */}
          <Card className={cn(
            "overflow-hidden border-2 relative",
            tenant.rentStatus === 'Paid' ? "border-green-200" : "border-orange-200"
          )}>
            <div className={cn(
              "absolute top-0 left-0 w-2 h-full",
              tenant.rentStatus === 'Paid' ? "bg-green-500" : "bg-orange-500"
            )}></div>
            <CardContent className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-6">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary mb-2">Current Rent</h3>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-bold text-foreground">₹{tenant.rent.toLocaleString('en-IN')}</span>
                    <span className="text-sm font-medium text-secondary">/ month</span>
                  </div>
                  <p className="text-sm font-medium mt-3 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-secondary" /> Due on {tenant.dueDate}
                  </p>
                </div>
                
                <div className="flex flex-col items-start sm:items-end gap-4">
                  {tenant.rentStatus === 'Paid' ? (
                    <div className="flex items-center gap-2 text-green-700 bg-green-50 px-4 py-2 rounded-full font-bold">
                      <CheckCircle2 className="h-5 w-5" /> Rent Paid
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-orange-700 bg-orange-50 px-4 py-2 rounded-full font-bold">
                      <AlertTriangle className="h-5 w-5" /> Pending
                    </div>
                  )}
                  <Button 
                    variant={tenant.rentStatus === 'Paid' ? 'outline' : 'default'}
                    className={cn("w-full sm:w-auto", tenant.rentStatus !== 'Paid' && "bg-orange-600 hover:bg-orange-700 text-white")}
                    onClick={() => navigate('/tenant/rent')}
                  >
                    {tenant.rentStatus === 'Paid' ? 'View Receipt' : 'Pay Rent Now'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pending Utilities or All Clear */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pendingUtilities.length > 0 ? (
              <Card className="border border-blue-200 bg-blue-50/30">
                <CardContent className="p-5 flex flex-col justify-between h-full gap-4">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-900 mb-1 flex items-center gap-2">
                      <Droplets className="h-4 w-4" /> Pending Utilities
                    </h3>
                    <span className="text-2xl font-bold text-blue-950">₹{utilityTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <Button variant="outline" className="w-full bg-white text-blue-800 border-blue-200 hover:bg-blue-50" onClick={() => navigate('/tenant/utilities')}>
                    View Bills
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="border border-green-200 bg-green-50/30">
                <CardContent className="p-5 flex flex-col items-center justify-center text-center h-full gap-2">
                  <div className="bg-green-100 p-3 rounded-full mb-1">
                    <CheckCircle2 className="h-6 w-6 text-green-700" />
                  </div>
                  <h3 className="text-sm font-bold text-green-900">All Utilities Paid</h3>
                  <p className="text-xs text-green-700">You have no pending bills.</p>
                </CardContent>
              </Card>
            )}

            {activeComplaint ? (
              <Card className="border border-purple-200 bg-purple-50/30 cursor-pointer hover:bg-purple-50/60 transition-colors" onClick={() => navigate('/tenant/complaints')}>
                <CardContent className="p-5 h-full flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-900 mb-2 flex items-center gap-2">
                      <Wrench className="h-4 w-4" /> Active Issue
                    </h3>
                    <p className="font-bold text-foreground text-sm truncate">{activeComplaint.title}</p>
                    <span className="inline-block mt-2 text-[10px] font-bold bg-purple-200 text-purple-900 px-2 py-0.5 rounded uppercase tracking-wider">
                      Status: {activeComplaint.status}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border border-border cursor-pointer hover:bg-background/50 transition-colors" onClick={() => navigate('/tenant/complaints/new')}>
                <CardContent className="p-5 flex flex-col items-center justify-center text-center h-full gap-2 text-secondary hover:text-primary transition-colors">
                  <div className="bg-background p-3 rounded-full mb-1 border border-border">
                    <Wrench className="h-6 w-6" />
                  </div>
                  <h3 className="text-sm font-bold">Need Maintenance?</h3>
                  <p className="text-xs">File a new complaint here.</p>
                </CardContent>
              </Card>
            )}
          </div>

        </div>

        {/* Right Sidebar Area */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-5">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-foreground">Recent Activity</h3>
                <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 h-8 px-2" onClick={() => navigate('/tenant/notifications')}>
                  All
                </Button>
              </div>
              <div className="space-y-4">
                {recentNotifications.map(note => (
                  <div key={note.id} className="flex gap-3">
                    <div className="bg-background border border-border p-2 rounded-full shrink-0 h-min">
                      <Bell className="h-4 w-4 text-secondary" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground leading-tight mb-1">{note.title}</h4>
                      <p className="text-xs text-secondary line-clamp-2">{note.message}</p>
                      <span className="text-[10px] text-secondary/60 mt-1 block uppercase tracking-wider">{note.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <div className="bg-primary/5 rounded-xl p-5 border border-primary/10 text-center">
            <h3 className="text-sm font-bold text-primary mb-2">Need Help?</h3>
            <p className="text-xs text-secondary mb-4">Contact your property manager for urgent issues.</p>
            <Button variant="outline" className="w-full text-xs">Contact Manager</Button>
          </div>
        </div>

      </div>
    </div>
  );
}
