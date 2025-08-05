import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeCard = ({ 
  user = { name: 'John Doe', role: 'student' },
  currentTime = new Date()
}) => {
  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const formatDate = () => {
    return currentTime.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-gradient-to-r from-primary to-accent p-6 rounded-lg text-primary-foreground mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-1">
            {getGreeting()}, {user?.name}!
          </h1>
          <p className="text-primary-foreground/80 text-sm">
            {formatDate()}
          </p>
          <p className="text-primary-foreground/70 text-xs mt-1 capitalize">
            Welcome to your {user?.role} dashboard
          </p>
        </div>
        <div className="hidden sm:flex items-center justify-center w-16 h-16 bg-primary-foreground/20 rounded-full">
          <Icon name="GraduationCap" size={32} className="text-primary-foreground" />
        </div>
      </div>
    </div>
  );
};

export default WelcomeCard;