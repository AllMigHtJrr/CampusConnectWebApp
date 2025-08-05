import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const SecuritySettings = ({ onUpdateSecurity }) => {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [backupCodes, setBackupCodes] = useState([]);
  const [showBackupCodes, setShowBackupCodes] = useState(false);

  // Mock active sessions data
  const activeSessions = [
    {
      id: 1,
      device: "Chrome on Windows",
      location: "New York, NY",
      ipAddress: "192.168.1.100",
      lastActive: "2 minutes ago",
      current: true
    },
    {
      id: 2,
      device: "Safari on iPhone",
      location: "New York, NY",
      ipAddress: "192.168.1.101",
      lastActive: "1 hour ago",
      current: false
    },
    {
      id: 3,
      device: "Chrome on Android",
      location: "New York, NY",
      ipAddress: "192.168.1.102",
      lastActive: "2 days ago",
      current: false
    }
  ];

  // Mock login history data
  const loginHistory = [
    {
      id: 1,
      device: "Chrome on Windows",
      location: "New York, NY",
      timestamp: "Today at 2:30 PM",
      status: "success"
    },
    {
      id: 2,
      device: "Safari on iPhone",
      location: "New York, NY",
      timestamp: "Today at 1:15 PM",
      status: "success"
    },
    {
      id: 3,
      device: "Chrome on Android",
      location: "Brooklyn, NY",
      timestamp: "Yesterday at 9:45 AM",
      status: "success"
    },
    {
      id: 4,
      device: "Unknown Device",
      location: "Unknown Location",
      timestamp: "3 days ago at 11:20 PM",
      status: "failed"
    }
  ];

  const handleEnable2FA = () => {
    if (!twoFactorEnabled) {
      setShowQRCode(true);
      // Generate mock backup codes
      const codes = Array.from({ length: 8 }, () => 
        Math.random()?.toString(36)?.substring(2, 8)?.toUpperCase()
      );
      setBackupCodes(codes);
    } else {
      setTwoFactorEnabled(false);
      setShowQRCode(false);
      setBackupCodes([]);
      setShowBackupCodes(false);
    }
    onUpdateSecurity('twoFactor', !twoFactorEnabled);
  };

  const handleConfirm2FA = () => {
    setTwoFactorEnabled(true);
    setShowQRCode(false);
    setShowBackupCodes(true);
  };

  const handleTerminateSession = (sessionId) => {
    onUpdateSecurity('terminateSession', sessionId);
  };

  const handleTerminateAllSessions = () => {
    onUpdateSecurity('terminateAllSessions', true);
  };

  const downloadBackupCodes = () => {
    const codesText = backupCodes?.join('\n');
    const blob = new Blob([codesText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'campus-connect-backup-codes.txt';
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Two-Factor Authentication */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-success/10 p-2 rounded-lg">
            <Icon name="Shield" size={20} className="text-success" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Two-Factor Authentication</h3>
            <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <h4 className="font-medium text-card-foreground">Authenticator App</h4>
              <p className="text-sm text-muted-foreground">
                {twoFactorEnabled ? 'Two-factor authentication is enabled' : 'Use an authenticator app to generate codes'}
              </p>
            </div>
            <Button
              variant={twoFactorEnabled ? "destructive" : "default"}
              onClick={handleEnable2FA}
            >
              {twoFactorEnabled ? 'Disable' : 'Enable'}
            </Button>
          </div>

          {/* QR Code Setup */}
          {showQRCode && (
            <div className="bg-background border border-border rounded-lg p-6">
              <h4 className="font-medium text-card-foreground mb-4">Set up your authenticator app</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="bg-white p-4 rounded-lg border border-border inline-block">
                    <div className="w-48 h-48 bg-gray-100 flex items-center justify-center rounded">
                      <div className="text-center">
                        <Icon name="QrCode" size={48} className="text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">QR Code</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Scan this QR code with your authenticator app
                  </p>
                </div>
                <div>
                  <h5 className="font-medium text-card-foreground mb-3">Manual Setup</h5>
                  <p className="text-sm text-muted-foreground mb-2">
                    If you can't scan the QR code, enter this code manually:
                  </p>
                  <div className="bg-muted p-3 rounded font-mono text-sm break-all">
                    JBSWY3DPEHPK3PXP
                  </div>
                  <div className="mt-4 space-y-2">
                    <Button
                      variant="default"
                      onClick={handleConfirm2FA}
                      className="w-full"
                    >
                      I've Added the Account
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setShowQRCode(false)}
                      className="w-full"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Backup Codes */}
          {showBackupCodes && backupCodes?.length > 0 && (
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Icon name="AlertTriangle" size={20} className="text-warning" />
                <h4 className="font-medium text-card-foreground">Save Your Backup Codes</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Store these backup codes in a safe place. You can use them to access your account if you lose your authenticator device.
              </p>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {backupCodes?.map((code, index) => (
                  <div key={index} className="bg-background p-2 rounded font-mono text-sm text-center">
                    {code}
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  iconName="Download"
                  iconPosition="left"
                  onClick={downloadBackupCodes}
                >
                  Download Codes
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setShowBackupCodes(false)}
                >
                  I've Saved Them
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Active Sessions */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-accent/10 p-2 rounded-lg">
              <Icon name="Monitor" size={20} className="text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-card-foreground">Active Sessions</h3>
              <p className="text-sm text-muted-foreground">Manage your active login sessions</p>
            </div>
          </div>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleTerminateAllSessions}
          >
            End All Sessions
          </Button>
        </div>

        <div className="space-y-3">
          {activeSessions?.map((session) => (
            <div key={session?.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div className="bg-background p-2 rounded-lg">
                  <Icon name="Monitor" size={20} className="text-muted-foreground" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-card-foreground">{session?.device}</h4>
                    {session?.current && (
                      <span className="bg-success text-success-foreground text-xs px-2 py-1 rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {session?.location} • {session?.ipAddress}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Last active: {session?.lastActive}
                  </p>
                </div>
              </div>
              {!session?.current && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleTerminateSession(session?.id)}
                >
                  End Session
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Login History */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-warning/10 p-2 rounded-lg">
            <Icon name="History" size={20} className="text-warning" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Login History</h3>
            <p className="text-sm text-muted-foreground">Recent login attempts to your account</p>
          </div>
        </div>

        <div className="space-y-3">
          {loginHistory?.map((login) => (
            <div key={login?.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  login?.status === 'success' ? 'bg-success/10' : 'bg-error/10'
                }`}>
                  <Icon 
                    name={login?.status === 'success' ? 'CheckCircle' : 'XCircle'} 
                    size={20} 
                    className={login?.status === 'success' ? 'text-success' : 'text-error'} 
                  />
                </div>
                <div>
                  <h4 className="font-medium text-card-foreground">{login?.device}</h4>
                  <p className="text-sm text-muted-foreground">{login?.location}</p>
                  <p className="text-xs text-muted-foreground">{login?.timestamp}</p>
                </div>
              </div>
              <span className={`text-sm font-medium ${
                login?.status === 'success' ? 'text-success' : 'text-error'
              }`}>
                {login?.status === 'success' ? 'Successful' : 'Failed'}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 text-center">
          <Button variant="outline" size="sm">
            View Full History
          </Button>
        </div>
      </div>
      {/* Security Recommendations */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Icon name="ShieldCheck" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Security Recommendations</h3>
            <p className="text-sm text-muted-foreground">Tips to keep your account secure</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
            <Icon name="Key" size={20} className="text-accent mt-0.5" />
            <div>
              <h4 className="font-medium text-card-foreground mb-1">Use a Strong Password</h4>
              <p className="text-sm text-muted-foreground">
                Your password should be at least 12 characters long and include a mix of letters, numbers, and symbols.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
            <Icon name="Smartphone" size={20} className="text-success mt-0.5" />
            <div>
              <h4 className="font-medium text-card-foreground mb-1">Enable Two-Factor Authentication</h4>
              <p className="text-sm text-muted-foreground">
                Add an extra layer of security by requiring a code from your phone in addition to your password.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
            <Icon name="Eye" size={20} className="text-warning mt-0.5" />
            <div>
              <h4 className="font-medium text-card-foreground mb-1">Monitor Your Account</h4>
              <p className="text-sm text-muted-foreground">
                Regularly check your login history and active sessions for any suspicious activity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;