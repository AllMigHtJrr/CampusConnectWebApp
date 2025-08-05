import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const NotificationToast = ({ 
  notifications = [], 
  onDismiss = () => {},
  onAction = () => {} 
}) => {
  const [visibleNotifications, setVisibleNotifications] = useState([]);

  useEffect(() => {
    setVisibleNotifications(notifications);
  }, [notifications]);

  const handleDismiss = (id) => {
    setVisibleNotifications(prev => prev?.filter(notification => notification?.id !== id));
    onDismiss(id);
  };

  const handleAction = (notification) => {
    onAction(notification);
    handleDismiss(notification?.id);
  };

  const getToastStyles = (type) => {
    const baseStyles = "flex items-start gap-3 p-4 rounded-lg shadow-modal border backdrop-blur-sm";
    
    switch (type) {
      case 'success':
        return `${baseStyles} bg-success/10 border-success/20 text-success-foreground`;
      case 'warning':
        return `${baseStyles} bg-warning/10 border-warning/20 text-warning-foreground`;
      case 'error':
        return `${baseStyles} bg-error/10 border-error/20 text-error-foreground`;
      case 'info':
      default:
        return `${baseStyles} bg-accent/10 border-accent/20 text-accent-foreground`;
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return 'CheckCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'error':
        return 'XCircle';
      case 'info':
      default:
        return 'Info';
    }
  };

  const getIconColor = (type) => {
    switch (type) {
      case 'success':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'error':
        return 'text-error';
      case 'info':
      default:
        return 'text-accent';
    }
  };

  if (visibleNotifications?.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-1100 space-y-3 w-80 max-w-[calc(100vw-2rem)] sm:w-96">
      {visibleNotifications?.map((notification) => (
        <div
          key={notification?.id}
          className={`${getToastStyles(notification?.type)} animate-fade-in`}
        >
          {/* Icon */}
          <div className="flex-shrink-0 mt-0.5">
            <Icon 
              name={getIcon(notification?.type)} 
              size={20} 
              className={getIconColor(notification?.type)}
            />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {notification?.title && (
              <h4 className="text-sm font-semibold text-foreground mb-1">
                {notification?.title}
              </h4>
            )}
            <p className="text-sm text-muted-foreground leading-relaxed">
              {notification?.message}
            </p>
            
            {/* Action Button */}
            {notification?.action && (
              <div className="mt-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleAction(notification)}
                  className="text-xs"
                >
                  {notification?.action?.label}
                </Button>
              </div>
            )}
          </div>

          {/* Dismiss Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleDismiss(notification?.id)}
            className="flex-shrink-0 h-6 w-6 text-muted-foreground hover:text-foreground"
          >
            <Icon name="X" size={14} />
          </Button>
        </div>
      ))}
    </div>
  );
};

// Auto-dismiss hook for notifications
export const useNotificationToast = (duration = 5000) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (notification) => {
    const id = Date.now() + Math.random();
    const newNotification = { ...notification, id };
    
    setNotifications(prev => [...prev, newNotification]);

    // Auto-dismiss after duration
    if (duration > 0) {
      setTimeout(() => {
        setNotifications(prev => prev?.filter(n => n?.id !== id));
      }, duration);
    }

    return id;
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev?.filter(n => n?.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return {
    notifications,
    addNotification,
    removeNotification,
    clearAll
  };
};

export default NotificationToast;