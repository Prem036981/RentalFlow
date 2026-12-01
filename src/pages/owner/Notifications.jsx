import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotifications } from '../../context/NotificationContext';
import { Card, CardContent } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Bell, Wrench, IndianRupee, FileText, CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';

export default function OwnerNotifications() {
  const navigate = useNavigate();
  const { notifications, markAsRead, markAllAsRead, unreadCount } = useNotifications();

  const getIcon = (type) => {
    switch (type) {
      case 'maintenance': return <Wrench className="h-5 w-5 text-orange-700" />;
      case 'payment': return <IndianRupee className="h-5 w-5 text-green-700" />;
      case 'system': return <FileText className="h-5 w-5 text-blue-700" />;
      default: return <Bell className="h-5 w-5 text-secondary" />;
    }
  };

  const getIconBg = (type) => {
    switch (type) {
      case 'maintenance': return 'bg-orange-100';
      case 'payment': return 'bg-green-100';
      case 'system': return 'bg-blue-100';
      default: return 'bg-background border border-border';
    }
  };

  const handleNotificationClick = (note) => {
    if (note.unread) markAsRead(note.id);
    
    // Navigate based on type
    if (note.type === 'maintenance') navigate('/owner/complaints');
    else if (note.type === 'payment') navigate('/owner/rent');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Notifications</h2>
          <p className="text-secondary mt-1">Stay updated on your properties.</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" onClick={markAllAsRead}>
            <CheckCircle2 className="h-4 w-4 mr-2" /> Mark all as read
          </Button>
        )}
      </div>

      <Card>
        <CardContent className="p-0 divide-y divide-border">
          {notifications.length > 0 ? (
            notifications.map(note => (
              <div 
                key={note.id} 
                className={`p-6 transition-colors cursor-pointer ${note.unread ? 'bg-primary/5 hover:bg-primary/10' : 'hover:bg-background/50'}`}
                onClick={() => handleNotificationClick(note)}
              >
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div className="flex gap-4">
                    <div className={`p-3 rounded-full shrink-0 h-min ${getIconBg(note.type)}`}>
                      {getIcon(note.type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className={`text-base text-foreground ${note.unread ? 'font-bold' : 'font-medium'}`}>{note.title}</h4>
                        {note.unread && <span className="bg-primary h-2 w-2 rounded-full shrink-0"></span>}
                      </div>
                      <p className="text-sm text-secondary mb-2">{note.message}</p>
                      <span className="text-xs font-bold text-secondary/60 uppercase tracking-wider">{note.time}</span>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-secondary/50 shrink-0 hidden sm:block" />
                </div>
              </div>
            ))
          ) : (
            <div className="p-16 text-center text-secondary">
              <Bell className="h-12 w-12 mx-auto mb-4 opacity-20" />
              <h3 className="text-lg font-bold text-foreground">No notifications</h3>
              <p className="mt-1">You're all caught up!</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
