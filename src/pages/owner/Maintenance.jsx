import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useComplaints } from '../../context/ComplaintContext';
import { Card, CardContent } from '../../components/common/Card';
import { Button, cn } from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { AlertTriangle, UserCircle, Wrench, CheckCircle2, ChevronRight, ChevronLeft, ArrowRight } from 'lucide-react';

export default function Maintenance() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { complaints, updateComplaintStatus } = useComplaints();

  const columns = [
    { id: 'New', title: 'New Requests', icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
    { id: 'Assigned', title: 'Assigned', icon: UserCircle, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
    { id: 'In Progress', title: 'In Progress', icon: Wrench, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
    { id: 'Completed', title: 'Completed', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' }
  ];

  const handleStatusChange = (id, newStatus, title) => {
    updateComplaintStatus(id, newStatus);
    toast({
      title: 'Status Updated',
      message: `"${title}" moved to ${newStatus}.`,
      type: 'success'
    });
  };

  const getPriorityBadge = (priority) => {
    if (priority === 'High') return <span className="bg-red-100 text-red-800 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">High</span>;
    if (priority === 'Medium') return <span className="bg-orange-100 text-orange-800 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">Med</span>;
    return <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">Low</span>;
  };

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-12 overflow-x-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Maintenance Board</h2>
          <p className="text-secondary mt-1">Kanban workflow for active maintenance issues.</p>
        </div>
        <Button variant="outline" className="gap-2 shrink-0" onClick={() => navigate('/owner/complaints')}>
          View as List <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-6 snap-x">
        {columns.map(column => {
          const columnTasks = complaints.filter(c => c.status === column.id);
          const Icon = column.icon;
          
          return (
            <div key={column.id} className="min-w-[320px] w-[320px] shrink-0 snap-start flex flex-col h-[calc(100vh-220px)]">
              {/* Column Header */}
              <div className={cn("px-4 py-3 rounded-t-xl border-t border-x flex items-center justify-between", column.bg, column.border)}>
                <div className="flex items-center gap-2">
                  <Icon className={cn("h-4 w-4", column.color)} />
                  <h3 className={cn("font-bold text-sm uppercase tracking-wider", column.color)}>{column.title}</h3>
                </div>
                <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full bg-white shadow-sm", column.color)}>
                  {columnTasks.length}
                </span>
              </div>
              
              {/* Column Body */}
              <div className="flex-1 bg-background/50 border-x border-b border-border rounded-b-xl p-3 overflow-y-auto space-y-3 shadow-inner">
                {columnTasks.length > 0 ? (
                  columnTasks.map(task => (
                    <Card key={task.id} className="shadow-sm hover:shadow-md transition-shadow border-l-4 border-l-border cursor-grab active:cursor-grabbing">
                      <CardContent className="p-4 flex flex-col gap-3">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-semibold text-foreground text-sm leading-tight">{task.title}</h4>
                          {getPriorityBadge(task.priority)}
                        </div>
                        
                        <div className="text-xs text-secondary space-y-1">
                          <p className="flex justify-between"><span className="font-medium">Unit:</span> {task.unit} ({task.property})</p>
                          <p className="flex justify-between"><span className="font-medium">Tenant:</span> {task.tenantName}</p>
                          {task.worker && (
                            <p className="flex justify-between pt-1 border-t border-border mt-1"><span className="font-medium text-primary">Worker:</span> {task.worker}</p>
                          )}
                        </div>
                        
                        {/* Status Action Buttons */}
                        <div className="flex gap-2 mt-1">
                          {column.id === 'New' && (
                            <Button size="sm" variant="outline" className="w-full text-xs h-7 px-2 bg-white" onClick={() => navigate('/owner/complaints')}>
                              Assign Worker
                            </Button>
                          )}
                          {column.id === 'Assigned' && (
                            <>
                              <Button size="sm" variant="ghost" className="flex-1 text-xs h-7 px-1 text-secondary" onClick={() => handleStatusChange(task.id, 'New', task.title)}>
                                <ChevronLeft className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="outline" className="flex-[3] text-xs h-7 px-2 bg-white border-purple-200 text-purple-700 hover:bg-purple-50" onClick={() => handleStatusChange(task.id, 'In Progress', task.title)}>
                                Start Work <ChevronRight className="h-3 w-3 ml-1" />
                              </Button>
                            </>
                          )}
                          {column.id === 'In Progress' && (
                            <>
                              <Button size="sm" variant="ghost" className="flex-1 text-xs h-7 px-1 text-secondary" onClick={() => handleStatusChange(task.id, 'Assigned', task.title)}>
                                <ChevronLeft className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="outline" className="flex-[3] text-xs h-7 px-2 bg-white border-green-200 text-green-700 hover:bg-green-50" onClick={() => handleStatusChange(task.id, 'Completed', task.title)}>
                                Complete <CheckCircle2 className="h-3 w-3 ml-1" />
                              </Button>
                            </>
                          )}
                          {column.id === 'Completed' && (
                            <Button size="sm" variant="ghost" className="w-full text-xs h-7 px-2 text-secondary" onClick={() => handleStatusChange(task.id, 'In Progress', task.title)}>
                              <ChevronLeft className="h-3 w-3 mr-1" /> Reopen Issue
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="h-24 border-2 border-dashed border-border rounded-lg flex items-center justify-center text-xs font-medium text-secondary/60">
                    No tasks
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
