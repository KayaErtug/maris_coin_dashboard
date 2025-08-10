import React from 'react';
import Icon from '../../../components/AppIcon';

const PortfolioHeroCard = ({ portfolioData }) => {
  const { totalBalance, change24h, changePercentage, lastUpdated } = portfolioData;
  const isPositive = changePercentage >= 0;

  return (
    <div className="bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 rounded-xl border border-border p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Total Portfolio Value</h2>
        <div className="flex items-center space-x-2">
          <Icon name="RefreshCw" size={16} className="text-muted-foreground animate-spin" />
          <span className="text-xs text-muted-foreground">Live</span>
        </div>
      </div>
      <div className="space-y-3">
        <div>
          <div className="text-3xl font-bold text-foreground mb-1">
            ${totalBalance?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="flex items-center space-x-2">
            <Icon 
              name={isPositive ? "TrendingUp" : "TrendingDown"} 
              size={16} 
              className={isPositive ? "text-success" : "text-error"} 
            />
            <span className={`text-sm font-medium ${isPositive ? "text-success" : "text-error"}`}>
              {isPositive ? "+" : ""}${change24h?.toFixed(2)} ({isPositive ? "+" : ""}{changePercentage?.toFixed(2)}%)
            </span>
            <span className="text-xs text-muted-foreground">24h</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t border-border/50">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              Last updated: {lastUpdated}
            </span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-xs text-success font-medium">Real-time</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioHeroCard;