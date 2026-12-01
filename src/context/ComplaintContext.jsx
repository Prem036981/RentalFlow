import React, { createContext, useContext, useState, useMemo } from 'react';
import { mockComplaints } from '../data/complaints';
import { mockTenants } from '../data/tenants';

const ComplaintContext = createContext();

export const ComplaintProvider = ({ children }) => {
  const [complaints, setComplaints] = useState(() => {
    return mockComplaints.map(complaint => {
      const tenant = mockTenants.find(t => t.name === complaint.tenantName && t.unit === complaint.unit);
      return {
        ...complaint,
        tenantId: tenant?.id || '',
        propertyId: tenant?.propertyId || '',
        property: tenant?.property || 'Unknown Property'
      };
    });
  });

  const updateComplaintStatus = (id, newStatus) => {
    setComplaints(prev => prev.map(c => 
      c.id === id ? { ...c, status: newStatus } : c
    ));
  };

  const assignWorkerToComplaint = (id, workerName) => {
    setComplaints(prev => prev.map(c => 
      c.id === id ? { ...c, worker: workerName, status: c.status === 'New' ? 'Assigned' : c.status } : c
    ));
  };

  const addComplaint = (newComplaint) => {
    setComplaints(prev => [newComplaint, ...prev]);
  };

  return (
    <ComplaintContext.Provider value={{ complaints, updateComplaintStatus, assignWorkerToComplaint, addComplaint }}>
      {children}
    </ComplaintContext.Provider>
  );
};

export const useComplaints = () => useContext(ComplaintContext);
