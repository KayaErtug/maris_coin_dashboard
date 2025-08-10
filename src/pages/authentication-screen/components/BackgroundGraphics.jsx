import React from 'react';
import Icon from '../../../components/AppIcon';

const BackgroundGraphics = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 opacity-10 animate-pulse">
        <Icon name="Bitcoin" size={48} className="text-primary" />
      </div>
      
      <div className="absolute top-40 right-16 opacity-10 animate-pulse delay-1000">
        <Icon name="TrendingUp" size={40} className="text-secondary" />
      </div>
      
      <div className="absolute bottom-32 left-20 opacity-10 animate-pulse delay-2000">
        <Icon name="Coins" size={44} className="text-accent" />
      </div>
      
      <div className="absolute bottom-20 right-12 opacity-10 animate-pulse delay-500">
        <Icon name="Zap" size={36} className="text-primary" />
      </div>
      
      <div className="absolute top-1/2 left-4 opacity-10 animate-pulse delay-1500">
        <Icon name="Shield" size={32} className="text-secondary" />
      </div>
      
      <div className="absolute top-1/3 right-8 opacity-10 animate-pulse delay-3000">
        <Icon name="Globe" size={38} className="text-accent" />
      </div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-gradient-to-br from-secondary/5 to-accent/5 rounded-full blur-xl animate-pulse delay-2000"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-br from-accent/5 to-primary/5 rounded-full blur-xl animate-pulse delay-1000"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(var(--color-primary), 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(var(--color-primary), 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
    </div>
  );
};

export default BackgroundGraphics;