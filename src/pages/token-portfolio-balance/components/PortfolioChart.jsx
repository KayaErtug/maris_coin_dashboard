import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';


const PortfolioChart = ({ chartData }) => {
  const [timeRange, setTimeRange] = useState('7d');
  
  const timeRanges = [
    { key: '24h', label: '24H' },
    { key: '7d', label: '7D' },
    { key: '30d', label: '30D' },
    { key: '90d', label: '90D' },
    { key: '1y', label: '1Y' }
  ];

  // Mock chart data based on time range
  const getChartData = (range) => {
    const baseData = [
      { date: '2025-08-01', value: 12450.00 },
      { date: '2025-08-02', value: 12680.50 },
      { date: '2025-08-03', value: 12320.75 },
      { date: '2025-08-04', value: 12890.25 },
      { date: '2025-08-05', value: 13150.00 },
      { date: '2025-08-06', value: 12975.50 },
      { date: '2025-08-07', value: 13245.75 }
    ];
    
    return baseData;
  };

  const data = getChartData(timeRange);
  const currentValue = data?.[data?.length - 1]?.value || 0;
  const previousValue = data?.[data?.length - 2]?.value || 0;
  const change = currentValue - previousValue;
  const changePercentage = ((change / previousValue) * 100);
  const isPositive = change >= 0;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-elevation-1">
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <p className="font-semibold text-foreground">
            ${payload?.[0]?.value?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Portfolio Performance</h3>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-foreground">
              ${currentValue?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <div className="flex items-center space-x-1">
              <Icon 
                name={isPositive ? "TrendingUp" : "TrendingDown"} 
                size={16} 
                className={isPositive ? "text-success" : "text-error"} 
              />
              <span className={`text-sm font-medium ${isPositive ? "text-success" : "text-error"}`}>
                {isPositive ? "+" : ""}${change?.toFixed(2)} ({isPositive ? "+" : ""}{changePercentage?.toFixed(2)}%)
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
          {timeRanges?.map((range) => (
            <button
              key={range?.key}
              onClick={() => setTimeRange(range?.key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-smooth ${
                timeRange === range?.key
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {range?.label}
            </button>
          ))}
        </div>
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="date" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickFormatter={(value) => new Date(value)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickFormatter={(value) => `$${(value / 1000)?.toFixed(1)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke={isPositive ? "hsl(var(--success))" : "hsl(var(--error))"}
              strokeWidth={2}
              dot={{ fill: isPositive ? "hsl(var(--success))" : "hsl(var(--error))", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: isPositive ? "hsl(var(--success))" : "hsl(var(--error))", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-muted-foreground">Portfolio Value</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Clock" size={12} />
          <span>Updated 2 minutes ago</span>
        </div>
      </div>
    </div>
  );
};

export default PortfolioChart;