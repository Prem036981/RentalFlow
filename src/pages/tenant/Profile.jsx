import React, { useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { mockTenants } from '../../data/tenants';
import { Card, CardContent } from '../../components/common/Card';
import { UserCircle, Phone, Mail, Building2, MapPin } from 'lucide-react';

export default function TenantProfile() {
  const { user } = useAuth();
  
  // Find full profile from mockTenants based on name (simulating DB fetch)
  const tenant = useMemo(() => mockTenants.find(t => t.name === user?.name) || mockTenants[0], [user]);

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-12">
      <div className="border-b border-border pb-4">
        <h2 className="text-2xl font-bold text-foreground">My Profile</h2>
        <p className="text-secondary mt-1">Manage your account and contact information.</p>
      </div>

      <Card>
        <CardContent className="p-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-8 border-b border-border text-center sm:text-left">
            <div className="bg-primary/10 p-6 rounded-full shrink-0">
              <UserCircle className="h-20 w-20 text-primary" />
            </div>
            <div className="pt-2">
              <h3 className="text-3xl font-bold text-foreground">{tenant.name}</h3>
              <p className="text-sm text-secondary mt-1 font-medium capitalize">
                Registered Tenant
              </p>
              
              <div className="mt-4 flex items-center justify-center sm:justify-start gap-2 bg-orange-50 text-orange-900 px-4 py-2 rounded-lg border border-orange-200 w-max mx-auto sm:mx-0">
                <Building2 className="h-4 w-4" />
                <span className="font-bold text-sm">{tenant.property} — Unit {tenant.unit}</span>
              </div>
            </div>
          </div>

          <div className="pt-8 space-y-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-secondary">Contact Information</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="bg-background border border-border p-2.5 rounded-lg">
                  <Phone className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1">Phone Number</p>
                  <p className="font-medium text-foreground">{tenant.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-background border border-border p-2.5 rounded-lg">
                  <Mail className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1">Email Address</p>
                  <p className="font-medium text-foreground">{tenant.email}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
