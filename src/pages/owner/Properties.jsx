import React from 'react';
import { useNavigate } from 'react-router-dom';
import { mockProperties } from '../../data/properties';
import { Building2, Plus, MapPin } from 'lucide-react';
import { Card, CardContent } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

export default function Properties() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Properties</h2>
          <p className="text-secondary mt-1">Manage your residential buildings.</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Add Property
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockProperties.map(property => (
          <Card key={property.id} className="hover:border-primary/50 transition-colors cursor-pointer" onClick={() => navigate(`/owner/properties/${property.id}/units`)}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{property.name}</h3>
                  <p className="text-secondary text-sm flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {property.location}
                  </p>
                </div>
                <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                  {property.totalUnits} Units
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 py-4 border-y border-border mb-4">
                <div>
                  <p className="text-xs text-secondary mb-1">Occupied</p>
                  <p className="text-lg font-bold text-green-600">{property.occupiedUnits}</p>
                </div>
                <div>
                  <p className="text-xs text-secondary mb-1">Vacant</p>
                  <p className="text-lg font-bold text-primary">{property.vacantUnits}</p>
                </div>
                <div>
                  <p className="text-xs text-secondary mb-1">Expected Rent</p>
                  <p className="text-lg font-bold text-foreground">₹{property.expectedRent.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-foreground">
                  Collection Status
                </span>
                <span className="text-sm text-secondary">
                  Good (92%)
                </span>
              </div>
              <div className="w-full bg-border rounded-full h-2 mt-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
