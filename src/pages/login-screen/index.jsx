import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import LoginCredentials from './components/LoginCredentials';
import LoginFooter from './components/LoginFooter';

const LoginScreen = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('student');

  // Check if user is already authenticated
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/student-dashboard');
    }
  }, [navigate]);

  // Handle role change
  const handleRoleChange = (role) => {
    setSelectedRole(role);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5"></div>
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-card border border-border rounded-2xl shadow-modal p-8">
            {/* Header */}
            <LoginHeader />
            
            {/* Login Form */}
            <LoginForm 
              selectedRole={selectedRole}
              onRoleChange={handleRoleChange}
            />
            
            {/* Demo Credentials */}
            <LoginCredentials selectedRole={selectedRole} />
            
            {/* Footer */}
            <LoginFooter />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-success/10 rounded-full blur-lg"></div>
    </div>
  );
};

export default LoginScreen;