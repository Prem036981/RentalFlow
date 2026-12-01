import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { mockWorkers } from '../../data/workers';
import { Card, CardContent } from '../../components/common/Card';
import { UserCircle, Phone, Star, Wrench, Briefcase } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  
  // Find full profile from mockWorkers based on name (simulating DB fetch)
  const workerProfile = mockWorkers.find(w => w.name === user?.name) || {
    name: user?.name,
    role: 'Maintenance Worker',
    phone: 'Not provided',
    rating: 'N/A'
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-12">
      <div className="border-b border-border pb-4">
        <h2 className="text-2xl font-bold text-foreground">My Profile</h2>
        <p className="text-secondary mt-1">Manage your professional information.</p>
      </div>

      <Card>
        <CardContent className="p-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-8 border-b border-border text-center sm:text-left">
            <div className="bg-primary/10 p-6 rounded-full shrink-0">
              <UserCircle className="h-20 w-20 text-primary" />
            </div>
            <div className="pt-2">
              <h3 className="text-3xl font-bold text-foreground">{workerProfile.name}</h3>
              <p className="text-lg text-secondary mt-1 font-medium flex items-center justify-center sm:justify-start gap-2">
                <Wrench className="h-5 w-5" /> {workerProfile.role}
              </p>
              
              <div className="mt-4 flex items-center justify-center sm:justify-start gap-2 bg-orange-50 text-orange-800 px-3 py-1.5 rounded-full w-max mx-auto sm:mx-0">
                <Star className="h-4 w-4 fill-orange-400 text-orange-400" />
                <span className="font-bold text-sm">{workerProfile.rating} Rating</span>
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
                  <p className="font-medium text-foreground">{workerProfile.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-background border border-border p-2.5 rounded-lg">
                  <Briefcase className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1">Specialization</p>
                  <p className="font-medium text-foreground">{workerProfile.role}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
