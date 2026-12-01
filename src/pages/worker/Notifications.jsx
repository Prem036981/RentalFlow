import React from 'react';
import { useNotifications } from '../../context/NotificationContext';
import { Card, CardContent } from '../../components/common/Card';
import { Bell, Wrench, CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/common/Button';

export default function WorkerNotifications() {
  const { notifications, markAsRead, markAllAsRead, unreadCount } = useNotifications();

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Notifications</h2>
          <p className="text-secondary mt-1">Updates on your maintenance tasks and schedules.</p>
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
                className={`p-6 transition-colors cursor-pointer ${note.unread ? 'bg-orange-50/50' : 'hover:bg-background/50'}`}
                onClick={() => { if(note.unread) markAsRead(note.id); }}
              >
                <div className="flex gap-4">
                  <div className="bg-orange-100 p-3 rounded-full shrink-0 h-min">
                    <Wrench className="h-5 w-5 text-orange-700" />
                  </div>
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <h4 className={`text-base text-foreground ${note.unread ? 'font-bold' : 'font-medium'}`}>{note.title}</h4>
                      {note.unread && <span className="bg-orange-500 h-2.5 w-2.5 rounded-full shrink-0 mt-1.5"></span>}
                    </div>
                    <p className="text-sm text-secondary mb-2">{note.message}</p>
                    <span className="text-xs font-bold text-secondary/60 uppercase tracking-wider">{note.time}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-secondary">
              <Bell className="h-10 w-10 mx-auto mb-4 opacity-20" />
              <p className="font-medium">No notifications yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
