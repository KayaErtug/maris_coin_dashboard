import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';


const SecuritySettings = ({ securityData, onUpdateSecurity }) => {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(securityData?.twoFactorEnabled || false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [showLoginHistory, setShowLoginHistory] = useState(false);

  const connectedDevices = [
    {
      id: 1,
      device: 'MacBook Pro',
      browser: 'Chrome 120.0',
      location: 'New York, US',
      lastActive: '2025-01-07 19:30',
      current: true,
      ip: '192.168.1.100'
    },
    {
      id: 2,
      device: 'iPhone 15',
      browser: 'Safari Mobile',
      location: 'New York, US',
      lastActive: '2025-01-07 18:45',
      current: false,
      ip: '192.168.1.101'
    },
    {
      id: 3,
      device: 'Windows PC',
      browser: 'Edge 120.0',
      location: 'Los Angeles, US',
      lastActive: '2025-01-06 14:20',
      current: false,
      ip: '10.0.0.50'
    }
  ];

  const loginHistory = [
    {
      id: 1,
      timestamp: '2025-01-07 19:30:15',
      device: 'MacBook Pro',
      location: 'New York, US',
      ip: '192.168.1.100',
      status: 'success'
    },
    {
      id: 2,
      timestamp: '2025-01-07 18:45:22',
      device: 'iPhone 15',
      location: 'New York, US',
      ip: '192.168.1.101',
      status: 'success'
    },
    {
      id: 3,
      timestamp: '2025-01-07 09:15:33',
      device: 'MacBook Pro',
      location: 'New York, US',
      ip: '192.168.1.100',
      status: 'success'
    },
    {
      id: 4,
      timestamp: '2025-01-06 22:30:45',
      device: 'Unknown Device',
      location: 'Miami, US',
      ip: '203.0.113.1',
      status: 'failed'
    },
    {
      id: 5,
      timestamp: '2025-01-06 14:20:10',
      device: 'Windows PC',
      location: 'Los Angeles, US',
      ip: '10.0.0.50',
      status: 'success'
    }
  ];

  const handleEnable2FA = () => {
    if (!twoFactorEnabled) {
      setShowQRCode(true);
    } else {
      setTwoFactorEnabled(false);
      setShowQRCode(false);
      setVerificationCode('');
      onUpdateSecurity({ twoFactorEnabled: false });
    }
  };

  const handleVerify2FA = () => {
    if (verificationCode?.length === 6) {
      setTwoFactorEnabled(true);
      setShowQRCode(false);
      setVerificationCode('');
      onUpdateSecurity({ twoFactorEnabled: true });
    }
  };

  const handleRevokeDevice = (deviceId) => {
    console.log('Revoking device:', deviceId);
    // Handle device revocation
  };

  const handleLogoutAllDevices = () => {
    console.log('Logging out all devices');
    // Handle logout all devices
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Security Settings</h2>
        <div className="flex items-center space-x-1 bg-success/10 text-success px-2 py-1 rounded-full">
          <Icon name="Shield" size={14} />
          <span className="text-xs font-medium">Secure</span>
        </div>
      </div>
      <div className="space-y-8">
        {/* Two-Factor Authentication */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Smartphone" size={16} />
            <span>Two-Factor Authentication</span>
          </h3>
          
          <div className="p-4 bg-muted/30 rounded-lg border border-border">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="font-medium text-foreground mb-1">
                  Authenticator App
                </div>
                <div className="text-sm text-muted-foreground">
                  Add an extra layer of security to your account
                </div>
              </div>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                twoFactorEnabled
                  ? 'bg-success/10 text-success' :'bg-muted text-muted-foreground'
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  twoFactorEnabled ? 'bg-success' : 'bg-muted-foreground'
                }`} />
                <span>{twoFactorEnabled ? 'Enabled' : 'Disabled'}</span>
              </div>
            </div>
            
            {showQRCode && (
              <div className="mb-4 p-4 bg-background rounded-lg border border-border">
                <div className="text-center mb-4">
                  <div className="w-32 h-32 bg-muted mx-auto rounded-lg flex items-center justify-center mb-3">
                    <Icon name="QrCode" size={48} className="text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Scan this QR code with your authenticator app
                  </p>
                </div>
                
                <Input
                  label="Verification Code"
                  type="text"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e?.target?.value)}
                  placeholder="Enter 6-digit code"
                  maxLength={6}
                  className="mb-3"
                />
                
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowQRCode(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleVerify2FA}
                    disabled={verificationCode?.length !== 6}
                  >
                    Verify & Enable
                  </Button>
                </div>
              </div>
            )}
            
            <Button
              variant={twoFactorEnabled ? "destructive" : "default"}
              size="sm"
              onClick={handleEnable2FA}
              iconName={twoFactorEnabled ? "ShieldOff" : "Shield"}
              iconPosition="left"
            >
              {twoFactorEnabled ? 'Disable 2FA' : 'Enable 2FA'}
            </Button>
          </div>
        </div>

        {/* Connected Devices */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-foreground flex items-center space-x-2">
              <Icon name="Monitor" size={16} />
              <span>Connected Devices</span>
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogoutAllDevices}
              iconName="LogOut"
              iconPosition="left"
            >
              Logout All
            </Button>
          </div>
          
          <div className="space-y-3">
            {connectedDevices?.map((device) => (
              <div
                key={device?.id}
                className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                    <Icon 
                      name={device?.device?.includes('iPhone') ? 'Smartphone' : 'Monitor'} 
                      size={20} 
                      color="white" 
                    />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-foreground">{device?.device}</span>
                      {device?.current && (
                        <span className="bg-success/10 text-success px-2 py-0.5 rounded-full text-xs font-medium">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {device?.browser} • {device?.location}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Last active: {device?.lastActive} • IP: {device?.ip}
                    </div>
                  </div>
                </div>
                
                {!device?.current && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleRevokeDevice(device?.id)}
                  >
                    Revoke
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Login History */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-foreground flex items-center space-x-2">
              <Icon name="History" size={16} />
              <span>Login History</span>
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowLoginHistory(!showLoginHistory)}
              iconName={showLoginHistory ? "ChevronUp" : "ChevronDown"}
              iconPosition="right"
            >
              {showLoginHistory ? 'Hide' : 'Show'} History
            </Button>
          </div>
          
          {showLoginHistory && (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {loginHistory?.map((login) => (
                <div
                  key={login?.id}
                  className="flex items-center justify-between p-3 bg-muted/20 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      login?.status === 'success' ? 'bg-success' : 'bg-error'
                    }`} />
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        {login?.device}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {login?.location} • {login?.ip}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">
                      {new Date(login.timestamp)?.toLocaleDateString()}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(login.timestamp)?.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Security Recommendations */}
        <div className="p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20">
          <div className="flex items-start space-x-3">
            <Icon name="Shield" size={20} className="text-primary mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground mb-2">Security Recommendations</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Enable two-factor authentication for enhanced security</li>
                <li>• Use a strong, unique password for your account</li>
                <li>• Regularly review your connected devices and login history</li>
                <li>• Keep your recovery information up to date</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;