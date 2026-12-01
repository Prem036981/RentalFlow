import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useComplaints } from '../../context/ComplaintContext';
import { Card, CardContent } from '../../components/common/Card';
import { Button, cn } from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { ArrowLeft, Building2, UserCircle, Wrench, CheckCircle2, Clock, MapPin, Calendar, Camera } from 'lucide-react';

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { complaints, updateComplaintStatus } = useComplaints();

  const task = complaints.find(c => c.id === id);

  if (!task) {
    return (
      <div className="text-center py-24">
        <h2 className="text-xl font-bold text-foreground mb-2">Task Not Found</h2>
        <Button onClick={() => navigate('/worker/tasks')}>Back to Tasks</Button>
      </div>
    );
  }

  const handleUpdateStatus = (newStatus) => {
    updateComplaintStatus(task.id, newStatus);
    toast({
      title: 'Task Updated',
      message: `Task status changed to ${newStatus}.`,
      type: 'success'
    });
    // Optional: go back to list if completed
    if (newStatus === 'Completed') {
      setTimeout(() => navigate('/worker/tasks'), 1500);
    }
  };

  const getPriorityBadge = (priority) => {
    if (priority === 'High') return <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">High Priority</span>;
    if (priority === 'Medium') return <span className="bg-orange-100 text-orange-800 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">Medium Priority</span>;
    return <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">Low Priority</span>;
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="flex items-center gap-4 border-b border-border pb-4">
        <Button variant="ghost" size="sm" className="px-2" onClick={() => navigate('/worker/tasks')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-2xl font-bold text-foreground">{task.title}</h2>
            {getPriorityBadge(task.priority)}
          </div>
          <p className="text-secondary flex items-center gap-2">
            <Calendar className="h-4 w-4" /> Reported on {task.date}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary mb-4">Issue Description</h3>
              <p className="text-foreground leading-relaxed">
                {task.description}
              </p>
              
              {/* Media placeholder since mock data doesn't explicitly have images, but prompt mentions to show if supported */}
              <div className="mt-6 p-8 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center text-secondary/50 bg-background/30">
                <Camera className="h-8 w-8 mb-2" />
                <p className="text-sm font-medium">No media attached to this request</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary mb-4">Update Status</h3>
              
              <div className="flex gap-4">
                {task.status === 'Assigned' && (
                  <Button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white gap-2" onClick={() => handleUpdateStatus('In Progress')}>
                    <Wrench className="h-4 w-4" /> Start Work
                  </Button>
                )}
                {task.status === 'In Progress' && (
                  <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white gap-2" onClick={() => handleUpdateStatus('Completed')}>
                    <CheckCircle2 className="h-4 w-4" /> Mark as Completed
                  </Button>
                )}
                {task.status === 'Completed' && (
                  <div className="flex-1 bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg flex items-center justify-center gap-2 font-bold">
                    <CheckCircle2 className="h-5 w-5" /> Task Completed Successfully
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-3">Location</h3>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{task.property}</p>
                    <p className="text-secondary text-sm">Unit {task.unit}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-3">Tenant</h3>
                <div className="flex items-center gap-3">
                  <div className="bg-orange-100 p-2 rounded-full shrink-0">
                    <UserCircle className="h-5 w-5 text-orange-700" />
                  </div>
                  <p className="font-medium text-foreground">{task.tenantName}</p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-3">Category</h3>
                <span className="bg-background border border-border px-3 py-1 rounded text-sm font-medium text-foreground">
                  {task.category}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
