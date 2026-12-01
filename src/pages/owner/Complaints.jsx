import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useComplaints } from '../../context/ComplaintContext';
import { mockProperties } from '../../data/properties';
import { mockWorkers } from '../../data/workers';
import { Card, CardContent } from '../../components/common/Card';
import { Button, cn } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { useToast } from '../../context/ToastContext';
import { Search, Filter, AlertTriangle, MessageSquare, Wrench, ChevronRight, UserCircle, Building2, Calendar } from 'lucide-react';

export default function Complaints() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { complaints, assignWorkerToComplaint } = useComplaints();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [propertyFilter, setPropertyFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [selectedWorkerId, setSelectedWorkerId] = useState('');

  const filteredComplaints = useMemo(() => {
    return complaints.filter(c => {
      const searchMatch = 
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.tenantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.unit.includes(searchTerm);
      
      const propMatch = propertyFilter === 'all' || c.propertyId === propertyFilter;
      const catMatch = categoryFilter === 'all' || c.category.toLowerCase() === categoryFilter.toLowerCase();
      const priMatch = priorityFilter === 'all' || c.priority.toLowerCase() === priorityFilter.toLowerCase();
      const statMatch = statusFilter === 'all' || c.status.toLowerCase() === statusFilter.toLowerCase();
      
      return searchMatch && propMatch && catMatch && priMatch && statMatch;
    });
  }, [complaints, searchTerm, propertyFilter, categoryFilter, priorityFilter, statusFilter]);

  const getPriorityBadge = (priority) => {
    if (priority === 'High') return <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">High</span>;
    if (priority === 'Medium') return <span className="bg-orange-100 text-orange-800 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">Medium</span>;
    return <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">Low</span>;
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'New': return <span className="text-orange-600 bg-orange-100/50 border border-orange-200 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5"><AlertTriangle className="h-3 w-3" /> New</span>;
      case 'Assigned': return <span className="text-blue-600 bg-blue-100/50 border border-blue-200 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5"><UserCircle className="h-3 w-3" /> Assigned</span>;
      case 'In Progress': return <span className="text-purple-600 bg-purple-100/50 border border-purple-200 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5"><Wrench className="h-3 w-3" /> In Progress</span>;
      case 'Completed': return <span className="text-green-600 bg-green-100/50 border border-green-200 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Completed</span>;
      default: return <span className="text-secondary bg-background border border-border text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">{status}</span>;
    }
  };

  const handleAssignWorker = () => {
    if (!selectedWorkerId) return;
    const worker = mockWorkers.find(w => w.id === selectedWorkerId);
    if (worker && selectedComplaint) {
      assignWorkerToComplaint(selectedComplaint.id, worker.name);
      toast({
        title: 'Worker Assigned',
        message: `${worker.name} has been assigned to "${selectedComplaint.title}".`,
        type: 'success'
      });
      setSelectedComplaint(null);
      setSelectedWorkerId('');
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Complaints</h2>
          <p className="text-secondary mt-1">Review and manage tenant maintenance requests.</p>
        </div>
        <Button variant="outline" className="gap-2 shrink-0" onClick={() => navigate('/owner/maintenance')}>
          <Wrench className="h-4 w-4" /> Open Kanban Board
        </Button>
      </div>

      <Card>
        <div className="p-4 border-b border-border bg-background/50 flex flex-col xl:flex-row gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" />
            <input 
              type="text" 
              placeholder="Search issues, tenants, units..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow"
            />
          </div>
          <div className="flex flex-wrap md:flex-nowrap gap-4">
            <select 
              value={propertyFilter}
              onChange={(e) => setPropertyFilter(e.target.value)}
              className="w-full md:w-auto px-4 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-shadow cursor-pointer"
            >
              <option value="all">All Properties</option>
              {mockProperties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full md:w-auto px-4 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-shadow cursor-pointer"
            >
              <option value="all">All Categories</option>
              <option value="plumbing">Plumbing</option>
              <option value="electrical">Electrical</option>
              <option value="appliance">Appliance</option>
              <option value="structural">Structural</option>
              <option value="other">Other</option>
            </select>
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
              <option value="new">New</option>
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
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Complaint & Unit</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Priority</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Worker</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredComplaints.length > 0 ? (
                filteredComplaints.map(complaint => (
                  <tr key={complaint.id} className="hover:bg-background/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-foreground hover:text-primary cursor-pointer" onClick={() => setSelectedComplaint(complaint)}>
                        {complaint.title}
                      </div>
                      <div className="text-xs text-secondary mt-1 flex items-center gap-1.5">
                        <span className="font-medium hover:text-primary cursor-pointer" onClick={() => navigate(`/owner/tenants/${complaint.tenantId}`)}>{complaint.tenantName}</span>
                        <span>•</span>
                        <span>Unit {complaint.unit} ({complaint.property})</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-foreground">
                      {complaint.category}
                    </td>
                    <td className="px-6 py-4">
                      {getPriorityBadge(complaint.priority)}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(complaint.status)}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-secondary">
                        {complaint.worker || 'Unassigned'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10" onClick={() => setSelectedComplaint(complaint)}>
                        Details <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-secondary">
                    <div className="flex flex-col items-center justify-center">
                      <MessageSquare className="h-8 w-8 mb-3 opacity-20" />
                      <p className="text-sm font-medium text-foreground">No complaints found.</p>
                      <p className="text-xs mt-1">Adjust your search or filters to see more results.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Complaint Details Modal */}
      <Modal
        isOpen={!!selectedComplaint}
        onClose={() => { setSelectedComplaint(null); setSelectedWorkerId(''); }}
        title="Complaint Details"
      >
        {selectedComplaint && (
          <div className="space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-foreground">{selectedComplaint.title}</h3>
                <p className="text-sm text-secondary mt-1 flex items-center gap-2">
                  <Calendar className="h-4 w-4" /> Reported on {selectedComplaint.date}
                </p>
              </div>
              <div>{getStatusBadge(selectedComplaint.status)}</div>
            </div>

            <div className="bg-background rounded-lg p-4 text-sm text-foreground leading-relaxed border border-border">
              "{selectedComplaint.description}"
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <span className="text-secondary text-xs uppercase tracking-wider font-semibold">Tenant</span>
                <p className="font-medium hover:text-primary cursor-pointer transition-colors" onClick={() => navigate(`/owner/tenants/${selectedComplaint.tenantId}`)}>
                  {selectedComplaint.tenantName}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-secondary text-xs uppercase tracking-wider font-semibold">Location</span>
                <p className="font-medium flex items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-secondary" /> Unit {selectedComplaint.unit}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-secondary text-xs uppercase tracking-wider font-semibold">Priority</span>
                <p>{getPriorityBadge(selectedComplaint.priority)}</p>
              </div>
              <div className="space-y-1">
                <span className="text-secondary text-xs uppercase tracking-wider font-semibold">Category</span>
                <p className="font-medium">{selectedComplaint.category}</p>
              </div>
            </div>

            {/* Worker Assignment Section */}
            <div className="pt-6 border-t border-border">
              <h4 className="text-sm font-semibold text-foreground mb-3">Maintenance Assignment</h4>
              
              {selectedComplaint.worker ? (
                <div className="flex items-center justify-between bg-green-50 border border-green-200 p-4 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-full">
                      <UserCircle className="h-5 w-5 text-green-700" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-green-900">{selectedComplaint.worker}</p>
                      <p className="text-xs text-green-700 mt-0.5">Assigned to this issue</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <select 
                    className="flex-1 px-4 py-2.5 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-shadow"
                    value={selectedWorkerId}
                    onChange={(e) => setSelectedWorkerId(e.target.value)}
                  >
                    <option value="">Select a worker to assign...</option>
                    {mockWorkers.map(w => (
                      <option key={w.id} value={w.id}>{w.name} ({w.role})</option>
                    ))}
                  </select>
                  <Button 
                    className="gap-2 shrink-0" 
                    disabled={!selectedWorkerId} 
                    onClick={handleAssignWorker}
                  >
                    Assign
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
