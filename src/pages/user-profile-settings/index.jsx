import React, { useState } from 'react';
import NavigationHeader from '../../components/ui/NavigationHeader';
import DesktopSidebarNavigation from '../../components/ui/DesktopSidebarNavigation';
import MobileTabNavigation from '../../components/ui/MobileTabNavigation';

import ProfileHeader from './components/ProfileHeader';
import AccountInformation from './components/AccountInformation';

const UserProfileSettings = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Mock user data
  const [user, setUser] = useState({
    name: 'Haldun Aydogdu',
    email: 'haldun31448@gmail.com',
    profilePhotoUrl: '', // placeholder
  });

  const handleUserUpdate = (updatedData) => {
    setUser((prev) => ({ ...prev, ...updatedData }));
    console.log('User updated:', updatedData);
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader user={user} />
      <DesktopSidebarNavigation
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <main
        className={`pt-16 pb-20 lg:pb-6 transition-all duration-300 ${
          sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'
        }`}
      >
        <div className="p-6 space-y-6">
          <h1 className="text-2xl font-bold text-foreground mb-4">User Profile Settings</h1>
          <ProfileHeader user={user} onUserUpdate={handleUserUpdate} />
          <AccountInformation user={user} onUserUpdate={handleUserUpdate} />
        </div>
      </main>
      <MobileTabNavigation />
    </div>
  );
};

export default UserProfileSettings;
