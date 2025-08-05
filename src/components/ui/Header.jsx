import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ 
  user = { name: 'John Doe', avatar: null, role: 'student' },
  notifications = { notices: 3, messages: 1, groups: 0 },
  onLogout = () => {},
  onToggleSidebar = () => {},
  isSidebarOpen = false
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();

  const totalNotifications = notifications?.notices + notifications?.messages + notifications?.groups;

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    setShowUserMenu(false);
  };

  const handleUserMenuClick = () => {
    setShowUserMenu(!showUserMenu);
    setShowNotifications(false);
  };

  const getPageTitle = () => {
    const pathTitles = {
      '/student-dashboard': 'Dashboard',
      '/notices-management': 'Notices',
      '/academic-materials-repository': 'Materials',
      '/timetable-calendar': 'Timetable',
      '/user-profile-settings': 'Profile'
    };
    return pathTitles?.[location.pathname] || 'Campus Connect';
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-200 bg-background border-b border-border">
      <div className="flex items-center justify-between h-16 px-4">
        {/* Left Section - Mobile Menu & Title */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleSidebar}
            className="lg:hidden"
          >
            <Icon name="Menu" size={20} />
          </Button>
          
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold text-foreground lg:hidden">
              {getPageTitle()}
            </h1>
          </div>
        </div>

        {/* Right Section - Notifications & User Menu */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleNotificationClick}
              className="relative"
            >
              <Icon name="Bell" size={20} />
              {totalNotifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                  {totalNotifications > 9 ? '9+' : totalNotifications}
                </span>
              )}
            </Button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 top-12 w-80 bg-popover border border-border rounded-lg shadow-modal z-50">
                <div className="p-4 border-b border-border">
                  <h3 className="font-semibold text-popover-foreground">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications?.notices > 0 && (
                    <div className="p-3 border-b border-border hover:bg-muted transition-colors duration-150">
                      <div className="flex items-center gap-3">
                        <div className="bg-accent/10 p-2 rounded-full">
                          <Icon name="Bell" size={16} className="text-accent" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-popover-foreground">
                            {notifications?.notices} new notices
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Check the latest campus announcements
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {notifications?.messages > 0 && (
                    <div className="p-3 border-b border-border hover:bg-muted transition-colors duration-150">
                      <div className="flex items-center gap-3">
                        <div className="bg-success/10 p-2 rounded-full">
                          <Icon name="MessageSquare" size={16} className="text-success" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-popover-foreground">
                            {notifications?.messages} new messages
                          </p>
                          <p className="text-xs text-muted-foreground">
                            You have unread messages
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {totalNotifications === 0 && (
                    <div className="p-6 text-center">
                      <Icon name="Bell" size={32} className="text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">No new notifications</p>
                    </div>
                  )}
                </div>
                {totalNotifications > 0 && (
                  <div className="p-3 border-t border-border">
                    <Button variant="ghost" size="sm" className="w-full">
                      Mark all as read
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              onClick={handleUserMenuClick}
              className="flex items-center gap-2 px-3"
            >
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>
              <span className="hidden sm:block text-sm font-medium text-foreground">
                {user?.name}
              </span>
              <Icon name="ChevronDown" size={16} className="hidden sm:block" />
            </Button>

            {/* User Dropdown */}
            {showUserMenu && (
              <div className="absolute right-0 top-12 w-56 bg-popover border border-border rounded-lg shadow-modal z-50">
                <div className="p-3 border-b border-border">
                  <p className="font-medium text-popover-foreground">{user?.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
                </div>
                
                <div className="py-2">
                  <button className="w-full px-3 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors duration-150 flex items-center gap-2">
                    <Icon name="User" size={16} />
                    Profile Settings
                  </button>
                  <button className="w-full px-3 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors duration-150 flex items-center gap-2">
                    <Icon name="Settings" size={16} />
                    Preferences
                  </button>
                  <button className="w-full px-3 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors duration-150 flex items-center gap-2">
                    <Icon name="HelpCircle" size={16} />
                    Help & Support
                  </button>
                </div>
                
                <div className="border-t border-border py-2">
                  <button 
                    onClick={onLogout}
                    className="w-full px-3 py-2 text-left text-sm text-error hover:bg-error/10 transition-colors duration-150 flex items-center gap-2"
                  >
                    <Icon name="LogOut" size={16} />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Click outside to close dropdowns */}
      {(showNotifications || showUserMenu) && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setShowNotifications(false);
            setShowUserMenu(false);
          }}
        />
      )}
    </header>
  );
};

export default Header;