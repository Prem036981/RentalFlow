import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useComplaints } from '../../context/ComplaintContext';
import { Card, CardContent } from '../../components/common/Card';
import { Button, cn } from '../../components/common/Button';
import { mockNotifications } from '../../data/notifications';
import { Wrench, CheckCircle2, ChevronRight, AlertTriangle, UserCircle, Bell } from 'lucide-react';

export default function WorkerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { complaints } = useComplaints();

  // Filter tasks assigned to this specific worker
  const myTasks = useMemo(() => {
    return complaints.filter(c => c.worker === user?.name);
  }, [complaints, user]);

  const stats = useMemo(() => {
    const assigned = myTasks.filter(t => t.status === 'Assigned').length;
    const inProgress = myTasks.filter(t => t.status === 'In Progress').length;
    const completed = myTasks.filter(t => t.status === 'Completed').length;
    return { assigned, inProgress, completed };
  }, [myTasks]);

  const urgentTasks = useMemo(() => {
    return myTasks.filter(t => t.status !== 'Completed' && t.priority === 'High').slice(0, 3);
  }, [myTasks]);

  const recentNotifications = mockNotifications.filter(n => n.type === 'maintenance').slice(0, 4);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Greeting */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2 border-b border-border">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Welcome back, {user?.name.split(' ')[0]}</h2>
          <p className="text-secondary mt-1">Here is your maintenance schedule for today.</p>
        </div>
      </div>

      {/* Task Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-blue-900 uppercase tracking-wider mb-1">New / Assigned</p>
              <h3 className="text-3xl font-bold text-blue-900">{stats.assigned}</h3>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <UserCircle className="h-8 w-8 text-blue-700" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-purple-900 uppercase tracking-wider mb-1">In Progress</p>
              <h3 className="text-3xl font-bold text-purple-900">{stats.inProgress}</h3>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <Wrench className="h-8 w-8 text-purple-700" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-green-900 uppercase tracking-wider mb-1">Completed</p>
              <h3 className="text-3xl font-bold text-green-900">{stats.completed}</h3>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle2 className="h-8 w-8 text-green-700" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Urgent/Active Tasks */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-500" /> Urgent Tasks
            </h3>
            <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10" onClick={() => navigate('/worker/tasks')}>
              View All Tasks
            </Button>
          </div>
          
          <div className="space-y-4">
            {urgentTasks.length > 0 ? (
              urgentTasks.map(task => (
                <Card key={task.id} className="border-l-4 border-l-red-500 hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate(`/worker/tasks/${task.id}`)}>
                  <CardContent className="p-5">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="font-bold text-foreground">{task.title}</h4>
                        <p className="text-sm text-secondary mt-1 flex items-center gap-1.5">
                          Unit {task.unit} • {task.property}
                        </p>
                      </div>
                      <span className={cn(
                        "text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider",
                        task.status === 'Assigned' ? "bg-blue-100 text-blue-800" : "bg-purple-100 text-purple-800"
                      )}>
                        {task.status}
                      </span>
                    </div>
                    <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
                      <span className="text-xs font-medium text-secondary bg-background px-2 py-1 rounded">
                        {task.category}
                      </span>
                      <Button variant="ghost" size="sm" className="h-8 text-primary">
                        Open Details <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="bg-background/50 border-dashed border-2">
                <CardContent className="p-8 text-center text-secondary">
                  <CheckCircle2 className="h-8 w-8 mx-auto mb-3 opacity-20" />
                  <p className="font-medium">No urgent tasks right now!</p>
                  <p className="text-sm mt-1">Check your assigned tasks list for standard maintenance work.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Activity / Notifications */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-foreground">Recent Activity</h3>
            <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10" onClick={() => navigate('/worker/notifications')}>
              All <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <Card>
            <CardContent className="p-0 divide-y divide-border">
              {recentNotifications.map(note => (
                <div key={note.id} className="p-4 hover:bg-background/50 transition-colors">
                  <div className="flex gap-3">
                    <div className="bg-orange-100 p-2 rounded-full shrink-0">
                      <Bell className="h-4 w-4 text-orange-700" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">{note.title}</h4>
                      <p className="text-xs text-secondary mt-1">{note.message}</p>
                      <span className="text-[10px] font-medium text-secondary/70 mt-2 block uppercase tracking-wider">{note.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
