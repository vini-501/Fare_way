'use client';

import { AlertCircle, Bell, CheckCircle, X } from 'lucide-react';
import { useState } from 'react';

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  dismissible?: boolean;
}

interface NotificationBannerProps {
  notification: Notification;
  onDismiss?: () => void;
}

export function NotificationBanner({
  notification,
  onDismiss,
}: NotificationBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  const bgColors = {
    info: 'bg-blue-50 border-blue-200',
    success: 'bg-green-50 border-green-200',
    warning: 'bg-yellow-50 border-yellow-200',
    error: 'bg-red-50 border-red-200',
  };

  const iconColors = {
    info: 'text-blue-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600',
  };

  const icons = {
    info: <AlertCircle className="w-5 h-5" />,
    success: <CheckCircle className="w-5 h-5" />,
    warning: <AlertCircle className="w-5 h-5" />,
    error: <AlertCircle className="w-5 h-5" />,
  };

  return (
    <div className={`border rounded-lg p-4 mb-4 flex items-start gap-3 ${bgColors[notification.type]}`}>
      <div className={`flex-shrink-0 ${iconColors[notification.type]}`}>
        {icons[notification.type]}
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-foreground">{notification.title}</h3>
        <p className="text-sm text-muted-foreground">{notification.message}</p>
      </div>
      {notification.dismissible !== false && (
        <button
          onClick={handleDismiss}
          className="flex-shrink-0 text-muted-foreground hover:text-foreground"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

interface NotificationStackProps {
  notifications: Notification[];
  onDismiss?: (id: string) => void;
}

export function NotificationStack({
  notifications,
  onDismiss,
}: NotificationStackProps) {
  return (
    <div className="space-y-3">
      {notifications.map((notification) => (
        <NotificationBanner
          key={notification.id}
          notification={notification}
          onDismiss={() => onDismiss?.(notification.id)}
        />
      ))}
    </div>
  );
}
