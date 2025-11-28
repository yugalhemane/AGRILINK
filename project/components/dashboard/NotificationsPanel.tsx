'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
      case 'bid': return <DollarSign className="h-4 w-4 text-green-600" />;
      case 'message': return <MessageSquare className="h-4 w-4 text-blue-600" />;
      case 'listing': return <Package className="h-4 w-4 text-purple-600" />;
      case 'payment': return <DollarSign className="h-4 w-4 text-green-600" />;
      case 'system': return <AlertTriangle className="h-4 w-4 text-amber-600" />;
      default: return <Bell className="h-4 w-4 text-gray-600" />;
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
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Bell className="mr-2 h-5 w-5" />
              Notifications
            </div>
            {unreadCount > 0 && (
              <Badge className="bg-red-100 text-red-800">
                {unreadCount}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {notifications.slice(0, 3).map((notification) => (
              <div
                key={notification.id}
                className={`p-3 border rounded-lg ${
                  !notification.read ? 'bg-blue-50 border-blue-200' : 'bg-gray-50'
                }`}
              >
                <div className="flex items-start space-x-3">
                  {getNotificationIcon(notification.type)}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{notification.title}</p>
                    <p className="text-xs text-gray-600 truncate">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{notification.timestamp}</p>
                  </div>
                  {!notification.read && (
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4">
            View All Notifications
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Bell className="mr-2 h-5 w-5" />
            All Notifications ({notifications.length})
          </CardTitle>
          <div className="flex space-x-2">
            {unreadCount > 0 && (
              <Button variant="outline" size="sm" onClick={markAllAsRead}>
                Mark All Read
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[600px]">
          <div className="p-4 space-y-3">
            {notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`border ${
                  !notification.read ? 'bg-blue-50 border-blue-200' : ''
                } ${notification.actionRequired ? 'border-l-4 border-l-amber-500' : ''}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      {getNotificationIcon(notification.type)}
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-sm">{notification.title}</h3>
                          {!notification.read && (
                            <Badge className="bg-blue-100 text-blue-800 text-xs">New</Badge>
                          )}
                          {notification.actionRequired && (
                            <Badge className="bg-amber-100 text-amber-800 text-xs">Action Required</Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                        <p className="text-xs text-gray-500">{notification.timestamp}</p>
                      </div>
                    </div>

                    <div className="flex space-x-1 ml-2">
                      {!notification.read && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => markAsRead(notification.id)}
                          className="h-8 w-8 p-0"
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteNotification(notification.id)}
                        className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {notification.actionRequired && (
                    <div className="mt-3 pt-3 border-t">
                      <div className="flex space-x-2">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          Take Action
                        </Button>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default NotificationsPanel;