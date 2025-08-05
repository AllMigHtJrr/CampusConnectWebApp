import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import WelcomeCard from './components/WelcomeCard';
import LatestNoticesCard from './components/LatestNoticesCard';
import UpcomingClassesCard from './components/UpcomingClassesCard';
import ActiveStudyGroupsCard from './components/ActiveStudyGroupsCard';
import QuickActionsCard from './components/QuickActionsCard';
import StatsOverviewCard from './components/StatsOverviewCard';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Mock user data
  const user = {
    name: "Alex Johnson",
    role: "student",
    avatar: null,
    department: "Computer Science",
    semester: "6th Semester",
    studentId: "CS2021001"
  };

  // Mock notifications
  const notifications = {
    notices: 3,
    messages: 1,
    groups: 0
  };

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const handleToggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
  };

  const handleLogout = () => {
    // Handle logout logic here
    console.log('Logging out...');
    navigate('/login-screen');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header
        user={user}
        notifications={notifications}
        onLogout={handleLogout}
        onToggleSidebar={handleToggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={handleCloseSidebar}
        user={user}
      />
      {/* Main Content */}
      <main className={`
        pt-16 transition-all duration-200 ease-out
        ${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-64'}
      `}>
        <div className="p-4 lg:p-6 max-w-7xl mx-auto">
          {/* Welcome Section */}
          <WelcomeCard user={user} currentTime={currentTime} />

          {/* Stats Overview - Desktop Only */}
          <div className="hidden lg:block mb-6">
            <StatsOverviewCard />
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* Latest Notices */}
            <div className="lg:col-span-1">
              <LatestNoticesCard />
            </div>

            {/* Upcoming Classes */}
            <div className="lg:col-span-1">
              <UpcomingClassesCard />
            </div>

            {/* Study Groups */}
            <div className="lg:col-span-1 xl:col-span-1">
              <ActiveStudyGroupsCard />
            </div>

            {/* Quick Actions - Full width on mobile, spans remaining space on desktop */}
            <div className="lg:col-span-2 xl:col-span-3">
              <QuickActionsCard />
            </div>
          </div>

          {/* Mobile Stats Overview */}
          <div className="lg:hidden mt-6">
            <StatsOverviewCard />
          </div>

          {/* Footer */}
          <footer className="mt-12 pt-8 border-t border-border">
            <div className="text-center text-sm text-muted-foreground">
              <p>Campus Connect &copy; {new Date()?.getFullYear()} - Academic Management Platform</p>
              <p className="mt-1">
                Logged in as {user?.name} ({user?.studentId}) | {user?.department} | {user?.semester}
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;