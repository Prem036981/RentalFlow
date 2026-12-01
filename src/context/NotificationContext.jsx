import React, { createContext, useContext, useState } from 'react';
import { mockNotifications } from '../data/notifications';
import { useAuth } from './AuthContext';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth();
  
  // Hold notifications in state so we can mutate read status
  const [notifications, setNotifications] = useState(mockNotifications);

  // Derive notifications specific to the current role
  // In a real app, the backend would only send role-specific notifications.
  const myNotifications = notifications.filter(n => {
    if (user?.role === 'tenant') return n.type !== 'system';
    if (user?.role === 'worker') return n.type === 'maintenance';
    return true; // Owner sees all
  });

  const unreadCount = myNotifications.filter(n => n.unread).length;

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, unread: false } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => {
      // Only mark as read if it belongs to the current user's view
      if (myNotifications.some(myN => myN.id === n.id)) {
        return { ...n, unread: false };
      }
      return n;
    }));
  };

  // Allow triggering simulated notifications from frontend actions
  const addNotification = (notification) => {
    setNotifications(prev => [{
      id: `n${Date.now()}`,
      unread: true,
      time: 'Just now',
      ...notification
    }, ...prev]);
  };

  return (
    <NotificationContext.Provider value={{ 
      notifications: myNotifications, 
      unreadCount, 
      markAsRead, 
      markAllAsRead,
      addNotification
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);
