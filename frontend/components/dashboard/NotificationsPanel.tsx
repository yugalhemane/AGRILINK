'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bell, Check, X, MessageSquare, Package, DollarSign, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

interface Notification {
  id: string;
  type: 'bid' | 'message' | 'listing' | 'payment' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionRequired?: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'bid',
    title: 'New Bid Received',
    message: 'Agri Traders Ltd placed a bid of ₹2,200 per quintal on your wheat listing',
    timestamp: '2 hours ago',
    read: false,
    actionRequired: true
  },
  {
    id: '2',
    type: 'message',
    title: 'New Message',
    message: 'Rajesh Kumar sent you a message about rice quality',
    timestamp: '4 hours ago',
    read: false
  },
  {
    id: '3',
    type: 'payment',
    title: 'Payment Received',
    message: 'Payment of ₹1,05,000 has been credited to your account',
    timestamp: '1 day ago',
    read: true
  },
  {
    id: '4',
    type: 'listing',
    title: 'Listing Approved',
    message: 'Your cotton listing has been approved and is now live',
    timestamp: '2 days ago',
    read: true
  },
  {
    id: '5',
    type: 'system',
    title: 'Profile Verification',
    message: 'Please complete your profile verification to access all features',
    timestamp: '3 days ago',
    read: false,
    actionRequired: true
  }
];

interface NotificationsPanelProps {
  fullView?: boolean;
}

const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ fullView = false }) => {
  const [notifications, setNotifications] = useState(mockNotifications);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'bid': return <DollarSign className="h-4 w-4 text-[#68dba9]" />;
      case 'message': return <MessageSquare className="h-4 w-4 text-[#c0c1ff]" />;
      case 'listing': return <Package className="h-4 w-4 text-[#7dffa2]" />;
      case 'payment': return <DollarSign className="h-4 w-4 text-[#68dba9]" />;
      case 'system': return <AlertTriangle className="h-4 w-4 text-amber-400" />;
      default: return <Bell className="h-4 w-4 text-on-surface-variant" />;
    }
  };

  const markAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
    toast.success('Notification marked as read');
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
    toast.success('All notifications marked as read');
  };

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev =>
      prev.filter(notif => notif.id !== notificationId)
    );
    toast.success('Notification deleted');
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  if (!fullView) {
    return (
      <div className="glass-card rounded-2xl border border-outline-variant/20 bg-surface-container-low/40 p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center font-outfit font-extrabold text-white text-base">
            <Bell className="mr-2 h-5 w-5 text-[#68dba9]" />
            Notifications
          </div>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-bold">
              {unreadCount}
            </span>
          )}
        </div>
        <div className="space-y-3">
          {notifications.slice(0, 3).map((notification) => (
            <div
              key={notification.id}
              className={`p-3 border rounded-xl transition-all duration-300 ${
                !notification.read 
                  ? 'bg-[#68dba9]/5 border-[#68dba9]/20' 
                  : 'bg-surface-container/20 border-outline-variant/10'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-surface-container-high/60 border border-outline-variant/10 shrink-0">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-outfit font-bold text-sm text-white">{notification.title}</p>
                  <p className="text-xs text-on-surface-variant truncate mt-0.5">{notification.message}</p>
                  <p className="text-[10px] text-on-surface-variant/70 mt-1 font-inter">{notification.timestamp}</p>
                </div>
                {!notification.read && (
                  <div className="w-2.5 h-2.5 bg-[#68dba9] rounded-full shadow-lg shadow-[#68dba9]/30 mt-1 shrink-0"></div>
                )}
              </div>
            </div>
          ))}
        </div>
        <Button 
          variant="outline" 
          className="w-full mt-4 border-outline-variant/20 hover:border-[#68dba9]/30 hover:bg-[#68dba9]/10 text-white rounded-xl text-xs font-bold"
        >
          View All Notifications
        </Button>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl border border-outline-variant/20 bg-surface-container-low/40 p-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="font-outfit text-2xl font-extrabold text-white flex items-center gap-2">
          <Bell className="h-6 w-6 text-[#68dba9]" />
          All Notifications ({notifications.length})
        </h2>
        {unreadCount > 0 && (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={markAllAsRead}
            className="border-[#68dba9]/20 hover:border-[#68dba9]/30 hover:bg-[#68dba9]/10 text-white rounded-xl text-xs font-bold px-4"
          >
            Mark All Read
          </Button>
        )}
      </div>

      <ScrollArea className="h-[600px] pr-2">
        <div className="p-1 space-y-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-5 rounded-2xl border transition-all duration-300 relative ${
                !notification.read 
                  ? 'bg-[#68dba9]/5 border-[#68dba9]/20' 
                  : 'bg-surface-container/20 border-outline-variant/10'
              } ${notification.actionRequired ? 'border-l-4 border-l-amber-500' : ''}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start space-x-3.5 flex-1 min-w-0">
                  <div className="p-2.5 rounded-xl bg-surface-container-high/60 border border-outline-variant/10 shrink-0">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <h3 className="font-outfit font-bold text-base text-white leading-tight">
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <span className="px-2 py-0.5 rounded bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20 text-[10px] font-bold uppercase tracking-wider">
                          New
                        </span>
                      )}
                      {notification.actionRequired && (
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-bold uppercase tracking-wider">
                          Action Required
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-on-surface-variant font-inter leading-relaxed">{notification.message}</p>
                    <p className="text-[10px] text-on-surface-variant/70 mt-2 font-inter">{notification.timestamp}</p>
                  </div>
                </div>

                <div className="flex space-x-1.5 shrink-0">
                  {!notification.read && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => markAsRead(notification.id)}
                      className="h-8 w-8 p-0 text-on-surface-variant hover:text-[#68dba9] hover:bg-[#68dba9]/10 rounded-lg"
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteNotification(notification.id)}
                    className="h-8 w-8 p-0 text-on-surface-variant hover:text-red-500 hover:bg-red-500/10 rounded-lg"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {notification.actionRequired && (
                <div className="mt-4 pt-4 border-t border-outline-variant/10">
                  <div className="flex space-x-3">
                    <button 
                      className="px-4 py-2 bg-gradient-to-r from-[#68dba9] to-[#7dffa2] text-[#003825] font-inter font-bold rounded-xl shadow-md hover:opacity-95 transition-all text-xs"
                    >
                      Take Action
                    </button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-outline-variant/20 hover:border-white/20 text-white rounded-xl text-xs font-bold px-4"
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default NotificationsPanel;