import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import AppLayout from './components/layout/AppLayout';

// Pages
import Login from './pages/auth/Login';
import AuthPage from './pages/auth/AuthPage';
import OwnerDashboard from './pages/owner/Dashboard';
import Properties from './pages/owner/Properties';
import Units from './pages/owner/Units';
import Tenants from './pages/owner/Tenants';
import TenantDetails from './pages/owner/TenantDetails';
import Rent from './pages/owner/Rent';
import Payments from './pages/owner/Payments';
import Utilities from './pages/owner/Utilities';
import Complaints from './pages/owner/Complaints';
import Maintenance from './pages/owner/Maintenance';

import Reports from './pages/owner/Reports';
import OwnerNotifications from './pages/owner/Notifications';
import Workers from './pages/owner/Workers';

import WorkerDashboard from './pages/worker/Dashboard';
import WorkerTasks from './pages/worker/Tasks';
import WorkerTaskDetails from './pages/worker/TaskDetails';
import WorkerNotifications from './pages/worker/Notifications';
import WorkerProfile from './pages/worker/Profile';

import TenantDashboard from './pages/tenant/Dashboard';
import TenantRent from './pages/tenant/Rent';
import TenantUtilities from './pages/tenant/Utilities';
import TenantPayments from './pages/tenant/Payments';
import TenantComplaints from './pages/tenant/Complaints';
import TenantNewComplaint from './pages/tenant/NewComplaint';
import TenantNotifications from './pages/tenant/Notifications';
import TenantProfile from './pages/tenant/Profile';

import { ComplaintProvider } from './context/ComplaintContext';
import { NotificationProvider } from './context/NotificationContext';

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <NotificationProvider>
          <ComplaintProvider>
          <Router>
            <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/auth/:role" element={<AuthPage />} />
            
            {/* Owner Routes */}
            <Route path="/owner/dashboard" element={<AppLayout><OwnerDashboard /></AppLayout>} />
            <Route path="/owner/properties" element={<AppLayout><Properties /></AppLayout>} />
            <Route path="/owner/properties/:id/units" element={<AppLayout><Units /></AppLayout>} />
            <Route path="/owner/tenants" element={<AppLayout><Tenants /></AppLayout>} />
            <Route path="/owner/tenants/:id" element={<AppLayout><TenantDetails /></AppLayout>} />
            <Route path="/owner/rent" element={<AppLayout><Rent /></AppLayout>} />
            <Route path="/owner/payments" element={<AppLayout><Payments /></AppLayout>} />
            <Route path="/owner/utilities" element={<AppLayout><Utilities /></AppLayout>} />
            <Route path="/owner/complaints" element={<AppLayout><Complaints /></AppLayout>} />
            <Route path="/owner/maintenance" element={<AppLayout><Maintenance /></AppLayout>} />
            <Route path="/owner/reports" element={<AppLayout><Reports /></AppLayout>} />
            <Route path="/owner/notifications" element={<AppLayout><OwnerNotifications /></AppLayout>} />
            <Route path="/owner/workers" element={<AppLayout><Workers /></AppLayout>} />

          {/* Tenant Routes */}
          <Route path="/tenant/dashboard" element={<AppLayout><TenantDashboard /></AppLayout>} />
          <Route path="/tenant/rent" element={<AppLayout><TenantRent /></AppLayout>} />
          <Route path="/tenant/utilities" element={<AppLayout><TenantUtilities /></AppLayout>} />
          <Route path="/tenant/payments" element={<AppLayout><TenantPayments /></AppLayout>} />
          <Route path="/tenant/complaints" element={<AppLayout><TenantComplaints /></AppLayout>} />
          <Route path="/tenant/complaints/new" element={<AppLayout><TenantNewComplaint /></AppLayout>} />
          <Route path="/tenant/notifications" element={<AppLayout><TenantNotifications /></AppLayout>} />
          <Route path="/tenant/profile" element={<AppLayout><TenantProfile /></AppLayout>} />

          {/* Worker Routes */}
          <Route path="/worker/dashboard" element={<AppLayout><WorkerDashboard /></AppLayout>} />
          <Route path="/worker/tasks" element={<AppLayout><WorkerTasks /></AppLayout>} />
          <Route path="/worker/tasks/:id" element={<AppLayout><WorkerTaskDetails /></AppLayout>} />
          <Route path="/worker/notifications" element={<AppLayout><WorkerNotifications /></AppLayout>} />
          <Route path="/worker/profile" element={<AppLayout><WorkerProfile /></AppLayout>} />

          {/* Default Route */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
      </ComplaintProvider>
      </NotificationProvider>
      </ToastProvider>
    </AuthProvider>
  );
}
