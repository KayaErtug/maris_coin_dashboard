import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const MobileTabNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/dashboard-overview',
      icon: 'LayoutDashboard',
      badge: null
    },
    {
      label: 'Tasks',
      path: '/daily-tasks-missions',
      icon: 'CheckSquare',
      badge: 3
    },
    {
      label: 'Referrals',
      path: '/referral-management-hub',
      icon: 'Users',
      badge: null
    },
    {
      label: 'Portfolio',
      path: '/token-portfolio-balance',
      icon: 'Wallet',
      badge: null
    },
    {
      label: 'Profile',
      path: '/user-profile-settings',
      icon: 'Settings',
      badge: null
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-100 bg-card/95 backdrop-blur-md border-t border-border">
      <div className="flex items-center justify-around px-2 py-2 safe-area-pb">
        {navigationItems?.map((item) => {
          const active = isActive(item?.path);
          
          return (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`flex flex-col items-center justify-center min-w-0 flex-1 py-2 px-1 transition-smooth ${
                active
                  ? 'text-primary' :'text-muted-foreground'
              }`}
              style={{ minHeight: '44px' }}
            >
              <div className="relative mb-1">
                <Icon 
                  name={item?.icon} 
                  size={20} 
                  className={active ? 'text-primary' : 'text-muted-foreground'}
                />
                {item?.badge && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center font-medium">
                    {item?.badge > 9 ? '9+' : item?.badge}
                  </span>
                )}
              </div>
              <span className={`text-xs font-medium truncate max-w-full ${
                active ? 'text-primary' : 'text-muted-foreground'
              }`}>
                {item?.label}
              </span>
              {/* Active indicator */}
              {active && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></div>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileTabNavigation;