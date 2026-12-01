import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useComplaints } from '../../context/ComplaintContext';
import { Card, CardContent } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Search, Filter, Wrench, ChevronRight, AlertTriangle, UserCircle, CheckCircle2, Clock } from 'lucide-react';

export default function Tasks() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { complaints } = useComplaints();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const myTasks = useMemo(() => {
    return complaints.filter(c => c.worker === user?.name);
  }, [complaints, user]);

  const filteredTasks = useMemo(() => {
    return myTasks.filter(c => {
      const searchMatch = 
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.unit.includes(searchTerm) ||
        c.property.toLowerCase().includes(searchTerm.toLowerCase());
      
      const statMatch = statusFilter === 'all' || c.status.toLowerCase() === statusFilter.toLowerCase();
      const priMatch = priorityFilter === 'all' || c.priority.toLowerCase() === priorityFilter.toLowerCase();
      
      return searchMatch && statMatch && priMatch;
    });
  }, [myTasks, searchTerm, statusFilter, priorityFilter]);

  const getPriorityBadge = (priority) => {
    if (priority === 'High') return <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">High</span>;
    if (priority === 'Medium') return <span className="bg-orange-100 text-orange-800 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">Medium</span>;
    return <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">Low</span>;
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Assigned': return <span className="text-blue-600 bg-blue-100/50 border border-blue-200 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5"><UserCircle className="h-3 w-3" /> Assigned</span>;
      case 'In Progress': return <span className="text-purple-600 bg-purple-100/50 border border-purple-200 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5"><Wrench className="h-3 w-3" /> In Progress</span>;
      case 'Completed': return <span className="text-green-600 bg-green-100/50 border border-green-200 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5"><CheckCircle2 className="h-3 w-3" /> Completed</span>;
      default: return <span className="text-secondary bg-background border border-border text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">{status}</span>;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Tasks</h2>
          <p className="text-secondary mt-1">Manage your assigned maintenance issues.</p>
        </div>
      </div>

      <Card>
        <div className="p-4 border-b border-border bg-background/50 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" />
            <input 
              type="text" 
              placeholder="Search tasks, properties, units..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-shadow"
            />
          </div>
          <div className="flex gap-4">
            <select 
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full md:w-auto px-4 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-shadow cursor-pointer"
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full md:w-auto px-4 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-shadow cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="assigned">Assigned</option>
              <option value="in progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-background/30 border-b border-border">
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Task Info</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Priority</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredTasks.length > 0 ? (
                filteredTasks.map(task => (
                  <tr key={task.id} className="hover:bg-background/50 transition-colors cursor-pointer" onClick={() => navigate(`/worker/tasks/${task.id}`)}>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-foreground hover:text-primary transition-colors">
                        {task.title}
                      </div>
                      <div className="text-xs text-secondary mt-1">
                        Unit {task.unit} • {task.property}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-foreground">
                      {task.category}
                    </td>
                    <td className="px-6 py-4">
                      {getPriorityBadge(task.priority)}
                    </td>
                    <td className="px-6 py-4 text-sm text-secondary">
                      {task.date}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(task.status)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                        View <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-secondary">
                    <div className="flex flex-col items-center justify-center">
                      <CheckCircle2 className="h-8 w-8 mb-3 opacity-20" />
                      <p className="text-sm font-medium text-foreground">No tasks found.</p>
                      <p className="text-xs mt-1">You're all caught up!</p>
                    </div>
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
