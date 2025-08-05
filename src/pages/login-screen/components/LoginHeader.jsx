import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center space-y-6 mb-8">
      {/* Logo */}
      <div className="flex justify-center">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
          <Icon name="GraduationCap" size={32} className="text-primary-foreground" />
        </div>
      </div>

      {/* Title and Description */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          Campus Connect
        </h1>
        <p className="text-muted-foreground text-base">
          Your gateway to academic excellence
        </p>
      </div>

      {/* Welcome Message */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h2 className="text-lg font-semibold text-card-foreground mb-2">
          Welcome Back!
        </h2>
        <p className="text-sm text-muted-foreground">
          Sign in to access your personalized dashboard, connect with your academic community, and stay updated with the latest campus activities.
        </p>
      </div>
    </div>
  );
};

export default LoginHeader;