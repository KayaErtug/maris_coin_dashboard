//  src/pages/dashboard-overview/index.jsx



import React, { useState, useEffect } from 'react';
import NavigationHeader from '../../components/ui/NavigationHeader';
import DesktopSidebarNavigation from '../../components/ui/DesktopSidebarNavigation';
import MobileTabNavigation from '../../components/ui/MobileTabNavigation';
import HeroSection from './components/HeroSection';
import MetricsGrid from './components/MetricsGrid';
import QuickActions from './components/QuickActions';
import ActivityFeed from './components/ActivityFeed';
import LaunchCountdown from './components/LaunchCountdown';
import StatsOverview from './components/StatsOverview';

const DashboardOverview = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [user, setUser] = useState({
    name: "Haldun Aydogdu",
    email: "haldun31448@gmail.com",
    avatar: null
  });

  const notifications = [
    {
      id: 1,
      title: "Daily Task Available",
      message: "Complete today\'s check-in to earn 50 tokens",
      time: "5 minutes ago",
      read: false
    },
    {
      id: 2,
      title: "New Referral Joined",
      message: "Sarah completed registration using your link",
      time: "2 hours ago",
      read: false
    },
    {
      id: 3,
      title: "Token Milestone Reached",
      message: "Congratulations! You've earned 10,000 tokens",
      time: "1 day ago",
      read: true
    }
  ];

  const handleLogout = () => {
    // Handle logout logic
    console.log('User logged out');
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  // Auto theme switching based on time
  useEffect(() => {
    const updateTheme = () => {
      const hour = new Date()?.getHours();
      const isDaytime = hour >= 6 && hour < 18;
      const savedTheme = localStorage.getItem('theme');
      
      if (!savedTheme) {
        document.documentElement?.classList?.toggle('dark', !isDaytime);
      }
    };

    updateTheme();
    const interval = setInterval(updateTheme, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <NavigationHeader 
        user={user}
        onLogout={handleLogout}
        notifications={notifications}
      />

      {/* Desktop Sidebar */}
      <DesktopSidebarNavigation 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={toggleSidebar}
      />

      {/* Main Content */}
      <main className={`pt-16 pb-20 lg:pb-6 transition-all duration-300 ${
        sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Hero Section */}
          <HeroSection />

          {/* Metrics Grid */}
          <MetricsGrid />

          {/* Quick Actions */}
          <QuickActions />

          {/* Two Column Layout for Desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content Column */}
            <div className="lg:col-span-2 space-y-6">
              <ActivityFeed />
              <StatsOverview />
            </div>

            {/* Sidebar Column */}
            <div className="space-y-6">
              <LaunchCountdown />
              
              {/* Additional Info Card */}
              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Getting Started</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-muted-foreground">Account verified</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-muted-foreground">First task completed</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    <span className="text-foreground">Complete daily tasks</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-muted rounded-full"></div>
                    <span className="text-muted-foreground">Refer 5 friends</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Tab Navigation */}
      <MobileTabNavigation />
    </div>
  );
};

export default DashboardOverview;