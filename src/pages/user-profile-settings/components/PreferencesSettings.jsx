import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PreferencesSettings = ({ preferences, onUpdatePreferences }) => {
  const [currentLanguage, setCurrentLanguage] = useState(
    localStorage.getItem('language') || preferences?.language || 'en'
  );
  const [settings, setSettings] = useState({
    language: currentLanguage,
    currency: preferences?.currency || 'USD',
    theme: preferences?.theme || 'auto',
    notifications: {
      email: preferences?.notifications?.email ?? true,
      push: preferences?.notifications?.push ?? true,
      sms: preferences?.notifications?.sms ?? false,
      marketing: preferences?.notifications?.marketing ?? false
    },
    dataRefresh: preferences?.dataRefresh || '5min',
    offlineCache: preferences?.offlineCache ?? true
  });

  const languageOptions = [
    { value: 'en', label: 'English', description: 'English (US)' },
    { value: 'tr', label: 'Türkçe', description: 'Turkish' }
  ];

  const currencyOptions = [
    { value: 'USD', label: 'USD ($)', description: 'US Dollar' },
    { value: 'EUR', label: 'EUR (€)', description: 'Euro' },
    { value: 'TRY', label: 'TRY (₺)', description: 'Turkish Lira' },
    { value: 'BTC', label: 'BTC (₿)', description: 'Bitcoin' },
    { value: 'ETH', label: 'ETH (Ξ)', description: 'Ethereum' }
  ];

  const themeOptions = [
    { value: 'auto', label: 'Auto', description: 'Follow system preference' },
    { value: 'light', label: 'Light', description: 'Always light theme' },
    { value: 'dark', label: 'Dark', description: 'Always dark theme' }
  ];

  const refreshOptions = [
    { value: '1min', label: '1 minute', description: 'Update every minute' },
    { value: '5min', label: '5 minutes', description: 'Update every 5 minutes' },
    { value: '15min', label: '15 minutes', description: 'Update every 15 minutes' },
    { value: '30min', label: '30 minutes', description: 'Update every 30 minutes' },
    { value: '1hour', label: '1 hour', description: 'Update every hour' }
  ];

  useEffect(() => {
    localStorage.setItem('language', currentLanguage);
  }, [currentLanguage]);

  const handleLanguageChange = (language) => {
    setCurrentLanguage(language);
    setSettings(prev => ({ ...prev, language }));
    localStorage.setItem('language', language);
  };

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleNotificationChange = (type, checked) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev?.notifications,
        [type]: checked
      }
    }));
  };

  const handleSave = () => {
    onUpdatePreferences(settings);
  };

  const handleReset = () => {
    setSettings({
      language: 'en',
      currency: 'USD',
      theme: 'auto',
      notifications: {
        email: true,
        push: true,
        sms: false,
        marketing: false
      },
      dataRefresh: '5min',
      offlineCache: true
    });
    setCurrentLanguage('en');
    localStorage.setItem('language', 'en');
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Preferences</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={handleReset}
          iconName="RotateCcw"
          iconPosition="left"
        >
          Reset to Default
        </Button>
      </div>
      <div className="space-y-8">
        {/* Language & Region */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Globe" size={16} />
            <span>Language & Region</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Language"
              options={languageOptions}
              value={settings?.language}
              onChange={handleLanguageChange}
              description="Choose your preferred language"
            />
            
            <Select
              label="Currency"
              options={currencyOptions}
              value={settings?.currency}
              onChange={(value) => handleSettingChange('currency', value)}
              description="Default currency for display"
            />
          </div>
        </div>

        {/* Appearance */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Palette" size={16} />
            <span>Appearance</span>
          </h3>
          
          <Select
            label="Theme"
            options={themeOptions}
            value={settings?.theme}
            onChange={(value) => handleSettingChange('theme', value)}
            description="Choose your preferred theme"
            className="max-w-md"
          />
        </div>

        {/* Notifications */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Bell" size={16} />
            <span>Notifications</span>
          </h3>
          
          <div className="space-y-3">
            <Checkbox
              label="Email Notifications"
              description="Receive updates and alerts via email"
              checked={settings?.notifications?.email}
              onChange={(e) => handleNotificationChange('email', e?.target?.checked)}
            />
            
            <Checkbox
              label="Push Notifications"
              description="Get real-time notifications in your browser"
              checked={settings?.notifications?.push}
              onChange={(e) => handleNotificationChange('push', e?.target?.checked)}
            />
            
            <Checkbox
              label="SMS Notifications"
              description="Receive important alerts via SMS"
              checked={settings?.notifications?.sms}
              onChange={(e) => handleNotificationChange('sms', e?.target?.checked)}
            />
            
            <Checkbox
              label="Marketing Communications"
              description="Get updates about new features and promotions"
              checked={settings?.notifications?.marketing}
              onChange={(e) => handleNotificationChange('marketing', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Data & Performance */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Database" size={16} />
            <span>Data & Performance</span>
          </h3>
          
          <div className="space-y-4">
            <Select
              label="Data Refresh Interval"
              options={refreshOptions}
              value={settings?.dataRefresh}
              onChange={(value) => handleSettingChange('dataRefresh', value)}
              description="How often to update market data"
              className="max-w-md"
            />
            
            <Checkbox
              label="Enable Offline Caching"
              description="Cache data for offline access and faster loading"
              checked={settings?.offlineCache}
              onChange={(e) => handleSettingChange('offlineCache', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={handleSave}
            iconName="Save"
            iconPosition="left"
          >
            Save Preferences
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PreferencesSettings;