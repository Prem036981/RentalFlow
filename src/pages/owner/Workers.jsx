import React, { useState } from 'react';
import { mockWorkers } from '../../data/workers';
import { Card, CardContent } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { useComplaints } from '../../context/ComplaintContext';
import { UserCircle, Phone, Star, Wrench, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function Workers() {
  const { complaints } = useComplaints();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredWorkers = mockWorkers.filter(w => 
    w.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Maintenance Team</h2>
          <p className="text-secondary mt-1">Manage your active maintenance workers and vendors.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <input 
          type="text" 
          placeholder="Search workers by name or role..." 
          className="w-full sm:max-w-md px-4 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorkers.map(worker => {
          // Dynamically calculate active tasks for this worker
          const activeTasks = complaints.filter(c => c.worker === worker.name && c.status !== 'Completed').length;
          
          return (
            <Card key={worker.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 border-b border-border pb-4 mb-4">
                  <div className="bg-primary/10 p-3 rounded-full shrink-0">
                    <UserCircle className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg text-foreground truncate">{worker.name}</h3>
                    <p className="text-sm font-medium text-secondary mt-0.5">{worker.role}</p>
                    <div className="flex items-center gap-1 mt-2 bg-orange-50 text-orange-800 px-2 py-0.5 rounded w-max">
                      <Star className="h-3 w-3 fill-orange-400 text-orange-400" />
                      <span className="text-xs font-bold">{worker.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="h-4 w-4 text-secondary shrink-0" />
                    <span className="text-foreground">{worker.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Wrench className="h-4 w-4 text-secondary shrink-0" />
                    <span className="text-foreground">{activeTasks} Active {activeTasks === 1 ? 'Task' : 'Tasks'}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex gap-3">
                  <Button variant="outline" className="flex-1 bg-background text-xs">
                    View History
                  </Button>
                  <Button className="flex-1 text-xs">
                    Contact
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {filteredWorkers.length === 0 && (
          <div className="col-span-full py-12 text-center text-secondary border-2 border-dashed border-border rounded-xl">
            <UserCircle className="h-10 w-10 mx-auto mb-3 opacity-20" />
            <p className="font-medium text-foreground">No workers found</p>
            <p className="text-sm mt-1">Try adjusting your search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
}
