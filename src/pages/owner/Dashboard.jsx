import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/common/Card';
import { Building2, IndianRupee, Wrench, ChevronRight, User, Info, CheckCircle2, Clock, Droplets } from 'lucide-react';
import { mockProperties } from '../../data/properties';
import { mockNotifications } from '../../data/notifications';
import { useNavigate } from 'react-router-dom';
import { cn, Button } from '../../components/common/Button';
import { SlideOut } from '../../components/common/SlideOut';
import { useToast } from '../../context/ToastContext';

export default function OwnerDashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [properties, setProperties] = useState(mockProperties);
  const [selectedPropertyId, setSelectedPropertyId] = useState(properties[0].id);
  const [selectedUnit, setSelectedUnit] = useState(null);

  // Data
  const property = properties.find(p => p.id === selectedPropertyId) || properties[0];
  
  // Group units by floor
  const floors = property.units.reduce((acc, unit) => {
    if (!acc[unit.floor]) acc[unit.floor] = [];
    acc[unit.floor].push(unit);
    return acc;
  }, {});
  const sortedFloors = Object.keys(floors).sort((a, b) => b - a);

  // Status visual helpers
  const getUnitStatusStyle = (unit) => {
    if (unit.status === 'Vacant') return 'bg-background border-dashed border-2 border-border text-secondary hover:border-primary/50';
    if (unit.maintenance) return 'bg-orange-50 border border-orange-200 text-orange-900 shadow-sm hover:border-orange-400';
    if (unit.rentStatus === 'Pending' || unit.rentStatus === 'Overdue') return 'bg-red-50 border border-red-200 text-red-900 shadow-sm hover:border-red-400';
    return 'bg-white border border-border text-foreground shadow-sm hover:border-primary/50';
  };

  const updateUnitInProperty = (unitId, updates) => {
    setProperties(prevProps => prevProps.map(p => {
      if (p.id !== selectedPropertyId) return p;
      return {
        ...p,
        units: p.units.map(u => u.id === unitId ? { ...u, ...updates } : u)
      };
    }));
    
    if (selectedUnit?.id === unitId) {
      setSelectedUnit(prev => ({ ...prev, ...updates }));
    }
  };

  // Actions
  const handleSendReminder = (unit) => {
    toast({
      title: 'Reminder Sent',
      message: `Rent reminder sent to ${unit.tenantName} (Unit ${unit.id}).`,
      type: 'success'
    });
    // Simulate payment after reminder for demo
    setTimeout(() => {
      updateUnitInProperty(unit.id, { rentStatus: 'Paid' });
      toast({ title: 'Rent Paid', message: `${unit.tenantName} just paid their rent!`, type: 'success' });
    }, 4000);
  };

  const handleAssignWorker = (unit) => {
    toast({
      title: 'Worker Assigned',
      message: `Ramesh Kumar assigned to Unit ${unit.id}.`,
      type: 'success'
    });
    // We could add an 'assignedWorker' field, but for now just showing the toast
  };

  const handleCompleteMaintenance = (unit) => {
    toast({
      title: 'Maintenance Completed',
      message: `Issue resolved for Unit ${unit.id}.`,
      type: 'success'
    });
    updateUnitInProperty(unit.id, { maintenance: null });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Property Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Overview</h2>
          <p className="text-secondary mt-1">Manage your properties and operational activities.</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 rounded-lg border border-border shadow-sm">
          <Building2 className="h-5 w-5 text-secondary ml-2" />
          <select 
            className="bg-transparent border-none text-foreground font-medium text-sm focus:ring-0 cursor-pointer pr-8"
            value={selectedPropertyId}
            onChange={(e) => setSelectedPropertyId(e.target.value)}
          >
            {properties.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* LEFT COLUMN: Building Visualization (takes 2 cols on lg) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              Building View
              <span className="text-xs font-normal bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                {property.totalUnits} Units
              </span>
            </h3>
            
            {/* Legend */}
            <div className="hidden sm:flex items-center gap-4 text-xs font-medium text-secondary">
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm border border-border bg-white"></div> Occupied</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm border-2 border-dashed border-border bg-background"></div> Vacant</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm border border-red-200 bg-red-50"></div> Rent Due</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm border border-orange-200 bg-orange-50"></div> Maint.</div>
            </div>
          </div>

          <Card className="p-6 md:p-8 bg-card border border-border shadow-sm">
            <div className="space-y-10">
              {sortedFloors.length > 0 ? sortedFloors.map(floor => (
                <div key={floor} className="relative">
                  <div className="absolute -left-2 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-[10px] font-bold text-secondary uppercase tracking-widest hidden md:block">
                    {floor}{floor === '1' ? 'st' : floor === '2' ? 'nd' : floor === '3' ? 'rd' : 'th'} FL
                  </div>
                  <div className="md:pl-10">
                    <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-3 md:hidden">Floor {floor}</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {floors[floor].map(unit => (
                        <button
                          key={unit.id}
                          onClick={() => setSelectedUnit(unit)}
                          className={cn(
                            "relative p-4 rounded-xl transition-all text-left flex flex-col justify-between h-[110px] group",
                            getUnitStatusStyle(unit),
                            "hover:-translate-y-1 hover:shadow-md"
                          )}
                        >
                          <div className="flex justify-between items-start w-full">
                            <span className="text-lg font-bold opacity-90">{unit.id}</span>
                            
                            {/* Status Indicators */}
                            <div className="flex gap-1.5">
                              {unit.maintenance && (
                                <div className="h-2.5 w-2.5 rounded-full bg-orange-500 shadow-sm" title="Maintenance Required"></div>
                              )}
                              {(unit.rentStatus === 'Pending' || unit.rentStatus === 'Overdue') && (
                                <div className="h-2.5 w-2.5 rounded-full bg-red-500 shadow-sm" title="Rent Pending"></div>
                              )}
                              {unit.rentStatus === 'Paid' && !unit.maintenance && unit.status === 'Occupied' && (
                                <div className="h-2 w-2 rounded-full bg-green-500/50 mt-0.5" title="All clear"></div>
                              )}
                            </div>
                          </div>
                          
                          <div className="w-full">
                            <span className="text-sm font-medium truncate block w-full opacity-90">
                              {unit.status === 'Vacant' ? 'Vacant' : unit.tenantName.split(' ')[0]}
                            </span>
                            {unit.status !== 'Vacant' && (
                              <span className="text-[10px] uppercase font-bold opacity-60 tracking-wider mt-1 block">
                                ₹{(unit.rent/1000).toFixed(1)}k
                              </span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-12">
                  <p className="text-secondary">No units available for this property.</p>
                </div>
              )}
            </div>
          </Card>

          {/* Activity Timeline */}
          <div className="pt-4">
            <h3 className="text-lg font-bold text-foreground mb-4">Activity</h3>
            <Card>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {mockNotifications.map((note, idx) => (
                    <div key={note.id} className="p-4 flex gap-4 hover:bg-background/50 transition-colors cursor-pointer group">
                      <div className="flex flex-col items-center mt-1">
                        <div className={cn(
                          "h-2 w-2 rounded-full",
                          idx === 0 ? "bg-primary" : "bg-border"
                        )} />
                        {idx !== mockNotifications.length - 1 && (
                          <div className="w-px h-full bg-border mt-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-2">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{note.title}</h4>
                          <span className="text-xs font-medium text-secondary bg-background px-2 py-0.5 rounded-full">{note.time.split(', ')[1]}</span>
                        </div>
                        <p className="text-sm text-secondary">{note.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* RIGHT COLUMN: Stats & Needs Attention */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-white">
              <CardContent className="p-4 flex flex-col justify-between h-full">
                <p className="text-xs font-medium text-secondary uppercase tracking-wider mb-2">Occupancy</p>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {property.totalUnits > 0 ? Math.round((property.occupiedUnits / property.totalUnits) * 100) : 0}%
                  </p>
                  <p className="text-xs text-secondary mt-1">{property.vacantUnits} units vacant</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-l-4 border-l-primary">
              <CardContent className="p-4 flex flex-col justify-between h-full">
                <p className="text-xs font-medium text-secondary uppercase tracking-wider mb-2">Expected Rent</p>
                <div>
                  <p className="text-xl font-bold text-foreground">₹{property.expectedRent >= 100000 ? (property.expectedRent/100000).toFixed(2) + 'L' : property.expectedRent.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-green-600 font-medium mt-1">On track</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Needs Attention */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">Needs Attention</h3>
            
            {/* Pending Rent Card */}
            <Card className="mb-4 border border-red-100 shadow-sm overflow-hidden">
              <div className="bg-red-50/50 px-4 py-3 border-b border-red-100 flex items-center gap-2">
                <IndianRupee className="h-4 w-4 text-red-600" />
                <h4 className="text-sm font-semibold text-red-900">Rent Overdue</h4>
                <span className="ml-auto bg-red-100 text-red-800 text-xs font-bold px-2 py-0.5 rounded-full">2</span>
              </div>
              <div className="divide-y divide-border bg-white">
                {property.units.filter(u => u.rentStatus === 'Pending' || u.rentStatus === 'Overdue').slice(0, 3).map(unit => (
                  <div key={unit.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-background/50 transition-colors">
                    <div>
                      <p className="text-sm font-semibold text-foreground">Flat {unit.id} • {unit.tenantName}</p>
                      <p className="text-xs text-red-600 font-medium mt-0.5">₹{unit.rent.toLocaleString('en-IN')} pending</p>
                    </div>
                    <Button variant="outline" size="sm" className="text-xs text-red-700 border-red-200 hover:bg-red-50 hover:text-red-800" onClick={() => handleSendReminder(unit)}>
                      Remind
                    </Button>
                  </div>
                ))}
                {property.units.filter(u => u.rentStatus === 'Pending' || u.rentStatus === 'Overdue').length === 0 && (
                  <div className="p-4 text-sm text-secondary text-center">All rent paid!</div>
                )}
              </div>
            </Card>

            {/* Maintenance Card */}
            <Card className="border border-orange-100 shadow-sm overflow-hidden">
              <div className="bg-orange-50/50 px-4 py-3 border-b border-orange-100 flex items-center gap-2">
                <Wrench className="h-4 w-4 text-orange-600" />
                <h4 className="text-sm font-semibold text-orange-900">Active Maintenance</h4>
                <span className="ml-auto bg-orange-100 text-orange-800 text-xs font-bold px-2 py-0.5 rounded-full">
                  {property.units.filter(u => u.maintenance).length}
                </span>
              </div>
              <div className="divide-y divide-border bg-white">
                {property.units.filter(u => u.maintenance).map(unit => (
                  <div key={unit.id} className="p-4 hover:bg-background/50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-sm font-semibold text-foreground">{unit.maintenance}</p>
                      <span className="text-[10px] uppercase font-bold bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded">
                        New
                      </span>
                    </div>
                    <p className="text-xs text-secondary mb-3">Flat {unit.id} • {unit.tenantName}</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 text-xs text-orange-700 border-orange-200 hover:bg-orange-50 hover:text-orange-800" onClick={() => handleAssignWorker(unit)}>
                        Assign
                      </Button>
                      <Button variant="ghost" size="sm" className="px-2 text-secondary hover:text-green-600" onClick={() => handleCompleteMaintenance(unit)}>
                        <CheckCircle2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {property.units.filter(u => u.maintenance).length === 0 && (
                  <div className="p-4 text-sm text-secondary text-center">No open issues!</div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Slide-out Panel for Unit Details */}
      <SlideOut 
        isOpen={!!selectedUnit} 
        onClose={() => setSelectedUnit(null)}
        title={`Unit ${selectedUnit?.id || ''}`}
      >
        {selectedUnit && (
          <div className="p-6 space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
            
            {/* Header Info */}
            <div className="flex items-center gap-4">
              <div className={cn(
                "h-14 w-14 rounded-full flex items-center justify-center text-xl font-bold border-2",
                selectedUnit.status === 'Vacant' ? "bg-background border-border text-secondary" : "bg-primary/10 border-primary/20 text-primary"
              )}>
                {selectedUnit.status === 'Vacant' ? <Building2 className="h-6 w-6" /> : selectedUnit.tenantName.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  {selectedUnit.status === 'Vacant' ? 'Vacant Unit' : selectedUnit.tenantName}
                </h3>
                <p className="text-sm text-secondary">{property.name}</p>
              </div>
            </div>

            {/* Quick Actions */}
            {selectedUnit.status !== 'Vacant' && (
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="w-full text-sm font-medium" onClick={() => toast({ title: 'Contact Tenant', message: 'Calling ' + selectedUnit.tenantName, type: 'info' })}>
                  Contact
                </Button>
                <Button variant="outline" className="w-full text-sm font-medium" onClick={() => navigate(`/owner/tenants/${selectedUnit.tenantId}`)}>
                  Full Details
                </Button>
              </div>
            )}

            {/* Financial Status */}
            <div className="bg-background rounded-xl p-5 border border-border">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider">Financial Status</h4>
                {selectedUnit.status !== 'Vacant' && (
                  <span className={cn(
                    "px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                    selectedUnit.rentStatus === 'Paid' ? "bg-green-100 text-green-800" :
                    selectedUnit.rentStatus === 'Pending' ? "bg-red-100 text-red-800" : "bg-red-100 text-red-800"
                  )}>
                    {selectedUnit.rentStatus}
                  </span>
                )}
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs text-secondary mb-1">Monthly Rent</p>
                    <p className="text-2xl font-bold text-foreground">₹{selectedUnit.rent.toLocaleString('en-IN')}</p>
                  </div>
                  {selectedUnit.status !== 'Vacant' && (
                    <p className="text-sm text-secondary font-medium">Due: 05 Oct</p>
                  )}
                </div>

                {selectedUnit.status !== 'Vacant' && selectedUnit.rentStatus !== 'Paid' && (
                  <Button className="w-full" onClick={() => handleSendReminder(selectedUnit)}>
                    Send Payment Reminder
                  </Button>
                )}
              </div>
            </div>

            {/* Maintenance Status */}
            {selectedUnit.maintenance && (
              <div className="bg-orange-50 rounded-xl p-5 border border-orange-200 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-orange-400"></div>
                <h4 className="text-sm font-semibold text-orange-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Wrench className="h-4 w-4" /> Open Issue
                </h4>
                <p className="font-medium text-foreground text-lg mb-4">{selectedUnit.maintenance}</p>
                
                {/* Visual Workflow Steps */}
                <div className="flex items-center justify-between mb-4 text-xs font-medium relative">
                  <div className="absolute top-1/2 left-0 w-full h-0.5 bg-orange-200 -z-10 -translate-y-1/2"></div>
                  
                  <div className="flex flex-col items-center gap-1 bg-orange-50 px-1">
                    <div className="h-3 w-3 rounded-full bg-orange-600 ring-4 ring-orange-50"></div>
                    <span className="text-orange-900">New</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 bg-orange-50 px-1">
                    <div className="h-3 w-3 rounded-full bg-orange-200 ring-4 ring-orange-50"></div>
                    <span className="text-orange-400">Assigned</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 bg-orange-50 px-1">
                    <div className="h-3 w-3 rounded-full bg-orange-200 ring-4 ring-orange-50"></div>
                    <span className="text-orange-400">Done</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 bg-orange-600 hover:bg-orange-700 text-white" onClick={() => handleAssignWorker(selectedUnit)}>
                    Assign Worker
                  </Button>
                  <Button variant="outline" size="sm" className="bg-white border-orange-200 text-orange-800 hover:bg-orange-100" onClick={() => handleCompleteMaintenance(selectedUnit)}>
                    <CheckCircle2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Vacant State Action */}
            {selectedUnit.status === 'Vacant' && (
              <div className="bg-background rounded-xl p-5 border border-dashed border-border text-center">
                <p className="text-sm text-secondary mb-4">This unit is currently unoccupied and ready for a new tenant.</p>
                <Button className="w-full">
                  Add New Tenant
                </Button>
              </div>
            )}

            {/* Other Actions */}
            {selectedUnit.status !== 'Vacant' && (
              <div className="space-y-2 pt-2 border-t border-border">
                <Button variant="ghost" className="w-full justify-between text-secondary hover:text-foreground hover:bg-background" onClick={() => navigate('/owner/payments')}>
                  <span className="flex items-center gap-2"><Clock className="h-4 w-4" /> View Payment History</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button variant="ghost" className="w-full justify-between text-secondary hover:text-foreground hover:bg-background" onClick={() => navigate('/owner/utilities')}>
                  <span className="flex items-center gap-2"><Droplets className="h-4 w-4" /> View Utility Bills</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button variant="ghost" className="w-full justify-between text-secondary hover:text-foreground hover:bg-background" onClick={() => navigate('/owner/complaints')}>
                  <span className="flex items-center gap-2"><Wrench className="h-4 w-4" /> All Maintenance Records</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
            
          </div>
        )}
      </SlideOut>
    </div>
  );
}
