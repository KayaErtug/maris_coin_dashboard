import React from 'react';
import Icon from '../../../components/AppIcon';

const BrandHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <div className="flex items-center justify-center space-x-3 mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-elevation-2">
          <Icon name="Coins" size={32} color="white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Maris Coin
          </h1>
          <p className="text-sm text-muted-foreground">
            The Future of Digital Assets
          </p>
        </div>
      </div>
      
      {/* Welcome Message */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-foreground">
          Welcome to the Future
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Join the exclusive Maris Coin airdrop and be part of the next generation cryptocurrency launching in May 2026
        </p>
      </div>
      
      {/* Launch Countdown Badge */}
      <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full px-4 py-2 mt-4">
        <Icon name="Rocket" size={16} className="text-primary" />
        <span className="text-sm font-medium text-foreground">
          Token Launch: May 2026
        </span>
      </div>
    </div>
  );
};

export default BrandHeader;