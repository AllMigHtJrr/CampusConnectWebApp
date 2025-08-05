import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const AppearanceSettings = ({ onUpdateAppearance }) => {
  const [theme, setTheme] = useState('system');
  const [fontSize, setFontSize] = useState('default');
  const [colorScheme, setColorScheme] = useState('blue');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    // Load saved preferences from localStorage
    const savedTheme = localStorage.getItem('campus-connect-theme') || 'system';
    const savedFontSize = localStorage.getItem('campus-connect-font-size') || 'default';
    const savedColorScheme = localStorage.getItem('campus-connect-color-scheme') || 'blue';
    const savedReducedMotion = localStorage.getItem('campus-connect-reduced-motion') === 'true';
    const savedHighContrast = localStorage.getItem('campus-connect-high-contrast') === 'true';

    setTheme(savedTheme);
    setFontSize(savedFontSize);
    setColorScheme(savedColorScheme);
    setReducedMotion(savedReducedMotion);
    setHighContrast(savedHighContrast);
  }, []);

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('campus-connect-theme', newTheme);
    
    // Apply theme immediately
    const root = document.documentElement;
    if (newTheme === 'dark') {
      root.classList?.add('dark');
    } else if (newTheme === 'light') {
      root.classList?.remove('dark');
    } else {
      // System preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')?.matches;
      if (prefersDark) {
        root.classList?.add('dark');
      } else {
        root.classList?.remove('dark');
      }
    }
    
    onUpdateAppearance('theme', newTheme);
  };

  const handleFontSizeChange = (newSize) => {
    setFontSize(newSize);
    localStorage.setItem('campus-connect-font-size', newSize);
    
    // Apply font size immediately
    const root = document.documentElement;
    root.classList?.remove('text-sm', 'text-base', 'text-lg');
    
    switch (newSize) {
      case 'small': root.classList?.add('text-sm');
        break;
      case 'large': root.classList?.add('text-lg');
        break;
      default:
        root.classList?.add('text-base');
    }
    
    onUpdateAppearance('fontSize', newSize);
  };

  const handleColorSchemeChange = (newScheme) => {
    setColorScheme(newScheme);
    localStorage.setItem('campus-connect-color-scheme', newScheme);
    onUpdateAppearance('colorScheme', newScheme);
  };

  const handleAccessibilityChange = (setting, value) => {
    if (setting === 'reducedMotion') {
      setReducedMotion(value);
      localStorage.setItem('campus-connect-reduced-motion', value?.toString());
      
      // Apply reduced motion preference
      const root = document.documentElement;
      if (value) {
        root.style?.setProperty('--animation-duration', '0s');
        root.style?.setProperty('--transition-duration', '0s');
      } else {
        root.style?.removeProperty('--animation-duration');
        root.style?.removeProperty('--transition-duration');
      }
    } else if (setting === 'highContrast') {
      setHighContrast(value);
      localStorage.setItem('campus-connect-high-contrast', value?.toString());
      
      // Apply high contrast mode
      const root = document.documentElement;
      if (value) {
        root.classList?.add('high-contrast');
      } else {
        root.classList?.remove('high-contrast');
      }
    }
    
    onUpdateAppearance(setting, value);
  };

  const themeOptions = [
    {
      value: 'light',
      label: 'Light',
      description: 'Clean and bright interface',
      icon: 'Sun'
    },
    {
      value: 'dark',
      label: 'Dark',
      description: 'Easy on the eyes in low light',
      icon: 'Moon'
    },
    {
      value: 'system',
      label: 'System',
      description: 'Matches your device settings',
      icon: 'Monitor'
    }
  ];

  const fontSizeOptions = [
    {
      value: 'small',
      label: 'Small',
      description: 'Compact text size',
      preview: 'Aa'
    },
    {
      value: 'default',
      label: 'Default',
      description: 'Standard text size',
      preview: 'Aa'
    },
    {
      value: 'large',
      label: 'Large',
      description: 'Larger text for better readability',
      preview: 'Aa'
    }
  ];

  const colorSchemeOptions = [
    { value: 'blue', label: 'Blue', color: 'bg-blue-500' },
    { value: 'green', label: 'Green', color: 'bg-green-500' },
    { value: 'purple', label: 'Purple', color: 'bg-purple-500' },
    { value: 'orange', label: 'Orange', color: 'bg-orange-500' },
    { value: 'red', label: 'Red', color: 'bg-red-500' },
    { value: 'teal', label: 'Teal', color: 'bg-teal-500' }
  ];

  return (
    <div className="space-y-6">
      {/* Theme Selection */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-accent/10 p-2 rounded-lg">
            <Icon name="Palette" size={20} className="text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Theme</h3>
            <p className="text-sm text-muted-foreground">Choose your preferred color theme</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {themeOptions?.map((option) => (
            <button
              key={option?.value}
              onClick={() => handleThemeChange(option?.value)}
              className={`p-4 rounded-lg border-2 transition-all duration-150 text-left ${
                theme === option?.value
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <Icon name={option?.icon} size={20} className={theme === option?.value ? 'text-primary' : 'text-muted-foreground'} />
                <span className={`font-medium ${theme === option?.value ? 'text-primary' : 'text-card-foreground'}`}>
                  {option?.label}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{option?.description}</p>
            </button>
          ))}
        </div>
      </div>
      {/* Font Size */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-success/10 p-2 rounded-lg">
            <Icon name="Type" size={20} className="text-success" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Font Size</h3>
            <p className="text-sm text-muted-foreground">Adjust text size for better readability</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {fontSizeOptions?.map((option) => (
            <button
              key={option?.value}
              onClick={() => handleFontSizeChange(option?.value)}
              className={`p-4 rounded-lg border-2 transition-all duration-150 text-left ${
                fontSize === option?.value
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`font-medium ${fontSize === option?.value ? 'text-primary' : 'text-card-foreground'}`}>
                  {option?.label}
                </span>
                <span className={`text-2xl font-bold ${fontSize === option?.value ? 'text-primary' : 'text-muted-foreground'}`}>
                  {option?.preview}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{option?.description}</p>
            </button>
          ))}
        </div>
      </div>
      {/* Color Scheme */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-warning/10 p-2 rounded-lg">
            <Icon name="Paintbrush" size={20} className="text-warning" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Color Scheme</h3>
            <p className="text-sm text-muted-foreground">Select your preferred accent color</p>
          </div>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {colorSchemeOptions?.map((option) => (
            <button
              key={option?.value}
              onClick={() => handleColorSchemeChange(option?.value)}
              className={`p-3 rounded-lg border-2 transition-all duration-150 flex flex-col items-center gap-2 ${
                colorScheme === option?.value
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <div className={`w-8 h-8 rounded-full ${option?.color}`} />
              <span className={`text-sm font-medium ${colorScheme === option?.value ? 'text-primary' : 'text-card-foreground'}`}>
                {option?.label}
              </span>
            </button>
          ))}
        </div>
      </div>
      {/* Accessibility Options */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-error/10 p-2 rounded-lg">
            <Icon name="Accessibility" size={20} className="text-error" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Accessibility</h3>
            <p className="text-sm text-muted-foreground">Options to improve accessibility</p>
          </div>
        </div>

        <div className="space-y-4">
          <Checkbox
            label="Reduce Motion"
            description="Minimize animations and transitions for better focus"
            checked={reducedMotion}
            onChange={(e) => handleAccessibilityChange('reducedMotion', e?.target?.checked)}
          />
          
          <Checkbox
            label="High Contrast"
            description="Increase contrast for better visibility"
            checked={highContrast}
            onChange={(e) => handleAccessibilityChange('highContrast', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Preview Section */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Icon name="Eye" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Preview</h3>
            <p className="text-sm text-muted-foreground">See how your settings look</p>
          </div>
        </div>

        <div className="bg-muted rounded-lg p-4 border border-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
              <Icon name="User" size={20} />
            </div>
            <div>
              <h4 className="font-semibold text-card-foreground">Sample Notice</h4>
              <p className="text-sm text-muted-foreground">Academic Department</p>
            </div>
          </div>
          <p className="text-card-foreground mb-2">
            This is a preview of how text will appear with your current settings.
          </p>
          <div className="flex gap-2">
            <Button variant="default" size="sm">Primary Button</Button>
            <Button variant="outline" size="sm">Secondary Button</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppearanceSettings;