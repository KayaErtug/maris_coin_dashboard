import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ApplicationSettings = ({ appSettings, onUpdateSettings }) => {
  const [settings, setSettings] = useState({
    autoRefresh: appSettings?.autoRefresh ?? true,
    soundEffects: appSettings?.soundEffects ?? true,
    animations: appSettings?.animations ?? true,
    compactMode: appSettings?.compactMode ?? false,
    showBalance: appSettings?.showBalance ?? true,
    defaultView: appSettings?.defaultView || 'dashboard',
    chartType: appSettings?.chartType || 'line',
    timeframe: appSettings?.timeframe || '24h',
    autoBackup: appSettings?.autoBackup ?? true,
    exportFormat: appSettings?.exportFormat || 'csv'
  });

  const defaultViewOptions = [
    { value: 'dashboard', label: 'Dashboard', description: 'Overview of your account' },
    { value: 'portfolio', label: 'Portfolio', description: 'Token balance and holdings' },
    { value: 'tasks', label: 'Daily Tasks', description: 'Available missions and tasks' },
    { value: 'referrals', label: 'Referrals', description: 'Referral management hub' }
  ];

  const chartTypeOptions = [
    { value: 'line', label: 'Line Chart', description: 'Simple line visualization' },
    { value: 'candlestick', label: 'Candlestick', description: 'OHLC price data' },
    { value: 'area', label: 'Area Chart', description: 'Filled area visualization' },
    { value: 'bar', label: 'Bar Chart', description: 'Bar-based visualization' }
  ];

  const timeframeOptions = [
    { value: '1h', label: '1 Hour', description: 'Last hour data' },
    { value: '24h', label: '24 Hours', description: 'Last 24 hours data' },
    { value: '7d', label: '7 Days', description: 'Last week data' },
    { value: '30d', label: '30 Days', description: 'Last month data' },
    { value: '1y', label: '1 Year', description: 'Last year data' }
  ];

  const exportFormatOptions = [
    { value: 'csv', label: 'CSV', description: 'Comma-separated values' },
    { value: 'json', label: 'JSON', description: 'JavaScript Object Notation' },
    { value: 'pdf', label: 'PDF', description: 'Portable Document Format' },
    { value: 'xlsx', label: 'Excel', description: 'Microsoft Excel format' }
  ];

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = () => {
    onUpdateSettings(settings);
  };

  const handleReset = () => {
    const defaultSettings = {
      autoRefresh: true,
      soundEffects: true,
      animations: true,
      compactMode: false,
      showBalance: true,
      defaultView: 'dashboard',
      chartType: 'line',
      timeframe: '24h',
      autoBackup: true,
      exportFormat: 'csv'
    };
    setSettings(defaultSettings);
  };

  const handleClearCache = () => {
    localStorage.clear();
    sessionStorage.clear();
    console.log('Cache cleared');
  };

  const handleExportData = () => {
    console.log('Exporting data in format:', settings?.exportFormat);
  };

  const handleImportData = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.csv,.xlsx';
    input.onchange = (e) => {
      const file = e?.target?.files?.[0];
      if (file) {
        console.log('Importing file:', file?.name);
      }
    };
    input?.click();
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Application Settings</h2>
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
        {/* Display Settings */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Monitor" size={16} />
            <span>Display Settings</span>
          </h3>
          
          <div className="space-y-4">
            <Checkbox
              label="Auto Refresh Data"
              description="Automatically refresh market data and balances"
              checked={settings?.autoRefresh}
              onChange={(e) => handleSettingChange('autoRefresh', e?.target?.checked)}
            />
            
            <Checkbox
              label="Sound Effects"
              description="Play sounds for notifications and interactions"
              checked={settings?.soundEffects}
              onChange={(e) => handleSettingChange('soundEffects', e?.target?.checked)}
            />
            
            <Checkbox
              label="Animations"
              description="Enable smooth animations and transitions"
              checked={settings?.animations}
              onChange={(e) => handleSettingChange('animations', e?.target?.checked)}
            />
            
            <Checkbox
              label="Compact Mode"
              description="Use a more compact layout to show more information"
              checked={settings?.compactMode}
              onChange={(e) => handleSettingChange('compactMode', e?.target?.checked)}
            />
            
            <Checkbox
              label="Show Balance"
              description="Display token balances and portfolio values"
              checked={settings?.showBalance}
              onChange={(e) => handleSettingChange('showBalance', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Default Views */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Layout" size={16} />
            <span>Default Views</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Default Landing Page"
              options={defaultViewOptions}
              value={settings?.defaultView}
              onChange={(value) => handleSettingChange('defaultView', value)}
              description="Page to show when you open the app"
            />
            
            <Select
              label="Default Chart Type"
              options={chartTypeOptions}
              value={settings?.chartType}
              onChange={(value) => handleSettingChange('chartType', value)}
              description="Preferred chart visualization"
            />
          </div>
          
          <Select
            label="Default Timeframe"
            options={timeframeOptions}
            value={settings?.timeframe}
            onChange={(value) => handleSettingChange('timeframe', value)}
            description="Default time period for charts and data"
            className="max-w-md"
          />
        </div>

        {/* Data Management */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Database" size={16} />
            <span>Data Management</span>
          </h3>
          
          <div className="space-y-4">
            <Checkbox
              label="Auto Backup"
              description="Automatically backup your settings and preferences"
              checked={settings?.autoBackup}
              onChange={(e) => handleSettingChange('autoBackup', e?.target?.checked)}
            />
            
            <Select
              label="Export Format"
              options={exportFormatOptions}
              value={settings?.exportFormat}
              onChange={(value) => handleSettingChange('exportFormat', value)}
              description="Default format for data exports"
              className="max-w-md"
            />
          </div>
          
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportData}
              iconName="Download"
              iconPosition="left"
            >
              Export Data
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleImportData}
              iconName="Upload"
              iconPosition="left"
            >
              Import Data
            </Button>
            
            <Button
              variant="destructive"
              size="sm"
              onClick={handleClearCache}
              iconName="Trash2"
              iconPosition="left"
            >
              Clear Cache
            </Button>
          </div>
        </div>

        {/* Storage Information */}
        <div className="p-4 bg-muted/30 rounded-lg border border-border">
          <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="HardDrive" size={16} />
            <span>Storage Information</span>
          </h4>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-muted-foreground">Cache Size</div>
              <div className="font-medium text-foreground">2.4 MB</div>
            </div>
            <div>
              <div className="text-muted-foreground">Settings Size</div>
              <div className="font-medium text-foreground">156 KB</div>
            </div>
            <div>
              <div className="text-muted-foreground">Offline Data</div>
              <div className="font-medium text-foreground">8.7 MB</div>
            </div>
            <div>
              <div className="text-muted-foreground">Total Usage</div>
              <div className="font-medium text-foreground">11.3 MB</div>
            </div>
          </div>
        </div>

        {/* Performance Tips */}
        <div className="p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20">
          <div className="flex items-start space-x-3">
            <Icon name="Zap" size={20} className="text-primary mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground mb-2">Performance Tips</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Disable animations on slower devices for better performance</li>
                <li>• Use compact mode to reduce memory usage</li>
                <li>• Clear cache regularly to free up storage space</li>
                <li>• Enable auto-refresh only when needed to save bandwidth</li>
              </ul>
            </div>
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
            Save Settings
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationSettings;