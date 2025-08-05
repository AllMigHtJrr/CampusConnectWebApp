import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import NotificationToast, { useNotificationToast } from '../../components/ui/NotificationToast';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import components
import ProfileSection from './components/ProfileSection';
import AccountSettings from './components/AccountSettings';
import AppearanceSettings from './components/AppearanceSettings';
import SecuritySettings from './components/SecuritySettings';
import AcademicSettings from './components/AcademicSettings';

const UserProfileSettings = () => {
  const navigate = useNavigate();
  const { notifications, addNotification, removeNotification } = useNotificationToast();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john.doe@campusconnect.edu",
    department: "Computer Science",
    year: "3rd Year",
    role: "student",
    avatar: null,
    bio: "Passionate computer science student interested in web development and artificial intelligence.",
    phone: "+1 (555) 123-4567"
  });

  const [userNotifications] = useState({
    notices: 3,
    messages: 1,
    groups: 0
  });

  useEffect(() => {
    // Load user data from localStorage or API
    const savedUser = localStorage.getItem('campus-connect-user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleToggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem('campus-connect-user');
    localStorage.removeItem('campus-connect-token');
    navigate('/login-screen');
  };

  const handleUpdateProfile = (profileData) => {
    setUser(prev => ({ ...prev, ...profileData }));
    localStorage.setItem('campus-connect-user', JSON.stringify({ ...user, ...profileData }));
    
    addNotification({
      type: 'success',
      title: 'Profile Updated',
      message: 'Your profile information has been successfully updated.'
    });
  };

  const handleUpdateSettings = (settingType, data) => {
    switch (settingType) {
      case 'password':
        addNotification({
          type: 'success',
          title: 'Password Changed',
          message: 'Your password has been successfully updated.'
        });
        break;
      case 'notifications':
        addNotification({
          type: 'success',
          title: 'Notification Preferences Saved',
          message: 'Your notification settings have been updated.'
        });
        break;
      case 'privacy':
        addNotification({
          type: 'success',
          title: 'Privacy Settings Updated',
          message: 'Your privacy preferences have been saved.'
        });
        break;
      default:
        break;
    }
  };

  const handleUpdateAppearance = (settingType, value) => {
    addNotification({
      type: 'info',
      title: 'Appearance Updated',
      message: `${settingType} has been changed to ${value}.`
    });
  };

  const handleUpdateSecurity = (settingType, data) => {
    switch (settingType) {
      case 'twoFactor':
        addNotification({
          type: 'success',
          title: 'Two-Factor Authentication',
          message: data ? '2FA has been enabled for your account.' : '2FA has been disabled.'
        });
        break;
      case 'terminateSession':
        addNotification({
          type: 'warning',
          title: 'Session Terminated',
          message: 'The selected session has been ended.'
        });
        break;
      case 'terminateAllSessions':
        addNotification({
          type: 'warning',
          title: 'All Sessions Ended',
          message: 'All other sessions have been terminated.'
        });
        break;
      default:
        break;
    }
  };

  const handleUpdateAcademic = (academicData) => {
    addNotification({
      type: 'success',
      title: 'Academic Information Updated',
      message: 'Your academic details have been successfully saved.'
    });
  };

  const settingsTabs = [
    {
      id: 'profile',
      label: 'Profile',
      icon: 'User',
      description: 'Personal information and bio'
    },
    {
      id: 'account',
      label: 'Account',
      icon: 'Settings',
      description: 'Password and notifications'
    },
    {
      id: 'appearance',
      label: 'Appearance',
      icon: 'Palette',
      description: 'Theme and display options'
    },
    {
      id: 'security',
      label: 'Security',
      icon: 'Shield',
      description: 'Two-factor auth and sessions'
    },
    {
      id: 'academic',
      label: 'Academic',
      icon: 'GraduationCap',
      description: 'Courses and preferences'
    }
  ];

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileSection user={user} onUpdateProfile={handleUpdateProfile} />;
      case 'account':
        return <AccountSettings onUpdateSettings={handleUpdateSettings} />;
      case 'appearance':
        return <AppearanceSettings onUpdateAppearance={handleUpdateAppearance} />;
      case 'security':
        return <SecuritySettings onUpdateSecurity={handleUpdateSecurity} />;
      case 'academic':
        return <AcademicSettings user={user} onUpdateAcademic={handleUpdateAcademic} />;
      default:
        return <ProfileSection user={user} onUpdateProfile={handleUpdateProfile} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header
        user={user}
        notifications={userNotifications}
        onLogout={handleLogout}
        onToggleSidebar={handleToggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        user={user}
      />
      {/* Main Content */}
      <div className="lg:ml-64 pt-16">
        <div className="max-w-7xl mx-auto p-4 lg:p-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-primary/10 p-2 rounded-lg">
                <Icon name="Settings" size={24} className="text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Profile & Settings</h1>
                <p className="text-muted-foreground">
                  Manage your account preferences and personal information
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Settings Navigation - Desktop Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg border border-border p-4 sticky top-20">
                <h2 className="font-semibold text-card-foreground mb-4">Settings</h2>
                <nav className="space-y-1">
                  {settingsTabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 text-left ${
                        activeTab === tab?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-card-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon 
                        name={tab?.icon} 
                        size={18} 
                        className={activeTab === tab?.id ? 'text-primary-foreground' : 'text-muted-foreground'}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium">{tab?.label}</div>
                        <div className={`text-xs ${
                          activeTab === tab?.id ? 'text-primary-foreground/80' : 'text-muted-foreground'
                        }`}>
                          {tab?.description}
                        </div>
                      </div>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Settings Navigation - Mobile Tabs */}
            <div className="lg:hidden col-span-1">
              <div className="bg-card rounded-lg border border-border p-2 mb-6">
                <div className="flex overflow-x-auto gap-1">
                  {settingsTabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={`flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 ${
                        activeTab === tab?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-card-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon 
                        name={tab?.icon} 
                        size={16} 
                        className={activeTab === tab?.id ? 'text-primary-foreground' : 'text-muted-foreground'}
                      />
                      <span className="whitespace-nowrap">{tab?.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Settings Content */}
            <div className="lg:col-span-3">
              <div className="space-y-6">
                {renderActiveTabContent()}
              </div>
            </div>
          </div>

          {/* Quick Actions Footer */}
          <div className="mt-12 bg-card rounded-lg border border-border p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-card-foreground mb-1">Need Help?</h3>
                <p className="text-sm text-muted-foreground">
                  Contact support or visit our help center for assistance
                </p>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  iconName="HelpCircle"
                  iconPosition="left"
                >
                  Help Center
                </Button>
                <Button
                  variant="outline"
                  iconName="MessageSquare"
                  iconPosition="left"
                >
                  Contact Support
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Notification Toast */}
      <NotificationToast
        notifications={notifications}
        onDismiss={removeNotification}
      />
    </div>
  );
};

export default UserProfileSettings;