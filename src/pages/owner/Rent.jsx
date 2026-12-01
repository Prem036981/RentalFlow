import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockTenants } from '../../data/tenants';
import { mockProperties } from '../../data/properties';
import { Card, CardContent } from '../../components/common/Card';
import { Button, cn } from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { Search, Filter, IndianRupee, Clock, AlertCircle, Building2, ChevronRight, FileText } from 'lucide-react';

export default function Rent() {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [propertyFilter, setPropertyFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Derive summaries
  const summary = useMemo(() => {
    let expected = 0;
    let collected = 0;
    let pending = 0;
    let overdue = 0;

    mockTenants.forEach(t => {
      expected += t.rent;
      if (t.paymentStatus === 'Paid') collected += t.rent;
      if (t.paymentStatus === 'Pending') pending += t.rent;
      if (t.paymentStatus === 'Overdue') overdue += t.rent;
    });

    return { expected, collected, pending, overdue };
  }, []);

  // Filter Data
  const filteredRent = useMemo(() => {
    return mockTenants.filter(tenant => {
      const matchesSearch = 
        tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tenant.unit.includes(searchTerm);
      const matchesProperty = propertyFilter === 'all' || tenant.propertyId === propertyFilter;
      const matchesStatus = statusFilter === 'all' || tenant.paymentStatus.toLowerCase() === statusFilter;
      return matchesSearch && matchesProperty && matchesStatus;
    });
  }, [searchTerm, propertyFilter, statusFilter]);

  const handleRemind = (tenantName) => {
    toast({
      title: 'Reminder Sent',
      message: `Rent reminder successfully sent to ${tenantName}.`,
      type: 'success'
    });
  };

  const getStatusBadge = (status) => {
    if (status === 'Paid') return <span className="bg-green-100 text-green-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Paid</span>;
    if (status === 'Pending') return <span className="bg-orange-100 text-orange-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Pending</span>;
    if (status === 'Overdue') return <span className="bg-red-100 text-red-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Overdue</span>;
    return null;
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Rent Management</h2>
          <p className="text-secondary mt-1">Track and manage current month's rent collection.</p>
        </div>
        <Button className="gap-2" variant="outline" onClick={() => navigate('/owner/payments')}>
          <FileText className="h-4 w-4" /> View Payment History
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white border-l-4 border-l-border">
          <CardContent className="p-5 flex flex-col justify-center">
            <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-1">Expected Rent</p>
            <h3 className="text-2xl font-bold text-foreground">₹{summary.expected.toLocaleString('en-IN')}</h3>
          </CardContent>
        </Card>
        <Card className="bg-white border-l-4 border-l-green-500">
          <CardContent className="p-5 flex flex-col justify-center">
            <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-1">Collected</p>
            <h3 className="text-2xl font-bold text-green-700">₹{summary.collected.toLocaleString('en-IN')}</h3>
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

      {/* Rent Table Card */}
      <Card>
        <div className="p-4 border-b border-border bg-background/50 flex flex-col md:flex-row gap-4">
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
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative min-w-[200px]">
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
            <div className="relative min-w-[160px]">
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
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Monthly Rent</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredRent.length > 0 ? (
                filteredRent.map(record => (
                  <tr key={record.id} className="hover:bg-background/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-foreground cursor-pointer hover:text-primary transition-colors" onClick={() => navigate(`/owner/tenants/${record.id}`)}>
                        {record.name}
                      </div>
                      <div className="text-xs text-secondary mt-0.5">{record.property} • Unit {record.unit}</div>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-foreground">
                      ₹{record.rent.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-sm font-medium text-secondary">
                        <Clock className="h-4 w-4" /> 05 Oct 2026
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(record.paymentStatus)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {record.paymentStatus !== 'Paid' && (
                          <Button variant="outline" size="sm" className="text-xs text-primary border-primary/30 hover:bg-primary/5" onClick={() => handleRemind(record.name)}>
                            Remind
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" className="text-secondary hover:text-primary px-2" onClick={() => navigate(`/owner/tenants/${record.id}`)}>
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-secondary">
                    <div className="flex flex-col items-center justify-center">
                      <AlertCircle className="h-8 w-8 mb-3 opacity-20" />
                      <p className="text-sm font-medium text-foreground">No rent records found.</p>
                      <p className="text-xs mt-1">Adjust your search or filters to see more results.</p>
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
