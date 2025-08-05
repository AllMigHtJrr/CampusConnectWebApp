import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginFooter = () => {
  const currentYear = new Date()?.getFullYear();

  return (
    <div className="mt-12 text-center space-y-4">
      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Icon name="Shield" size={16} />
          <span className="text-xs">Secure Login</span>
        </div>
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Icon name="Clock" size={16} />
          <span className="text-xs">24/7 Access</span>
        </div>
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Icon name="Smartphone" size={16} />
          <span className="text-xs">Mobile Friendly</span>
        </div>
      </div>

      {/* Support Links */}
      <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
        <button className="hover:text-foreground transition-colors duration-200 flex items-center gap-1">
          <Icon name="HelpCircle" size={14} />
          Help Center
        </button>
        <button className="hover:text-foreground transition-colors duration-200 flex items-center gap-1">
          <Icon name="Phone" size={14} />
          Support
        </button>
        <button className="hover:text-foreground transition-colors duration-200 flex items-center gap-1">
          <Icon name="FileText" size={14} />
          Privacy
        </button>
      </div>

      {/* Copyright */}
      <div className="pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground">
          © {currentYear} Campus Connect. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Academic Management Platform v2.1
        </p>
      </div>
    </div>
  );
};

export default LoginFooter;