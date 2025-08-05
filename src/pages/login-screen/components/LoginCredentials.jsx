import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginCredentials = ({ selectedRole }) => {
  const credentials = {
    student: {
      email: 'student@campusconnect.edu',
      password: 'student123',
      icon: 'GraduationCap',
      color: 'text-accent'
    },
    faculty: {
      email: 'faculty@campusconnect.edu',
      password: 'faculty123',
      icon: 'Users',
      color: 'text-success'
    }
  };

  const currentCredentials = credentials?.[selectedRole];

  return (
    <div className="mt-6 p-4 bg-muted/50 border border-border rounded-lg">
      <div className="flex items-center gap-2 mb-3">
        <Icon name="Info" size={16} className="text-accent" />
        <h3 className="text-sm font-medium text-foreground">Demo Credentials</h3>
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <Icon name={currentCredentials?.icon} size={16} className={currentCredentials?.color} />
          <span className="text-sm font-medium text-foreground capitalize">{selectedRole} Login:</span>
        </div>
        
        <div className="ml-7 space-y-1">
          <div className="flex items-center gap-2">
            <Icon name="Mail" size={14} className="text-muted-foreground" />
            <code className="text-xs bg-background px-2 py-1 rounded border">
              {currentCredentials?.email}
            </code>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="Lock" size={14} className="text-muted-foreground" />
            <code className="text-xs bg-background px-2 py-1 rounded border">
              {currentCredentials?.password}
            </code>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginCredentials;