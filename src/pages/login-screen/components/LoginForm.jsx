import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { authAPI, apiUtils } from '../../../services/api';

const LoginForm = ({ selectedRole, onRoleChange }) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});

  // Mock credentials for demo purposes
  const mockCredentials = {
    student: {
      email: 'alex.johnson@campusconnect.edu',
      password: 'password'
    },
    faculty: {
      email: 'sarah.johnson@campusconnect.edu',
      password: 'password'
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    setErrors({});

    try {
      // Use backend API for authentication
      const response = await authAPI.login({
        email: formData.email,
        password: formData.password
      });

      const { user, token, refreshToken } = response.data;

      // Store authentication data
      localStorage.setItem('campus-connect-token', token);
      localStorage.setItem('campus-connect-refresh-token', refreshToken);
      localStorage.setItem('campus-connect-user', JSON.stringify(user));
      localStorage.setItem('userRole', user.role);
      localStorage.setItem('userEmail', user.email);
      localStorage.setItem('isAuthenticated', 'true');

      if (formData.rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      }

      // Navigate based on user role
      if (user.role === 'student') {
        navigate('/student-dashboard');
      } else if (user.role === 'faculty') {
        navigate('/notices-management');
      } else {
        navigate('/student-dashboard');
      }

    } catch (error) {
      const errorInfo = apiUtils.handleError(error);
      
      // For demo purposes, fallback to mock authentication
      if (error.response?.status === 404 || error.response?.status === 0) {
        console.log('Backend not available, using mock authentication');
        
        const credentials = mockCredentials[selectedRole];
        
        if (formData.email === credentials?.email && formData.password === credentials?.password) {
          // Store mock user session
          localStorage.setItem('userRole', selectedRole);
          localStorage.setItem('userEmail', formData?.email);
          localStorage.setItem('isAuthenticated', 'true');
          
          if (formData?.rememberMe) {
            localStorage.setItem('rememberMe', 'true');
          }
          
          // Navigate to dashboard
          navigate('/student-dashboard');
        } else {
          setErrors({
            general: `Invalid credentials. Use ${credentials?.email} / ${credentials?.password} for ${selectedRole} login.`
          });
        }
      } else {
        setErrors({
          general: errorInfo.message || 'Login failed. Please try again.'
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    // Mock forgot password functionality
    alert('Password reset link would be sent to your registered email address.');
  };

  const handleCreateAccount = () => {
    // Mock account creation
    alert('Account creation would redirect to registration form.');
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Role Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Login as
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onRoleChange('student')}
              className={`flex-1 px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                selectedRole === 'student'
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background text-foreground border-border hover:bg-muted'
              }`}
            >
              <Icon name="GraduationCap" size={16} className="mr-2" />
              Student
            </button>
            <button
              type="button"
              onClick={() => onRoleChange('faculty')}
              className={`flex-1 px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                selectedRole === 'faculty'
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background text-foreground border-border hover:bg-muted'
              }`}
            >
              <Icon name="UserCheck" size={16} className="mr-2" />
              Faculty
            </button>
          </div>
        </div>

        {/* Email Input */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email Address
          </label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            error={errors.email}
            disabled={isLoading}
          />
        </div>

        {/* Password Input */}
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium text-foreground">
            Password
          </label>
          <Input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            error={errors.password}
            disabled={isLoading}
          />
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.rememberMe}
              onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
              className="rounded border-border text-primary focus:ring-primary"
            />
            <span className="text-sm text-muted-foreground">Remember me</span>
          </label>
          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-sm text-primary hover:underline"
          >
            Forgot password?
          </button>
        </div>

        {/* Error Message */}
        {errors.general && (
          <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
            <p className="text-sm text-error">{errors.general}</p>
          </div>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full"
          loading={isLoading}
          disabled={isLoading}
        >
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>

        {/* Demo Credentials Info */}
        <div className="p-3 bg-muted/50 rounded-lg">
          <p className="text-xs text-muted-foreground text-center">
            <strong>Demo Credentials:</strong><br />
            Student: alex.johnson@campusconnect.edu / password<br />
            Faculty: sarah.johnson@campusconnect.edu / password
          </p>
        </div>

        {/* Create Account Link */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={handleCreateAccount}
              className="text-primary hover:underline font-medium"
            >
              Create one here
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;