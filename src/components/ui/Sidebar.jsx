import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ 
  isOpen = false, 
  onClose = () => {},
  user = { role: 'student' }
}) => {
  const location = useLocation();

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/student-dashboard',
      icon: 'LayoutDashboard',
      role: 'both',
      tooltip: 'Academic overview and quick access'
    },
    {
      label: 'Notices',
      path: '/notices-management',
      icon: 'Bell',
      role: 'both',
      tooltip: 'Campus announcements and updates'
    },
    {
      label: 'Materials',
      path: '/academic-materials-repository',
      icon: 'BookOpen',
      role: 'both',
      tooltip: 'Course materials and resources'
    },
    {
      label: 'Timetable',
      path: '/timetable-calendar',
      icon: 'Calendar',
      role: 'both',
      tooltip: 'Schedule and calendar events'
    },
    {
      label: 'Profile',
      path: '/user-profile-settings',
      icon: 'User',
      role: 'both',
      tooltip: 'Account settings and preferences'
    }
  ];

  const filteredNavigation = navigationItems?.filter(item => 
    item?.role === 'both' || item?.role === user?.role
  );

  const isActive = (path) => location.pathname === path;

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-100
        transform transition-transform duration-200 ease-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:fixed
      `}>
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="GraduationCap" size={20} className="text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-card-foreground">Campus Connect</h1>
                <p className="text-xs text-muted-foreground">Academic Platform</p>
              </div>
            </div>
            
            {/* Close button for mobile */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="lg:hidden"
            >
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <div className="space-y-2">
              {filteredNavigation?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={handleLinkClick}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                    transition-colors duration-150 ease-out group relative
                    ${isActive(item?.path) 
                      ? 'bg-primary text-primary-foreground shadow-sm' 
                      : 'text-card-foreground hover:bg-muted hover:text-card-foreground'
                    }
                  `}
                  title={item?.tooltip}
                >
                  <Icon 
                    name={item?.icon} 
                    size={20} 
                    className={isActive(item?.path) ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-card-foreground'}
                  />
                  <span>{item?.label}</span>
                  
                  {/* Active indicator */}
                  {isActive(item?.path) && (
                    <div className="absolute right-2 w-1.5 h-1.5 bg-primary-foreground rounded-full" />
                  )}
                </Link>
              ))}
            </div>
          </nav>

          {/* User Info Section */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                <Icon name="User" size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-card-foreground truncate">
                  {user?.role === 'faculty' ? 'Faculty Portal' : 'Student Portal'}
                </p>
                <p className="text-xs text-muted-foreground capitalize">
                  {user?.role} Access
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-border">
            <div className="text-center">
              <p className="text-xs text-muted-foreground">
                Campus Connect v2.1
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Academic Year 2024-25
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;