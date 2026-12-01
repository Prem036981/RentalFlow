import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockUtilities } from '../../data/utilities';
import { mockTenants } from '../../data/tenants';
import { mockProperties } from '../../data/properties';
import { Card, CardContent } from '../../components/common/Card';
import { Button, cn } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { useToast } from '../../context/ToastContext';
import { Search, Filter, Droplets, Zap, Flame, Building2, Calendar, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Utilities() {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Use local state so we can simulate "Mark as Paid"
  const [utilities, setUtilities] = useState(() => {
    const flattened = [];
    mockUtilities.forEach(ub => {
      const tenant = mockTenants.find(t => t.name === ub.tenantName && t.unit === ub.unit);
      const baseData = {
        tenantId: tenant?.id || '',
        propertyId: tenant?.propertyId || '',
        property: tenant?.property || 'Unknown Property',
        tenantName: ub.tenantName,
        unit: ub.unit,
        period: ub.month,
        dueDate: '10 ' + ub.month, // Generate a mock due date based on the month
        status: ub.status,
      };

      if (ub.electricity > 0) flattened.push({ ...baseData, id: ub.id + '-elec', type: 'Electricity', amount: ub.electricity });
      if (ub.water > 0) flattened.push({ ...baseData, id: ub.id + '-water', type: 'Water', amount: ub.water });
      if (ub.other > 0) flattened.push({ ...baseData, id: ub.id + '-other', type: 'Other', amount: ub.other });
    });
    return flattened;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [propertyFilter, setPropertyFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUtility, setSelectedUtility] = useState(null);

  // Derive summaries
  const summary = useMemo(() => {
    let total = 0;
    let paid = 0;
    let pending = 0;
    let overdue = 0;

    utilities.forEach(u => {
      total += u.amount;
      if (u.status === 'Paid') paid += u.amount;
      if (u.status === 'Pending') pending += u.amount;
      if (u.status === 'Overdue') overdue += u.amount; // Although mock data may not have Overdue, logic supports it
    });

    return { total, paid, pending, overdue };
  }, [utilities]);

  // Filter Data
  const filteredUtilities = useMemo(() => {
    return utilities.filter(u => {
      const matchesSearch = 
        u.tenantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.unit.includes(searchTerm);
      const matchesProperty = propertyFilter === 'all' || u.propertyId === propertyFilter;
      const matchesType = typeFilter === 'all' || u.type.toLowerCase() === typeFilter;
      const matchesStatus = statusFilter === 'all' || u.status.toLowerCase() === statusFilter;
      return matchesSearch && matchesProperty && matchesType && matchesStatus;
    });
  }, [utilities, searchTerm, propertyFilter, typeFilter, statusFilter]);

  const handleMarkAsPaid = (utilityId) => {
    setUtilities(prev => prev.map(u => 
      u.id === utilityId ? { ...u, status: 'Paid' } : u
    ));
    toast({
      title: 'Payment Recorded',
      message: 'Utility bill marked as paid successfully.',
      type: 'success'
    });
    setSelectedUtility(null);
  };

  const getStatusBadge = (status) => {
    if (status === 'Paid') return <span className="bg-green-100 text-green-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Paid</span>;
    if (status === 'Pending') return <span className="bg-orange-100 text-orange-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Pending</span>;
    if (status === 'Overdue') return <span className="bg-red-100 text-red-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Overdue</span>;
    return null;
  };

  const getTypeIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'water': return <Droplets className="h-4 w-4 text-blue-500" />;
      case 'electricity': return <Zap className="h-4 w-4 text-yellow-500" />;
      case 'gas': return <Flame className="h-4 w-4 text-orange-500" />;
      default: return <FileText className="h-4 w-4 text-secondary" />;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Utility Bills</h2>
          <p className="text-secondary mt-1">Track and manage electricity, water, and other utility charges.</p>
        </div>
        <Button className="gap-2 shrink-0">
          Upload New Bill
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white border-l-4 border-l-border">
          <CardContent className="p-5 flex flex-col justify-center">
            <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-1">Total Utilities</p>
            <h3 className="text-2xl font-bold text-foreground">₹{summary.total.toLocaleString('en-IN')}</h3>
          </CardContent>
        </Card>
        <Card className="bg-white border-l-4 border-l-green-500">
          <CardContent className="p-5 flex flex-col justify-center">
            <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-1">Paid</p>
            <h3 className="text-2xl font-bold text-green-700">₹{summary.paid.toLocaleString('en-IN')}</h3>
          </CardContent>
        </Card>
        <Card className="bg-white border-l-4 border-l-orange-500">
          <CardContent className="p-5 flex flex-col justify-center">
            <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-1">Pending</p>
            <h3 className="text-2xl font-bold text-orange-700">₹{summary.pending.toLocaleString('en-IN')}</h3>
          </CardContent>
        </Card>
        <Card className="bg-white border-l-4 border-l-red-500">
          <CardContent className="p-5 flex flex-col justify-center">
            <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-1">Overdue</p>
            <h3 className="text-2xl font-bold text-red-700">₹{summary.overdue.toLocaleString('en-IN')}</h3>
          </CardContent>
        </Card>
      </div>

      {/* Utilities Table Card */}
      <Card>
        <div className="p-4 border-b border-border bg-background/50 flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" />
            <input 
              type="text" 
              placeholder="Search by tenant name or unit..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow"
            />
          </div>
          <div className="flex flex-wrap sm:flex-nowrap gap-4">
            <div className="relative flex-1 sm:min-w-[160px]">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" />
              <select 
                value={propertyFilter}
                onChange={(e) => setPropertyFilter(e.target.value)}
                className="w-full pl-10 pr-8 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer transition-shadow"
              >
                <option value="all">All Properties</option>
                {mockProperties.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div className="relative flex-1 sm:min-w-[140px]">
              <Droplets className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" />
              <select 
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full pl-10 pr-8 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer transition-shadow"
              >
                <option value="all">All Types</option>
                <option value="electricity">Electricity</option>
                <option value="water">Water</option>
                <option value="gas">Gas</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="relative flex-1 sm:min-w-[140px]">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" />
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full pl-10 pr-8 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer transition-shadow"
              >
                <option value="all">All Statuses</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-background/30 border-b border-border">
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Tenant & Unit</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Utility Type</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Billing Period</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredUtilities.length > 0 ? (
                filteredUtilities.map(utility => (
                  <tr key={utility.id} className="hover:bg-background/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-foreground cursor-pointer hover:text-primary transition-colors" onClick={() => navigate(`/owner/tenants/${utility.tenantId}`)}>
                        {utility.tenantName}
                      </div>
                      <div className="text-xs text-secondary mt-0.5">{utility.property} • Unit {utility.unit}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(utility.type)}
                        <span className="text-sm font-medium text-foreground">{utility.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-foreground">
                      ₹{utility.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-foreground">{utility.period}</span>
                        <span className="text-xs text-secondary mt-0.5">Due: {utility.dueDate}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(utility.status)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10" onClick={() => setSelectedUtility(utility)}>
                        Details
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-secondary">
                    <div className="flex flex-col items-center justify-center">
                      <FileText className="h-8 w-8 mb-3 opacity-20" />
                      <p className="text-sm font-medium text-foreground">No utility bills found.</p>
                      <p className="text-xs mt-1">Adjust your search or filters to see more results.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Utility Details Modal */}
      <Modal
        isOpen={!!selectedUtility}
        onClose={() => setSelectedUtility(null)}
        title="Utility Bill Details"
      >
        {selectedUtility && (
          <div className="space-y-6">
            <div className="text-center pb-6 border-b border-border">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 border border-primary/20 mb-4">
                {getTypeIcon(selectedUtility.type)}
              </div>
              <h3 className="text-3xl font-bold text-foreground">₹{selectedUtility.amount.toLocaleString('en-IN')}</h3>
              <p className="text-sm font-medium text-secondary mt-1">{selectedUtility.type} Bill — {selectedUtility.period}</p>
              <div className="mt-4">
                {getStatusBadge(selectedUtility.status)}
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-secondary">Tenant Name</span>
                <span className="font-semibold text-foreground cursor-pointer hover:text-primary transition-colors" onClick={() => navigate(`/owner/tenants/${selectedUtility.tenantId}`)}>
                  {selectedUtility.tenantName}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-secondary">Property & Unit</span>
                <span className="font-semibold text-foreground">{selectedUtility.property} • Unit {selectedUtility.unit}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-secondary">Due Date</span>
                <span className="font-semibold text-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-secondary" />
                  {selectedUtility.dueDate}
                </span>
              </div>
            </div>

            <div className="pt-6 flex gap-3">
              {selectedUtility.status !== 'Paid' && (
                <Button className="flex-1 gap-2" onClick={() => handleMarkAsPaid(selectedUtility.id)}>
                  <CheckCircle2 className="h-4 w-4" /> Mark as Paid
                </Button>
              )}
              <Button variant="outline" className="flex-1" onClick={() => setSelectedUtility(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
