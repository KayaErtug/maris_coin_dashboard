import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const TransactionHistory = ({ transactions }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filter, setFilter] = useState('all');

  const filters = [
    { key: 'all', label: 'All', count: transactions?.length },
    { key: 'received', label: 'Received', count: transactions?.filter(tx => tx?.type === 'received')?.length },
    { key: 'sent', label: 'Sent', count: transactions?.filter(tx => tx?.type === 'sent')?.length },
    { key: 'airdrop', label: 'Airdrop', count: transactions?.filter(tx => tx?.type === 'airdrop')?.length }
  ];

  const filteredTransactions = filter === 'all' 
    ? transactions 
    : transactions?.filter(tx => tx?.type === filter);

  const displayedTransactions = isExpanded 
    ? filteredTransactions 
    : filteredTransactions?.slice(0, 5);

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'received':
        return 'ArrowDownLeft';
      case 'sent':
        return 'ArrowUpRight';
      case 'airdrop':
        return 'Gift';
      default:
        return 'ArrowRightLeft';
    }
  };

  const getTransactionColor = (type) => {
    switch (type) {
      case 'received': case'airdrop':
        return 'text-success';
      case 'sent':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Transaction History</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            {isExpanded ? 'Show Less' : 'Show All'}
          </Button>
        </div>
        
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {filters?.map((filterOption) => (
            <button
              key={filterOption?.key}
              onClick={() => setFilter(filterOption?.key)}
              className={`flex-1 py-2 px-3 text-xs font-medium rounded-md transition-smooth ${
                filter === filterOption?.key
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {filterOption?.label}
              {filterOption?.count > 0 && (
                <span className="ml-1 px-1.5 py-0.5 bg-accent/20 text-accent rounded-full text-xs">
                  {filterOption?.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="divide-y divide-border">
        {displayedTransactions?.length > 0 ? (
          displayedTransactions?.map((transaction, index) => (
            <div key={index} className="p-4 hover:bg-muted/30 transition-smooth">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center ${getTransactionColor(transaction?.type)}`}>
                    <Icon name={getTransactionIcon(transaction?.type)} size={18} />
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Image 
                      src={transaction?.tokenLogo} 
                      alt={`${transaction?.tokenSymbol} logo`} 
                      className="w-6 h-6 rounded-full"
                    />
                    <div>
                      <p className="font-medium text-foreground capitalize">
                        {transaction?.type} {transaction?.tokenSymbol}
                      </p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <span>{transaction?.date}</span>
                        <span>•</span>
                        <span>{transaction?.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className={`font-semibold ${getTransactionColor(transaction?.type)}`}>
                    {transaction?.type === 'sent' ? '-' : '+'}
                    {transaction?.amount?.toLocaleString('en-US', { maximumFractionDigits: 6 })} {transaction?.tokenSymbol}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    ${transaction?.usdValue?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
              
              {transaction?.txHash && (
                <div className="mt-3 pt-3 border-t border-border/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Icon name="Hash" size={14} className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground font-mono">
                        {transaction?.txHash?.slice(0, 10)}...{transaction?.txHash?.slice(-8)}
                      </span>
                    </div>
                    <button className="text-xs text-primary hover:underline flex items-center space-x-1">
                      <Icon name="ExternalLink" size={12} />
                      <span>View on Explorer</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="p-8 text-center">
            <Icon name="Receipt" size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
            <h4 className="font-medium text-foreground mb-2">No Transactions Found</h4>
            <p className="text-sm text-muted-foreground">
              {filter === 'all' ?'Your transaction history will appear here once you start trading.'
                : `No ${filter} transactions found.`
              }
            </p>
          </div>
        )}
      </div>
      {!isExpanded && filteredTransactions?.length > 5 && (
        <div className="p-4 border-t border-border text-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(true)}
            className="text-primary"
          >
            View {filteredTransactions?.length - 5} more transactions
          </Button>
        </div>
      )}
    </div>
  );
};

export default TransactionHistory;