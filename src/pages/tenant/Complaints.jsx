import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useComplaints } from '../../context/ComplaintContext';
import { Card, CardContent } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Plus, MessageSquare, Wrench, CheckCircle2, ChevronRight, AlertTriangle, UserCircle } from 'lucide-react';

export default function TenantComplaints() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { complaints } = useComplaints();

  const myComplaints = useMemo(() => {
    return complaints.filter(c => c.tenantName === user?.name);
  }, [complaints, user]);

  const getStatusBadge = (status) => {
    switch(status) {
      case 'New': return <span className="text-orange-600 bg-orange-100/50 border border-orange-200 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5"><AlertTriangle className="h-3 w-3" /> Reported</span>;
      case 'Assigned': return <span className="text-blue-600 bg-blue-100/50 border border-blue-200 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5"><UserCircle className="h-3 w-3" /> Scheduled</span>;
      case 'In Progress': return <span className="text-purple-600 bg-purple-100/50 border border-purple-200 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5"><Wrench className="h-3 w-3" /> Fixing Now</span>;
      case 'Completed': return <span className="text-green-600 bg-green-100/50 border border-green-200 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5"><CheckCircle2 className="h-3 w-3" /> Resolved</span>;
      default: return <span className="text-secondary bg-background border border-border text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">{status}</span>;
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Complaints</h2>
          <p className="text-secondary mt-1">Track your maintenance and service requests.</p>
        </div>
        <Button className="gap-2" onClick={() => navigate('/tenant/complaints/new')}>
          <Plus className="h-5 w-5" /> File New Issue
        </Button>
      </div>

      <div className="space-y-4">
        {myComplaints.length > 0 ? (
          myComplaints.map(complaint => (
            <Card key={complaint.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-lg text-foreground">{complaint.title}</h3>
                      {getStatusBadge(complaint.status)}
                    </div>
                    <p className="text-sm text-foreground mb-4">{complaint.description}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-secondary">
                      <span className="bg-background border border-border px-2 py-1 rounded">Category: {complaint.category}</span>
                      <span>Reported: {complaint.date}</span>
                      {complaint.worker && complaint.status !== 'Completed' && (
                        <span className="text-primary flex items-center gap-1">
                          <Wrench className="h-3 w-3" /> Worker assigned: {complaint.worker}
                        </span>
                      )}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 shrink-0 self-start sm:self-center mt-2 sm:mt-0">
                    View Details <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="py-16 text-center border-2 border-dashed border-border rounded-xl bg-background/50">
            <MessageSquare className="h-12 w-12 mx-auto text-secondary/30 mb-4" />
            <h3 className="text-lg font-bold text-foreground">No complaints filed</h3>
            <p className="text-sm text-secondary mt-1 max-w-md mx-auto">
              Everything seems to be working fine. If you experience any issues in your unit, you can report them here.
            </p>
            <Button variant="outline" className="mt-6" onClick={() => navigate('/tenant/complaints/new')}>
              File an Issue
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
