import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useComplaints } from '../../context/ComplaintContext';
import { mockTenants } from '../../data/tenants';
import { Card, CardContent } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { ArrowLeft, Image as ImageIcon, Video, X } from 'lucide-react';

export default function NewComplaint() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addComplaint } = useComplaints();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    priority: 'Medium',
    description: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageUploaded, setImageUploaded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.category || !formData.description) {
      toast({ title: 'Error', message: 'Please fill out all required fields.', type: 'error' });
      return;
    }

    setIsSubmitting(true);
    
    const tenant = mockTenants.find(t => t.name === user?.name) || mockTenants[0];
    
    const newComplaint = {
      id: `c${Date.now()}`,
      tenantName: tenant.name,
      unit: tenant.unit,
      property: tenant.property,
      propertyId: tenant.propertyId,
      title: formData.title,
      description: formData.description,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'New',
      priority: formData.priority,
      category: formData.category,
      worker: null,
    };

    addComplaint(newComplaint);
    setIsSubmitting(false);
    
    toast({
      title: 'Complaint Filed',
      message: 'Your issue has been reported to management.',
      type: 'success'
    });
    navigate('/tenant/complaints');
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-12">
      <div className="flex items-center gap-4 border-b border-border pb-4">
        <Button variant="ghost" size="sm" className="px-2" onClick={() => navigate('/tenant/complaints')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-foreground">File New Issue</h2>
          <p className="text-secondary mt-1">Provide details about the maintenance problem.</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="space-y-1">
              <label className="text-sm font-semibold text-foreground">Issue Title <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                placeholder="e.g. Broken AC in bedroom" 
                className="w-full px-4 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-foreground">Category <span className="text-red-500">*</span></label>
                <select 
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  <option value="">Select category...</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Water">Water</option>
                  <option value="Appliance">Appliance</option>
                  <option value="Structural">Structural</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-semibold text-foreground">Priority <span className="text-red-500">*</span></label>
                <select 
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow"
                  value={formData.priority}
                  onChange={(e) => setFormData({...formData, priority: e.target.value})}
                >
                  <option value="Low">Low (Not urgent)</option>
                  <option value="Medium">Medium (Needs attention soon)</option>
                  <option value="High">High (Emergency)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-foreground">Detailed Description <span className="text-red-500">*</span></label>
              <textarea 
                rows="4"
                placeholder="Please describe the issue in detail..." 
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow resize-none"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Attach Media</label>
              {!imageUploaded ? (
                <div className="flex flex-col sm:flex-row gap-4">
                  <div 
                    className="flex-1 border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-background/50 hover:border-primary/50 transition-colors"
                    onClick={() => setImageUploaded(true)}
                  >
                    <ImageIcon className="h-6 w-6 text-secondary mb-2" />
                    <span className="text-sm font-medium text-foreground">Upload Photo</span>
                    <span className="text-xs text-secondary mt-1">PNG, JPG up to 5MB</span>
                  </div>
                  <div className="flex-1 border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-background/50 hover:border-primary/50 transition-colors opacity-60">
                    <Video className="h-6 w-6 text-secondary mb-2" />
                    <span className="text-sm font-medium text-foreground">Upload Video</span>
                    <span className="text-xs text-secondary mt-1">MP4 up to 10MB</span>
                  </div>
                </div>
              ) : (
                <div className="border border-border rounded-lg p-3 flex items-center justify-between bg-background w-full sm:w-1/2">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-black/10 rounded flex items-center justify-center">
                      <ImageIcon className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">issue_photo.jpg</p>
                      <p className="text-xs text-secondary">1.2 MB</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-red-500 hover:bg-red-50 px-2" onClick={() => setImageUploaded(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            <div className="pt-6 flex gap-4 border-t border-border">
              <Button type="button" variant="outline" className="flex-1" onClick={() => navigate('/tenant/complaints')}>
                Cancel
              </Button>
              <Button type="submit" className="flex-1" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Request'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
