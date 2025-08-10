import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const DesktopSidebarNavigation = ({ isCollapsed = false, onToggleCollapse }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/dashboard-overview',
      icon: 'LayoutDashboard',
      badge: null,
      tooltip: 'View your airdrop progress and key metrics'
    },
    {
      label: 'Daily Tasks',
      path: '/daily-tasks-missions',
      icon: 'CheckSquare',
      badge: 3,
      tooltip: 'Complete tasks to earn tokens'
    },
    {
      label: 'Referrals',
      path: '/referral-management-hub',
      icon: 'Users',
      badge: null,
      tooltip: 'Manage your referral network'
    },
    {
      label: 'Portfolio',
      path: '/token-portfolio-balance',
      icon: 'Wallet',
      badge: null,
      tooltip: 'Track your token balance and earnings'
    },
    {
      label: 'Profile',
      path: '/user-profile-settings',
      icon: 'Settings',
      badge: null,
      tooltip: 'Manage your account settings'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <aside className={`hidden lg:flex lg:fixed lg:left-0 lg:top-16 lg:bottom-0 lg:z-100 bg-card border-r border-border transition-all duration-300 ${
      isCollapsed ? 'lg:w-16' : 'lg:w-60'
    }`}>
      <div className="flex flex-col w-full">
        {/* Collapse Toggle */}
        <div className="flex items-center justify-end p-4 border-b border-border">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="w-8 h-8"
          >
            <Icon 
              name={isCollapsed ? "ChevronRight" : "ChevronLeft"} 
              size={16} 
            />
          </Button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2">
          {navigationItems?.map((item) => {
            const active = isActive(item?.path);
            
            return (
              <div key={item?.path} className="relative group">
                <button
                  onClick={() => handleNavigation(item?.path)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth ${
                    active
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  } ${isCollapsed ? 'justify-center' : 'justify-start'}`}
                  title={isCollapsed ? item?.tooltip : ''}
                >
                  <div className="relative flex items-center">
                    <Icon 
                      name={item?.icon} 
                      size={20} 
                      className={active ? 'text-primary-foreground' : ''}
                    />
                    {item?.badge && (
                      <span className={`absolute -top-1 -right-1 w-4 h-4 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center font-medium ${
                        isCollapsed ? '' : 'hidden'
                      }`}>
                        {item?.badge > 9 ? '9+' : item?.badge}
                      </span>
                    )}
                  </div>
                  
                  {!isCollapsed && (
                    <>
                      <span className="flex-1 text-left">{item?.label}</span>
                      {item?.badge && (
                        <span className="w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center font-medium">
                          {item?.badge > 9 ? '9+' : item?.badge}
                        </span>
                      )}
                    </>
                  )}
                </button>
                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded border border-border shadow-elevation-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                    {item?.label}
                    {item?.badge && (
                      <span className="ml-2 px-1.5 py-0.5 bg-accent text-accent-foreground rounded-full text-xs">
                        {item?.badge}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        {!isCollapsed && (
          <div className="p-4 border-t border-border">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Rocket" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">Launch Countdown</span>
              </div>
              <p className="text-xs text-muted-foreground mb-2">
                Maris Coin launches in May 2026
              </p>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                45% progress to launch
              </p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default DesktopSidebarNavigation;