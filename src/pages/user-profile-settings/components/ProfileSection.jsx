import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ProfileSection = ({ user, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "John Doe",
    email: user?.email || "john.doe@campusconnect.edu",
    department: user?.department || "Computer Science",
    year: user?.year || "3rd Year",
    bio: user?.bio || "Passionate computer science student interested in web development and artificial intelligence.",
    phone: user?.phone || "+1 (555) 123-4567"
  });
  const [profileImage, setProfileImage] = useState(user?.avatar || null);
  const [errors, setErrors] = useState({});

  const departmentOptions = [
    { value: "computer-science", label: "Computer Science" },
    { value: "electrical-engineering", label: "Electrical Engineering" },
    { value: "mechanical-engineering", label: "Mechanical Engineering" },
    { value: "business-administration", label: "Business Administration" },
    { value: "mathematics", label: "Mathematics" },
    { value: "physics", label: "Physics" },
    { value: "chemistry", label: "Chemistry" },
    { value: "biology", label: "Biology" }
  ];

  const yearOptions = [
    { value: "1st-year", label: "1st Year" },
    { value: "2nd-year", label: "2nd Year" },
    { value: "3rd-year", label: "3rd Year" },
    { value: "4th-year", label: "4th Year" },
    { value: "graduate", label: "Graduate Student" },
    { value: "faculty", label: "Faculty" }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleImageUpload = (event) => {
    const file = event.target?.files?.[0];
    if (file) {
      if (file?.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, image: 'Image size must be less than 5MB' }));
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e?.target?.result);
        setErrors(prev => ({ ...prev, image: '' }));
      };
      reader?.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData?.department) {
      newErrors.department = 'Department is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      onUpdateProfile({ ...formData, avatar: profileImage });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || "John Doe",
      email: user?.email || "john.doe@campusconnect.edu",
      department: user?.department || "Computer Science",
      year: user?.year || "3rd Year",
      bio: user?.bio || "Passionate computer science student interested in web development and artificial intelligence.",
      phone: user?.phone || "+1 (555) 123-4567"
    });
    setProfileImage(user?.avatar || null);
    setErrors({});
    setIsEditing(false);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-card-foreground">Profile Information</h2>
        {!isEditing ? (
          <Button
            variant="outline"
            iconName="Edit"
            iconPosition="left"
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleCancel}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              iconName="Save"
              iconPosition="left"
              onClick={handleSave}
            >
              Save Changes
            </Button>
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Image Section */}
        <div className="lg:col-span-1">
          <div className="text-center">
            <div className="relative inline-block mb-4">
              <div className="w-32 h-32 rounded-full overflow-hidden bg-muted border-4 border-background shadow-lg">
                {profileImage ? (
                  <Image
                    src={profileImage}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-primary text-primary-foreground flex items-center justify-center text-3xl font-bold">
                    {formData?.name?.charAt(0)?.toUpperCase()}
                  </div>
                )}
              </div>
              
              {isEditing && (
                <label className="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full p-2 cursor-pointer hover:bg-primary/90 transition-colors duration-150">
                  <Icon name="Camera" size={16} />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            
            {errors?.image && (
              <p className="text-sm text-error mb-2">{errors?.image}</p>
            )}
            
            <p className="text-sm text-muted-foreground">
              {isEditing ? 'Click camera icon to change photo' : 'Profile Photo'}
            </p>
          </div>
        </div>

        {/* Profile Details Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              type="text"
              value={formData?.name}
              onChange={(e) => handleInputChange('name', e?.target?.value)}
              disabled={!isEditing}
              error={errors?.name}
              required
            />
            
            <Input
              label="Email Address"
              type="email"
              value={formData?.email}
              onChange={(e) => handleInputChange('email', e?.target?.value)}
              disabled={!isEditing}
              error={errors?.email}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Department"
              options={departmentOptions}
              value={formData?.department}
              onChange={(value) => handleInputChange('department', value)}
              disabled={!isEditing}
              error={errors?.department}
              required
            />
            
            <Select
              label="Academic Year"
              options={yearOptions}
              value={formData?.year}
              onChange={(value) => handleInputChange('year', value)}
              disabled={!isEditing}
            />
          </div>

          <Input
            label="Phone Number"
            type="tel"
            value={formData?.phone}
            onChange={(e) => handleInputChange('phone', e?.target?.value)}
            disabled={!isEditing}
            description="Optional contact number"
          />

          <div>
            <label className="block text-sm font-medium text-card-foreground mb-2">
              Bio
            </label>
            <textarea
              value={formData?.bio}
              onChange={(e) => handleInputChange('bio', e?.target?.value)}
              disabled={!isEditing}
              rows={4}
              className={`w-full px-3 py-2 border border-border rounded-md text-sm transition-colors duration-150 ${
                isEditing 
                  ? 'bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring' 
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
              placeholder="Tell us about yourself..."
            />
            <p className="text-xs text-muted-foreground mt-1">
              Brief description about yourself (optional)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;