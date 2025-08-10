import React, { useState, useEffect } from 'react';
import NavigationHeader from '../../components/ui/NavigationHeader';
import DesktopSidebarNavigation from '../../components/ui/DesktopSidebarNavigation';
import MobileTabNavigation from '../../components/ui/MobileTabNavigation';
import PortfolioHeroCard from './components/PortfolioHeroCard';
import TokenHoldingCard from './components/TokenHoldingCard';
import AddTokenModal from './components/AddTokenModal';
import PortfolioChart from './components/PortfolioChart';
import TransactionHistory from './components/TransactionHistory';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const TokenPortfolioBalance = () => {
  const [user] = useState({
    name: 'Haldun Aydogdu',
    email: 'haldun31448@gmail.com',
    avatar: null
  });

  const [notifications] = useState([
    {
      title: 'Token Price Alert',
      message: 'MARIS token projected value updated',
      time: '5 minutes ago',
      read: false
    },
    {
      title: 'Portfolio Update',
      message: 'Your portfolio gained +2.5% today',
      time: '1 hour ago',
      read: false
    }
  ]);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isAddTokenModalOpen, setIsAddTokenModalOpen] = useState(false);
  const [tokens, setTokens] = useState([
    {
      id: 'maris-coin',
      name: 'Maris Coin',
      symbol: 'MARIS',
      balance: 125000,
      usdValue: 0, // Pre-launch token
      priceChange: 0,
      logo: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=100&h=100&fit=crop&crop=center',
      airdropEarnings: {
        total: 125000,
        fromTasks: 85000,
        fromReferrals: 40000
      },
      projectedValue: 12500, // $0.10 per token projection
      transactions: [
        {
          type: 'airdrop',
          amount: 5000,
          usdValue: 500,
          date: '2025-08-07',
          time: '14:30',
          tokenSymbol: 'MARIS',
          tokenLogo: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=100&h=100&fit=crop&crop=center',
          txHash: '0x1234567890abcdef1234567890abcdef12345678'
        },
        {
          type: 'airdrop',
          amount: 3000,
          usdValue: 300,
          date: '2025-08-06',
          time: '09:15',
          tokenSymbol: 'MARIS',
          tokenLogo: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=100&h=100&fit=crop&crop=center',
          txHash: '0xabcdef1234567890abcdef1234567890abcdef12'
        }
      ]
    },
    {
      id: 'ethereum',
      name: 'Ethereum',
      symbol: 'ETH',
      balance: 2.5,
      usdValue: 6625.00,
      priceChange: -1.2,
      logo: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
      transactions: [
        {
          type: 'received',
          amount: 0.5,
          usdValue: 1325,
          date: '2025-08-05',
          time: '16:45',
          tokenSymbol: 'ETH',
          tokenLogo: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
          txHash: '0x9876543210fedcba9876543210fedcba98765432'
        }
      ]
    },
    {
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'BTC',
      balance: 0.15,
      usdValue: 6487.50,
      priceChange: 2.5,
      logo: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
      transactions: [
        {
          type: 'sent',
          amount: 0.05,
          usdValue: 2162.5,
          date: '2025-08-04',
          time: '11:20',
          tokenSymbol: 'BTC',
          tokenLogo: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
          txHash: '0xfedcba9876543210fedcba9876543210fedcba98'
        }
      ]
    }
  ]);

  const portfolioData = {
    totalBalance: tokens?.reduce((sum, token) => sum + token?.usdValue, 0) + 12500, // Include projected MARIS value
    change24h: 325.75,
    changePercentage: 2.1,
    lastUpdated: 'Aug 7, 2025 8:14 PM'
  };

  const allTransactions = tokens?.flatMap(token => token?.transactions)?.sort((a, b) => {
    const dateA = new Date(`${a.date} ${a.time}`);
    const dateB = new Date(`${b.date} ${b.time}`);
    return dateB - dateA;
  });

  const handleLogout = () => {
    console.log('User logged out');
  };

  const handleAddToken = (newToken) => {
    setTokens(prev => [...prev, newToken]);
  };

  const handleRefreshPortfolio = () => {
    console.log('Refreshing portfolio data...');
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader 
        user={user}
        onLogout={handleLogout}
        notifications={notifications}
      />
      <DesktopSidebarNavigation 
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      <main className={`lg:ml-60 ${isSidebarCollapsed ? 'lg:ml-16' : ''} pt-16 pb-20 lg:pb-6 transition-all duration-300`}>
        <div className="p-4 lg:p-6 max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                Token Portfolio & Balance
              </h1>
              <p className="text-muted-foreground">
                Track your Maris Coin holdings and cryptocurrency investments
              </p>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefreshPortfolio}
                iconName="RefreshCw"
                iconPosition="left"
                className="hidden sm:flex"
              >
                Refresh
              </Button>
              <Button
                onClick={() => setIsAddTokenModalOpen(true)}
                iconName="Plus"
                iconPosition="left"
                size="sm"
              >
                <span className="hidden sm:inline">Add Token</span>
                <span className="sm:hidden">Add</span>
              </Button>
            </div>
          </div>

          {/* Portfolio Hero Card */}
          <PortfolioHeroCard portfolioData={portfolioData} />

          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-3 lg:gap-6 mb-6">
            <div className="lg:col-span-2">
              <PortfolioChart chartData={[]} />
            </div>
            <div className="space-y-4">
              <div className="bg-card rounded-lg border border-border p-4">
                <h3 className="font-semibold text-foreground mb-3">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Tokens</span>
                    <span className="font-medium text-foreground">{tokens?.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Best Performer</span>
                    <div className="flex items-center space-x-1">
                      <span className="font-medium text-success">BTC</span>
                      <Icon name="TrendingUp" size={12} className="text-success" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Transactions</span>
                    <span className="font-medium text-foreground">{allTransactions?.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Chart */}
          <div className="lg:hidden mb-6">
            <PortfolioChart chartData={[]} />
          </div>

          {/* Token Holdings */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground">Your Holdings</h2>
              <span className="text-sm text-muted-foreground">
                {tokens?.length} token{tokens?.length !== 1 ? 's' : ''}
              </span>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {tokens?.map((token) => (
                <TokenHoldingCard 
                  key={token?.id} 
                  token={token} 
                  isMarisToken={token?.symbol === 'MARIS'}
                />
              ))}
              
              {/* Add Token Card */}
              <div 
                onClick={() => setIsAddTokenModalOpen(true)}
                className="bg-card rounded-lg border border-dashed border-border p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-muted/30 transition-smooth min-h-[120px]"
              >
                <Icon name="Plus" size={24} className="text-muted-foreground mb-2" />
                <p className="text-sm font-medium text-muted-foreground">Add Token</p>
                <p className="text-xs text-muted-foreground text-center mt-1">
                  Track more cryptocurrencies
                </p>
              </div>
            </div>
          </div>

          {/* Transaction History */}
          <TransactionHistory transactions={allTransactions} />
        </div>
      </main>
      <MobileTabNavigation />
      <AddTokenModal 
        isOpen={isAddTokenModalOpen}
        onClose={() => setIsAddTokenModalOpen(false)}
        onAddToken={handleAddToken}
      />
    </div>
  );
};

export default TokenPortfolioBalance;