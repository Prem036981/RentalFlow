import React, { useState, useMemo } from 'react';
import { mockProperties } from '../../data/properties';
import { mockTenants } from '../../data/tenants';
import { mockUtilities } from '../../data/utilities';
import { useComplaints } from '../../context/ComplaintContext';
import { Card, CardContent } from '../../components/common/Card';
import { IndianRupee, Droplets, Wrench, Building2, Users } from 'lucide-react';

export default function Reports() {
  const { complaints } = useComplaints();
  const [propertyFilter, setPropertyFilter] = useState('all');

  // Aggregated Data Calculations
  const reportData = useMemo(() => {
    let targetTenants = mockTenants;
    let targetUtilities = mockUtilities;
    let targetComplaints = complaints;
    let targetProperties = mockProperties;

    if (propertyFilter !== 'all') {
      const pName = mockProperties.find(p => p.id === propertyFilter)?.name;
      targetTenants = mockTenants.filter(t => t.propertyId === propertyFilter);
      targetUtilities = mockUtilities.filter(u => targetTenants.some(t => t.name === u.tenantName));
      targetComplaints = complaints.filter(c => c.propertyId === propertyFilter || c.property === pName);
      targetProperties = mockProperties.filter(p => p.id === propertyFilter);
    }

    // Occupancy
    let totalUnits = targetProperties.reduce((acc, p) => acc + p.totalUnits, 0);
    let occupiedUnits = targetTenants.length;
    let vacantUnits = totalUnits - occupiedUnits;

    // Rent
    let expectedRent = targetTenants.reduce((acc, t) => acc + t.rent, 0);
    let collectedRent = targetTenants.filter(t => t.rentStatus === 'Paid').reduce((acc, t) => acc + t.rent, 0);
    let pendingRent = expectedRent - collectedRent;

    // Utilities
    let totalUtilityBilled = targetUtilities.reduce((acc, u) => acc + u.total, 0);
    let utilityCollected = targetUtilities.filter(u => u.status === 'Paid').reduce((acc, u) => acc + u.total, 0);
    let utilityPending = totalUtilityBilled - utilityCollected;

    // Maintenance
    let totalComplaints = targetComplaints.length;
    let resolvedComplaints = targetComplaints.filter(c => c.status === 'Completed').length;
    let activeComplaints = totalComplaints - resolvedComplaints;

    return {
      occupancy: { totalUnits, occupiedUnits, vacantUnits },
      rent: { expectedRent, collectedRent, pendingRent },
      utilities: { totalUtilityBilled, utilityCollected, utilityPending },
      maintenance: { totalComplaints, resolvedComplaints, activeComplaints }
    };
  }, [propertyFilter, complaints]);

  const percentage = (part, total) => total === 0 ? 0 : Math.round((part / total) * 100);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Operational Reports</h2>
          <p className="text-secondary mt-1">Financial and operational summary of your portfolio.</p>
        </div>
        <select 
          className="px-4 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-primary cursor-pointer shadow-sm"
          value={propertyFilter}
          onChange={(e) => setPropertyFilter(e.target.value)}
        >
          <option value="all">All Properties</option>
          {mockProperties.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Rent Collection Report */}
        <Card>
          <div className="p-6 border-b border-border bg-background/50 flex items-center gap-3">
            <div className="bg-green-100 p-2.5 rounded-lg">
              <IndianRupee className="h-5 w-5 text-green-700" />
            </div>
            <h3 className="text-lg font-bold text-foreground">Rent Collection</h3>
          </div>
          <CardContent className="p-6">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-secondary mb-1">Total Expected (Current Month)</p>
              <p className="text-3xl font-bold text-foreground">₹{reportData.rent.expectedRent.toLocaleString('en-IN')}</p>
            </div>
            
            <div className="w-full bg-background rounded-full h-4 mb-4 flex overflow-hidden border border-border">
              <div 
                className="bg-green-500 h-full" 
                style={{ width: `${percentage(reportData.rent.collectedRent, reportData.rent.expectedRent)}%` }}
              ></div>
              <div 
                className="bg-orange-400 h-full" 
                style={{ width: `${percentage(reportData.rent.pendingRent, reportData.rent.expectedRent)}%` }}
              ></div>
            </div>
            
            <div className="flex justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-green-500"></span>
                <span className="text-secondary font-medium">Collected: <span className="text-foreground font-bold">₹{reportData.rent.collectedRent.toLocaleString('en-IN')}</span></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-orange-400"></span>
                <span className="text-secondary font-medium">Pending: <span className="text-foreground font-bold">₹{reportData.rent.pendingRent.toLocaleString('en-IN')}</span></span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Occupancy Report */}
        <Card>
          <div className="p-6 border-b border-border bg-background/50 flex items-center gap-3">
            <div className="bg-blue-100 p-2.5 rounded-lg">
              <Building2 className="h-5 w-5 text-blue-700" />
            </div>
            <h3 className="text-lg font-bold text-foreground">Occupancy Rate</h3>
          </div>
          <CardContent className="p-6">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-secondary mb-1">Total Units</p>
              <p className="text-3xl font-bold text-foreground">{reportData.occupancy.totalUnits}</p>
            </div>
            
            <div className="w-full bg-background rounded-full h-4 mb-4 flex overflow-hidden border border-border">
              <div 
                className="bg-blue-500 h-full" 
                style={{ width: `${percentage(reportData.occupancy.occupiedUnits, reportData.occupancy.totalUnits)}%` }}
              ></div>
              <div 
                className="bg-background h-full" 
                style={{ width: `${percentage(reportData.occupancy.vacantUnits, reportData.occupancy.totalUnits)}%` }}
              ></div>
            </div>
            
            <div className="flex justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-blue-500"></span>
                <span className="text-secondary font-medium">Occupied: <span className="text-foreground font-bold">{reportData.occupancy.occupiedUnits}</span></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full border border-border bg-background"></span>
                <span className="text-secondary font-medium">Vacant: <span className="text-foreground font-bold">{reportData.occupancy.vacantUnits}</span></span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Utilities Report */}
        <Card>
          <div className="p-6 border-b border-border bg-background/50 flex items-center gap-3">
            <div className="bg-cyan-100 p-2.5 rounded-lg">
              <Droplets className="h-5 w-5 text-cyan-700" />
            </div>
            <h3 className="text-lg font-bold text-foreground">Utility Billing</h3>
          </div>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-background border border-border p-4 rounded-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1">Total Billed</p>
                <p className="text-xl font-bold text-foreground">₹{reportData.utilities.totalUtilityBilled.toLocaleString('en-IN')}</p>
              </div>
              <div className="bg-background border border-border p-4 rounded-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1">Collected</p>
                <p className="text-xl font-bold text-green-600">₹{reportData.utilities.utilityCollected.toLocaleString('en-IN')}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm bg-orange-50 text-orange-900 p-3 rounded-lg border border-orange-200">
              <span className="font-semibold">Pending Collection</span>
              <span className="font-bold">₹{reportData.utilities.utilityPending.toLocaleString('en-IN')}</span>
            </div>
          </CardContent>
        </Card>

        {/* Maintenance Report */}
        <Card>
          <div className="p-6 border-b border-border bg-background/50 flex items-center gap-3">
            <div className="bg-purple-100 p-2.5 rounded-lg">
              <Wrench className="h-5 w-5 text-purple-700" />
            </div>
            <h3 className="text-lg font-bold text-foreground">Maintenance</h3>
          </div>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-background border border-border p-4 rounded-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1">Total Requests</p>
                <p className="text-xl font-bold text-foreground">{reportData.maintenance.totalComplaints}</p>
              </div>
              <div className="bg-background border border-border p-4 rounded-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1">Resolved</p>
                <p className="text-xl font-bold text-green-600">{reportData.maintenance.resolvedComplaints}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm bg-purple-50 text-purple-900 p-3 rounded-lg border border-purple-200">
              <span className="font-semibold">Active Issues</span>
              <span className="font-bold">{reportData.maintenance.activeComplaints}</span>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
