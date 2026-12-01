import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockTenants } from '../../data/tenants';
import { mockProperties } from '../../data/properties';
import { Card, CardContent } from '../../components/common/Card';
import { Button, cn } from '../../components/common/Button';
import { Search, Filter, Phone, Mail, ChevronRight, Building2 } from 'lucide-react';

export default function Tenants() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [propertyFilter, setPropertyFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Derive unique properties for the filter dropdown
  const properties = mockProperties.map(p => ({ id: p.id, name: p.name }));

  // Filter tenants based on search and filters
  const filteredTenants = useMemo(() => {
    return mockTenants.filter(tenant => {
      const matchesSearch = 
        tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tenant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tenant.phone.includes(searchTerm) ||
        tenant.unit.includes(searchTerm);
      
      const matchesProperty = propertyFilter === 'all' || tenant.propertyId === propertyFilter;
      const matchesStatus = statusFilter === 'all' || tenant.paymentStatus.toLowerCase() === statusFilter;

      return matchesSearch && matchesProperty && matchesStatus;
    });
  }, [searchTerm, propertyFilter, statusFilter]);

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'paid':
        return <span className="bg-green-100 text-green-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Paid</span>;
      case 'pending':
        return <span className="bg-red-100 text-red-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Pending</span>;
      case 'overdue':
        return <span className="bg-red-100 text-red-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Overdue</span>;
      default:
        return <span className="bg-background text-secondary text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">{status}</span>;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Tenants</h2>
          <p className="text-secondary mt-1">View and manage all tenants across your properties.</p>
        </div>
        <Button className="gap-2 shrink-0">
          Add New Tenant
        </Button>
      </div>

      <Card>
        <div className="p-4 border-b border-border bg-background/50 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" />
            <input 
              type="text" 
              placeholder="Search by name, phone, email, or unit..." 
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
                {properties.map(p => (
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
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Tenant</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Property & Unit</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Monthly Rent</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Rent Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredTenants.length > 0 ? (
                filteredTenants.map(tenant => (
                  <tr 
                    key={tenant.id} 
                    className="hover:bg-background/50 transition-colors cursor-pointer group"
                    onClick={() => navigate(`/owner/tenants/${tenant.id}`)}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold border border-primary/20">
                          {tenant.name.charAt(0)}
                        </div>
                        <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {tenant.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-foreground">Unit {tenant.unit}</div>
                      <div className="text-xs text-secondary mt-0.5">{tenant.property}</div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-foreground">
                      ₹{tenant.rent.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(tenant.paymentStatus)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-xs text-secondary">
                          <Phone className="h-3 w-3" /> {tenant.phone}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-secondary">
                          <Mail className="h-3 w-3" /> {tenant.email}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" className="text-secondary group-hover:text-primary">
                        Details <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-secondary">
                    <div className="flex flex-col items-center justify-center">
                      <Filter className="h-8 w-8 mb-3 opacity-20" />
                      <p className="text-sm font-medium text-foreground">No tenants found.</p>
                      <p className="text-xs mt-1">Adjust your search or filters to see more results.</p>
                      <Button variant="outline" className="mt-4" onClick={() => {
                        setSearchTerm(''); setPropertyFilter('all'); setStatusFilter('all');
                      }}>
                        Clear Filters
                      </Button>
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
