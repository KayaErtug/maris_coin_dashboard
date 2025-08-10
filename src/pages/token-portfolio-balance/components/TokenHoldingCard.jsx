import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TokenHoldingCard = ({ token, isMarisToken = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { name, symbol, balance, usdValue, priceChange, logo, airdropEarnings, projectedValue, transactions } = token;
  const isPositive = priceChange >= 0;

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div 
        className="p-4 cursor-pointer hover:bg-muted/50 transition-smooth"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Image 
                src={logo} 
                alt={`${name} logo`} 
                className="w-10 h-10 rounded-full"
              />
              {isMarisToken && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full flex items-center justify-center">
                  <Icon name="Star" size={10} className="text-accent-foreground" />
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-semibold text-foreground">{name}</h3>
                {isMarisToken && (
                  <span className="px-2 py-0.5 bg-accent/20 text-accent text-xs rounded-full font-medium">
                    AIRDROP
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{symbol}</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="font-semibold text-foreground">
              ${usdValue?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="flex items-center justify-end space-x-1">
              <Icon 
                name={isPositive ? "ArrowUp" : "ArrowDown"} 
                size={12} 
                className={isPositive ? "text-success" : "text-error"} 
              />
              <span className={`text-xs font-medium ${isPositive ? "text-success" : "text-error"}`}>
                {isPositive ? "+" : ""}{priceChange?.toFixed(2)}%
              </span>
            </div>
          </div>
          
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={16} 
            className="text-muted-foreground ml-2" 
          />
        </div>
        
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Balance: {balance?.toLocaleString('en-US', { maximumFractionDigits: 6 })} {symbol}
          </span>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-xs text-muted-foreground">Updated 2m ago</span>
          </div>
        </div>
      </div>
      {isExpanded && (
        <div className="border-t border-border bg-muted/30">
          {isMarisToken && (
            <div className="p-4 border-b border-border">
              <h4 className="font-medium text-foreground mb-3">Airdrop Details</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Total Earned</p>
                  <p className="font-semibold text-foreground">
                    {airdropEarnings?.total?.toLocaleString()} MARIS
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Projected Value</p>
                  <p className="font-semibold text-success">
                    ${projectedValue?.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">From Tasks</p>
                  <p className="text-sm text-foreground">
                    {airdropEarnings?.fromTasks?.toLocaleString()} MARIS
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">From Referrals</p>
                  <p className="text-sm text-foreground">
                    {airdropEarnings?.fromReferrals?.toLocaleString()} MARIS
                  </p>
                </div>
              </div>
            </div>
          )}
          
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-foreground">Recent Transactions</h4>
              <button className="text-xs text-primary hover:underline">View All</button>
            </div>
            <div className="space-y-2">
              {transactions?.slice(0, 3)?.map((tx, index) => (
                <div key={index} className="flex items-center justify-between py-2">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name={tx?.type === 'received' ? "ArrowDownLeft" : "ArrowUpRight"} 
                      size={14} 
                      className={tx?.type === 'received' ? "text-success" : "text-error"} 
                    />
                    <div>
                      <p className="text-xs font-medium text-foreground capitalize">{tx?.type}</p>
                      <p className="text-xs text-muted-foreground">{tx?.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-medium ${tx?.type === 'received' ? "text-success" : "text-error"}`}>
                      {tx?.type === 'received' ? "+" : "-"}{tx?.amount} {symbol}
                    </p>
                    <p className="text-xs text-muted-foreground">${tx?.usdValue}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TokenHoldingCard;