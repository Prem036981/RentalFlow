import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockProperties } from '../../data/properties';
import { ChevronLeft, Wrench, IndianRupee, User, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/common/Card';
import { Button, cn } from '../../components/common/Button';

export default function Units() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedUnit, setSelectedUnit] = useState(null);
  
  const property = mockProperties.find(p => p.id === id) || mockProperties[0];

  // Group units by floor
  const floors = property.units.reduce((acc, unit) => {
    if (!acc[unit.floor]) acc[unit.floor] = [];
    acc[unit.floor].push(unit);
    return acc;
  }, {});

  const sortedFloors = Object.keys(floors).sort((a, b) => b - a); // Highest floor first

  const getStatusColor = (unit) => {
    if (unit.status === 'Vacant') return 'bg-white border-dashed border-2 border-border text-secondary';
    if (unit.maintenance) return 'bg-orange-50 border-orange-200 text-orange-900 shadow-sm';
    if (unit.rentStatus === 'Pending' || unit.rentStatus === 'Overdue') return 'bg-red-50 border-red-200 text-red-900 shadow-sm';
    return 'bg-white border-border text-foreground shadow-sm hover:border-primary/50';
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-full">
      {/* Building Visualization */}
      <div className={cn("flex-1 transition-all", selectedUnit ? "lg:w-2/3" : "w-full")}>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" size="icon" onClick={() => navigate('/owner/properties')}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-foreground uppercase tracking-wider">{property.name}</h2>
            <p className="text-secondary text-sm">Building Overview</p>
          </div>
        </div>

        <div className="space-y-8 bg-card border border-border rounded-xl p-8">
          {sortedFloors.map(floor => (
            <div key={floor} className="relative">
              <div className="absolute -left-4 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-xs font-bold text-secondary uppercase tracking-widest hidden sm:block">
                Floor {floor}
              </div>
              <div className="sm:pl-8">
                <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-4 sm:hidden">Floor {floor}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {floors[floor].map(unit => (
                    <button
                      key={unit.id}
                      onClick={() => setSelectedUnit(unit)}
                      className={cn(
                        "relative p-4 rounded-lg border transition-all text-left flex flex-col items-center justify-center min-h-[100px]",
                        getStatusColor(unit),
                        selectedUnit?.id === unit.id ? 'ring-2 ring-primary ring-offset-2' : ''
                      )}
                    >
                      <span className="text-xl font-bold mb-1">{unit.id}</span>
                      <span className="text-xs font-medium text-center truncate w-full">
                        {unit.status === 'Vacant' ? 'Vacant' : unit.tenantName.split(' ')[0]}
                      </span>
                      
                      {/* Status Indicators */}
                      <div className="absolute top-2 right-2 flex gap-1">
                        {unit.maintenance && (
                          <div className="h-2 w-2 rounded-full bg-orange-500" title="Maintenance Required"></div>
                        )}
                        {(unit.rentStatus === 'Pending' || unit.rentStatus === 'Overdue') && (
                          <div className="h-2 w-2 rounded-full bg-red-500" title="Rent Pending"></div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Legend */}
          <div className="flex flex-wrap gap-4 pt-6 mt-4 border-t border-border justify-center sm:justify-start">
            <div className="flex items-center gap-2 text-sm text-secondary">
              <div className="h-4 w-4 rounded border border-border bg-white"></div>
              <span>Occupied</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-secondary">
              <div className="h-4 w-4 rounded border-2 border-dashed border-border bg-white"></div>
              <span>Vacant</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-secondary">
              <div className="h-4 w-4 rounded border border-red-200 bg-red-50"></div>
              <span>Rent Pending</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-secondary">
              <div className="h-4 w-4 rounded border border-orange-200 bg-orange-50"></div>
              <span>Maintenance</span>
            </div>
          </div>
        </div>
      </div>

      {/* Unit Details Sidebar */}
      {selectedUnit && (
        <div className="w-full lg:w-1/3">
          <Card className="sticky top-24">
            <CardHeader className="bg-background/50 border-b border-border pb-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-1">Unit {selectedUnit.id}</p>
                  <CardTitle className="text-xl">
                    {selectedUnit.status === 'Vacant' ? 'Vacant Unit' : selectedUnit.tenantName}
                  </CardTitle>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedUnit(null)} className="lg:hidden">
                  <span className="sr-only">Close</span>
                  <Info className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {selectedUnit.status === 'Vacant' ? (
                <div className="p-6 text-center">
                  <div className="bg-primary/5 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-medium text-foreground mb-1">Unit is currently vacant</h3>
                  <p className="text-sm text-secondary mb-6">Expected Rent: ₹{selectedUnit.rent.toLocaleString('en-IN')}</p>
                  <Button className="w-full">Add Tenant</Button>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-sm text-secondary">Monthly Rent</p>
                      <p className="text-xs font-medium text-secondary">Due: 05 Oct</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-2xl font-bold text-foreground">₹{selectedUnit.rent.toLocaleString('en-IN')}</p>
                      <span className={cn(
                        "px-2.5 py-0.5 rounded-full text-xs font-medium",
                        selectedUnit.rentStatus === 'Paid' ? "bg-green-100 text-green-800" :
                        selectedUnit.rentStatus === 'Pending' ? "bg-red-100 text-red-800" : "bg-orange-100 text-orange-800"
                      )}>
                        {selectedUnit.rentStatus}
                      </span>
                    </div>
                    {selectedUnit.rentStatus !== 'Paid' && (
                      <Button variant="outline" className="w-full mt-4 text-primary border-primary/30 hover:bg-primary/5" onClick={() => alert("Reminder sent successfully.")}>
                        Send Rent Reminder
                      </Button>
                    )}
                  </div>

                  {selectedUnit.maintenance && (
                    <div className="p-6 bg-orange-50/50">
                      <div className="flex items-center gap-2 mb-2 text-orange-800 font-medium">
                        <Wrench className="h-4 w-4" />
                        Active Maintenance
                      </div>
                      <p className="text-sm text-foreground mb-3">{selectedUnit.maintenance}</p>
                      <Button variant="outline" size="sm" className="w-full text-orange-700 border-orange-300 hover:bg-orange-100">
                        View Complaint
                      </Button>
                    </div>
                  )}

                  <div className="p-6 space-y-3">
                    <Button variant="ghost" className="w-full justify-start text-foreground">
                      <User className="h-4 w-4 mr-3 text-secondary" />
                      View Tenant Details
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-foreground">
                      <IndianRupee className="h-4 w-4 mr-3 text-secondary" />
                      Payment History
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
