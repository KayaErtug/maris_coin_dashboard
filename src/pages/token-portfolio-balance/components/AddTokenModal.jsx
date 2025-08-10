import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Image from '../../../components/AppImage';

const AddTokenModal = ({ isOpen, onClose, onAddToken }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTokens, setSelectedTokens] = useState([]);

  // Mock search results
  const mockTokens = [
    {
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'BTC',
      logo: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
      currentPrice: 43250.00,
      marketCap: 847000000000,
      priceChange24h: 2.5
    },
    {
      id: 'ethereum',
      name: 'Ethereum',
      symbol: 'ETH',
      logo: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
      currentPrice: 2650.00,
      marketCap: 318000000000,
      priceChange24h: -1.2
    },
    {
      id: 'cardano',
      name: 'Cardano',
      symbol: 'ADA',
      logo: 'https://assets.coingecko.com/coins/images/975/large/cardano.png',
      currentPrice: 0.52,
      marketCap: 18500000000,
      priceChange24h: 4.8
    },
    {
      id: 'solana',
      name: 'Solana',
      symbol: 'SOL',
      logo: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
      currentPrice: 98.50,
      marketCap: 42000000000,
      priceChange24h: -0.8
    },
    {
      id: 'polygon',
      name: 'Polygon',
      symbol: 'MATIC',
      logo: 'https://assets.coingecko.com/coins/images/4713/large/matic-token-icon.png',
      currentPrice: 0.85,
      marketCap: 8200000000,
      priceChange24h: 3.2
    }
  ];

  useEffect(() => {
    if (searchQuery?.length > 0) {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        const filtered = mockTokens?.filter(token => 
          token?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
          token?.symbol?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        );
        setSearchResults(filtered);
        setIsLoading(false);
      }, 500);
    } else {
      setSearchResults(mockTokens?.slice(0, 5));
    }
  }, [searchQuery]);

  const handleTokenSelect = (token) => {
    setSelectedTokens(prev => {
      const isSelected = prev?.find(t => t?.id === token?.id);
      if (isSelected) {
        return prev?.filter(t => t?.id !== token?.id);
      } else {
        return [...prev, token];
      }
    });
  };

  const handleAddTokens = () => {
    selectedTokens?.forEach(token => {
      onAddToken({
        ...token,
        balance: 0,
        usdValue: 0,
        priceChange: token?.priceChange24h,
        transactions: []
      });
    });
    setSelectedTokens([]);
    setSearchQuery('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-200 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-card rounded-xl border border-border shadow-elevation-2 w-full max-w-md max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Add Tokens to Portfolio</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>
        
        <div className="p-6">
          <Input
            label="Search Tokens"
            type="text"
            placeholder="Search by name or symbol..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="mb-4"
          />
          
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Icon name="Loader2" size={24} className="animate-spin text-muted-foreground" />
              </div>
            ) : (
              searchResults?.map((token) => {
                const isSelected = selectedTokens?.find(t => t?.id === token?.id);
                const isPositive = token?.priceChange24h >= 0;
                
                return (
                  <div
                    key={token?.id}
                    onClick={() => handleTokenSelect(token)}
                    className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-smooth ${
                      isSelected 
                        ? 'border-primary bg-primary/10' :'border-border hover:bg-muted/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Image 
                        src={token?.logo} 
                        alt={`${token?.name} logo`} 
                        className="w-8 h-8 rounded-full"
                      />
                      <div>
                        <p className="font-medium text-foreground">{token?.name}</p>
                        <p className="text-sm text-muted-foreground">{token?.symbol}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground">
                        ${token?.currentPrice?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                      <div className="flex items-center space-x-1">
                        <Icon 
                          name={isPositive ? "ArrowUp" : "ArrowDown"} 
                          size={12} 
                          className={isPositive ? "text-success" : "text-error"} 
                        />
                        <span className={`text-xs ${isPositive ? "text-success" : "text-error"}`}>
                          {isPositive ? "+" : ""}{token?.priceChange24h?.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                    {isSelected && (
                      <Icon name="Check" size={16} className="text-primary ml-2" />
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
        
        <div className="p-6 border-t border-border">
          <div className="flex space-x-3">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={handleAddTokens} 
              disabled={selectedTokens?.length === 0}
              className="flex-1"
            >
              Add {selectedTokens?.length > 0 ? `${selectedTokens?.length} ` : ''}Token{selectedTokens?.length !== 1 ? 's' : ''}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTokenModal;