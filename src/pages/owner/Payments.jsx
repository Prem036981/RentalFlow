import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockPayments } from '../../data/payments';
import { mockTenants } from '../../data/tenants';
import { mockProperties } from '../../data/properties';
import { Card, CardContent } from '../../components/common/Card';
import { Button, cn } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Search, Filter, Calendar, FileText, Download, Building2, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

export default function Payments() {
  const navigate = useNavigate();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [propertyFilter, setPropertyFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Enhance mockPayments with property data from tenants
  const enhancedPayments = useMemo(() => {
    return mockPayments.map(payment => {
      const tenant = mockTenants.find(t => t.id === payment.tenantId);
      return {
        ...payment,
        propertyId: tenant?.propertyId || '',
        property: tenant?.property || 'Unknown Property'
      };
    });
  }, []);

  const filteredPayments = useMemo(() => {
    return enhancedPayments.filter(payment => {
      const matchesSearch = 
        payment.tenantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.unit.includes(searchTerm);
      const matchesProperty = propertyFilter === 'all' || payment.propertyId === propertyFilter;
      const matchesStatus = statusFilter === 'all' || payment.status.toLowerCase() === statusFilter;
      return matchesSearch && matchesProperty && matchesStatus;
    });
  }, [searchTerm, propertyFilter, statusFilter, enhancedPayments]);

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
          <h2 className="text-2xl font-bold text-foreground">Payment History</h2>
          <p className="text-secondary mt-1">View all recorded rent and utility payments.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      </div>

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
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Tenant & Property</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Payment Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredPayments.length > 0 ? (
                filteredPayments.map(payment => (
                  <tr key={payment.id} className="hover:bg-background/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-foreground cursor-pointer hover:text-primary transition-colors" onClick={() => navigate(`/owner/tenants/${payment.tenantId}`)}>
                        {payment.tenantName}
                      </div>
                      <div className="text-xs text-secondary mt-0.5">{payment.property} • Unit {payment.unit}</div>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-foreground">
                      ₹{payment.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-secondary">
                      {payment.dueDate}
                    </td>
                    <td className="px-6 py-4">
                      {payment.status === 'Paid' ? (
                        <span className="text-sm font-medium text-foreground">{payment.paymentDate}</span>
                      ) : (
                        <span className="text-sm font-medium text-secondary italic">Not Paid</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(payment.status)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10" onClick={() => setSelectedPayment(payment)}>
                        View
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-secondary">
                    <div className="flex flex-col items-center justify-center">
                      <Filter className="h-8 w-8 mb-3 opacity-20" />
                      <p className="text-sm font-medium text-foreground">No payments found.</p>
                      <p className="text-xs mt-1">Adjust your search or filters to see more results.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Payment Details Modal */}
      <Modal
        isOpen={!!selectedPayment}
        onClose={() => setSelectedPayment(null)}
        title="Payment Receipt Details"
      >
        {selectedPayment && (
          <div className="space-y-6">
            <div className="text-center pb-6 border-b border-border">
              {selectedPayment.status === 'Paid' ? (
                <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-3" />
              ) : selectedPayment.status === 'Overdue' ? (
                <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-3" />
              ) : (
                <Clock className="h-12 w-12 text-orange-500 mx-auto mb-3" />
              )}
              <h3 className="text-3xl font-bold text-foreground">₹{selectedPayment.amount.toLocaleString('en-IN')}</h3>
              <p className="text-sm font-medium text-secondary mt-1">{selectedPayment.status} Payment</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-secondary">Tenant Name</span>
                <span className="font-semibold text-foreground cursor-pointer hover:text-primary transition-colors" onClick={() => navigate(`/owner/tenants/${selectedPayment.tenantId}`)}>
                  {selectedPayment.tenantName}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-secondary">Property & Unit</span>
                <span className="font-semibold text-foreground">{selectedPayment.property} • Unit {selectedPayment.unit}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-secondary">Rent Period</span>
                <span className="font-semibold text-foreground">{selectedPayment.dueDate.split(' ').slice(1).join(' ')}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-secondary">Due Date</span>
                <span className="font-semibold text-foreground">{selectedPayment.dueDate}</span>
              </div>
              {selectedPayment.status === 'Paid' && (
                <>
                  <div className="flex justify-between items-center text-sm pt-4 border-t border-border">
                    <span className="text-secondary">Payment Date</span>
                    <span className="font-semibold text-foreground">{selectedPayment.paymentDate}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-secondary">Payment Method</span>
                    <span className="font-semibold text-foreground">UPI / Bank Transfer</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-secondary">Transaction ID</span>
                    <span className="font-mono text-xs text-foreground bg-background px-2 py-1 rounded">TXN-{selectedPayment.id.split('-').join('').toUpperCase()}</span>
                  </div>
                </>
              )}
            </div>

            <div className="pt-6 flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setSelectedPayment(null)}>
                Close
              </Button>
              {selectedPayment.status === 'Paid' && (
                <Button className="flex-1 gap-2">
                  <Download className="h-4 w-4" /> Download Receipt
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
