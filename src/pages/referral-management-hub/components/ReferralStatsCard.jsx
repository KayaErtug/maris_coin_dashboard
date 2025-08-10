import React from 'react';
import Icon from '../../../components/AppIcon';

const ReferralStatsCard = ({ title, value, subtitle, icon, trend, trendValue, color = "primary" }) => {
  const colorClasses = {
    primary: "from-primary/10 to-primary/5 border-primary/20",
    success: "from-success/10 to-success/5 border-success/20",
    warning: "from-warning/10 to-warning/5 border-warning/20",
    secondary: "from-secondary/10 to-secondary/5 border-secondary/20"
  };

  const iconColors = {
    primary: "text-primary",
    success: "text-success",
    warning: "text-warning",
    secondary: "text-secondary"
  };

  return (
    <div className={`bg-gradient-to-br ${colorClasses?.[color]} border rounded-xl p-4 transition-smooth hover:shadow-elevation-1`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-${color} to-${color}/80 flex items-center justify-center`}>
          <Icon name={icon} size={20} color="white" />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
            trend === 'up' ?'bg-success/10 text-success' 
              : trend === 'down' ?'bg-error/10 text-error' :'bg-muted text-muted-foreground'
          }`}>
            <Icon 
              name={trend === 'up' ? 'TrendingUp' : trend === 'down' ? 'TrendingDown' : 'Minus'} 
              size={12} 
            />
            <span>{trendValue}</span>
          </div>
        )}
      </div>
      <div className="space-y-1">
        <h3 className="text-2xl font-bold text-foreground">{value}</h3>
        <p className="text-sm font-medium text-foreground">{title}</p>
        {subtitle && (
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
  );
};

export default ReferralStatsCard;