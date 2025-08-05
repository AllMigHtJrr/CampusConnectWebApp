import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const AccountSettings = ({ onUpdateSettings }) => {
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [emailNotifications, setEmailNotifications] = useState({
    notices: true,
    messages: true,
    groupActivities: false,
    weeklyDigest: true,
    systemUpdates: true
  });
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public',
    showEmail: false,
    showPhone: false,
    allowDirectMessages: true
  });
  const [errors, setErrors] = useState({});
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleNotificationChange = (field, checked) => {
    setEmailNotifications(prev => ({ ...prev, [field]: checked }));
  };

  const handlePrivacyChange = (field, value) => {
    setPrivacySettings(prev => ({ ...prev, [field]: value }));
  };

  const validatePasswordForm = () => {
    const newErrors = {};
    
    if (!passwordData?.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }
    
    if (!passwordData?.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (passwordData?.newPassword?.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters long';
    }
    
    if (passwordData?.newPassword !== passwordData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handlePasswordSubmit = () => {
    if (validatePasswordForm()) {
      onUpdateSettings('password', passwordData);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    }
  };

  const handleNotificationSubmit = () => {
    onUpdateSettings('notifications', emailNotifications);
  };

  const handlePrivacySubmit = () => {
    onUpdateSettings('privacy', privacySettings);
  };

  return (
    <div className="space-y-6">
      {/* Password Change Section */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-accent/10 p-2 rounded-lg">
            <Icon name="Lock" size={20} className="text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Change Password</h3>
            <p className="text-sm text-muted-foreground">Update your account password</p>
          </div>
        </div>

        <div className="space-y-4 max-w-md">
          <div className="relative">
            <Input
              label="Current Password"
              type={showCurrentPassword ? "text" : "password"}
              value={passwordData?.currentPassword}
              onChange={(e) => handlePasswordChange('currentPassword', e?.target?.value)}
              error={errors?.currentPassword}
              required
            />
            <button
              type="button"
              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              className="absolute right-3 top-8 text-muted-foreground hover:text-foreground"
            >
              <Icon name={showCurrentPassword ? "EyeOff" : "Eye"} size={16} />
            </button>
          </div>

          <div className="relative">
            <Input
              label="New Password"
              type={showNewPassword ? "text" : "password"}
              value={passwordData?.newPassword}
              onChange={(e) => handlePasswordChange('newPassword', e?.target?.value)}
              error={errors?.newPassword}
              description="Must be at least 8 characters long"
              required
            />
            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="absolute right-3 top-8 text-muted-foreground hover:text-foreground"
            >
              <Icon name={showNewPassword ? "EyeOff" : "Eye"} size={16} />
            </button>
          </div>

          <div className="relative">
            <Input
              label="Confirm New Password"
              type={showConfirmPassword ? "text" : "password"}
              value={passwordData?.confirmPassword}
              onChange={(e) => handlePasswordChange('confirmPassword', e?.target?.value)}
              error={errors?.confirmPassword}
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-8 text-muted-foreground hover:text-foreground"
            >
              <Icon name={showConfirmPassword ? "EyeOff" : "Eye"} size={16} />
            </button>
          </div>

          <Button
            variant="default"
            iconName="Save"
            iconPosition="left"
            onClick={handlePasswordSubmit}
            className="mt-4"
          >
            Update Password
          </Button>
        </div>
      </div>
      {/* Email Notifications Section */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-success/10 p-2 rounded-lg">
            <Icon name="Mail" size={20} className="text-success" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Email Notifications</h3>
            <p className="text-sm text-muted-foreground">Choose what notifications you want to receive</p>
          </div>
        </div>

        <div className="space-y-4">
          <Checkbox
            label="New Notices"
            description="Get notified when new campus notices are posted"
            checked={emailNotifications?.notices}
            onChange={(e) => handleNotificationChange('notices', e?.target?.checked)}
          />
          
          <Checkbox
            label="Direct Messages"
            description="Receive notifications for new direct messages"
            checked={emailNotifications?.messages}
            onChange={(e) => handleNotificationChange('messages', e?.target?.checked)}
          />
          
          <Checkbox
            label="Group Activities"
            description="Updates from study groups you're part of"
            checked={emailNotifications?.groupActivities}
            onChange={(e) => handleNotificationChange('groupActivities', e?.target?.checked)}
          />
          
          <Checkbox
            label="Weekly Digest"
            description="Summary of campus activities and updates"
            checked={emailNotifications?.weeklyDigest}
            onChange={(e) => handleNotificationChange('weeklyDigest', e?.target?.checked)}
          />
          
          <Checkbox
            label="System Updates"
            description="Important system maintenance and feature updates"
            checked={emailNotifications?.systemUpdates}
            onChange={(e) => handleNotificationChange('systemUpdates', e?.target?.checked)}
          />
        </div>

        <Button
          variant="outline"
          iconName="Save"
          iconPosition="left"
          onClick={handleNotificationSubmit}
          className="mt-6"
        >
          Save Notification Preferences
        </Button>
      </div>
      {/* Privacy Settings Section */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-warning/10 p-2 rounded-lg">
            <Icon name="Shield" size={20} className="text-warning" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Privacy Settings</h3>
            <p className="text-sm text-muted-foreground">Control who can see your information</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-card-foreground mb-3">
              Profile Visibility
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="profileVisibility"
                  value="public"
                  checked={privacySettings?.profileVisibility === 'public'}
                  onChange={(e) => handlePrivacyChange('profileVisibility', e?.target?.value)}
                  className="w-4 h-4 text-primary border-border focus:ring-ring"
                />
                <div>
                  <span className="text-sm font-medium text-card-foreground">Public</span>
                  <p className="text-xs text-muted-foreground">Visible to all campus members</p>
                </div>
              </label>
              
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="profileVisibility"
                  value="students"
                  checked={privacySettings?.profileVisibility === 'students'}
                  onChange={(e) => handlePrivacyChange('profileVisibility', e?.target?.value)}
                  className="w-4 h-4 text-primary border-border focus:ring-ring"
                />
                <div>
                  <span className="text-sm font-medium text-card-foreground">Students Only</span>
                  <p className="text-xs text-muted-foreground">Visible to students in your department</p>
                </div>
              </label>
              
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="profileVisibility"
                  value="private"
                  checked={privacySettings?.profileVisibility === 'private'}
                  onChange={(e) => handlePrivacyChange('profileVisibility', e?.target?.value)}
                  className="w-4 h-4 text-primary border-border focus:ring-ring"
                />
                <div>
                  <span className="text-sm font-medium text-card-foreground">Private</span>
                  <p className="text-xs text-muted-foreground">Only visible to you</p>
                </div>
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <Checkbox
              label="Show Email Address"
              description="Allow other users to see your email address"
              checked={privacySettings?.showEmail}
              onChange={(e) => handlePrivacyChange('showEmail', e?.target?.checked)}
            />
            
            <Checkbox
              label="Show Phone Number"
              description="Display your phone number on your profile"
              checked={privacySettings?.showPhone}
              onChange={(e) => handlePrivacyChange('showPhone', e?.target?.checked)}
            />
            
            <Checkbox
              label="Allow Direct Messages"
              description="Let other users send you direct messages"
              checked={privacySettings?.allowDirectMessages}
              onChange={(e) => handlePrivacyChange('allowDirectMessages', e?.target?.checked)}
            />
          </div>
        </div>

        <Button
          variant="outline"
          iconName="Save"
          iconPosition="left"
          onClick={handlePrivacySubmit}
          className="mt-6"
        >
          Save Privacy Settings
        </Button>
      </div>
    </div>
  );
};

export default AccountSettings;