import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MarketDataWidget = ({ onStockClick }) => {
  const [marketData, setMarketData] = useState([
    {
      symbol: 'SPY',
      name: 'SPDR S&P 500 ETF',
      price: 428.50,
      change: 2.15,
      changePercent: 0.50,
      volume: '45.2M',
      trend: 'up'
    },
    {
      symbol: 'QQQ',
      name: 'Invesco QQQ Trust',
      price: 365.20,
      change: -1.80,
      changePercent: -0.49,
      volume: '32.8M',
      trend: 'down'
    },
    {
      symbol: 'DIA',
      name: 'SPDR Dow Jones Industrial',
      price: 342.75,
      change: 0.95,
      changePercent: 0.28,
      volume: '12.4M',
      trend: 'up'
    },
    {
      symbol: 'IWM',
      name: 'iShares Russell 2000 ETF',
      price: 198.45,
      change: -0.65,
      changePercent: -0.33,
      volume: '28.1M',
      trend: 'down'
    }
  ]);

  const [cryptoData, setCryptoData] = useState([
    {
      symbol: 'BTC',
      name: 'Bitcoin',
      price: 43250.00,
      change: 1250.50,
      changePercent: 2.98,
      volume: '$18.5B',
      trend: 'up'
    },
    {
      symbol: 'ETH',
      name: 'Ethereum',
      price: 2650.75,
      change: -45.25,
      changePercent: -1.68,
      volume: '$12.2B',
      trend: 'down'
    },
    {
      symbol: 'ADA',
      name: 'Cardano',
      price: 0.485,
      change: 0.012,
      changePercent: 2.54,
      volume: '$890M',
      trend: 'up'
    }
  ]);

  const [activeTab, setActiveTab] = useState('stocks');
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      // Simulate real-time updates
      setMarketData(prev => prev?.map(stock => ({
        ...stock,
        price: stock?.price + (Math.random() - 0.5) * 2,
        change: stock?.change + (Math.random() - 0.5) * 0.5,
        changePercent: stock?.changePercent + (Math.random() - 0.5) * 0.1,
        trend: Math.random() > 0.5 ? 'up' : 'down'
      })));

      setCryptoData(prev => prev?.map(crypto => ({
        ...crypto,
        price: crypto?.price + (Math.random() - 0.5) * 100,
        change: crypto?.change + (Math.random() - 0.5) * 50,
        changePercent: crypto?.changePercent + (Math.random() - 0.5) * 1,
        trend: Math.random() > 0.5 ? 'up' : 'down'
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  const formatPrice = (price, symbol) => {
    if (symbol === 'BTC' || symbol === 'ETH') {
      return `$${price?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    if (price < 1) {
      return `$${price?.toFixed(3)}`;
    }
    return `$${price?.toFixed(2)}`;
  };

  const formatChange = (change, changePercent, trend) => {
    const sign = trend === 'up' ? '+' : '';
    return {
      change: `${sign}${change?.toFixed(2)}`,
      percent: `${sign}${changePercent?.toFixed(2)}%`
    };
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-success' : 'text-error';
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? 'TrendingUp' : 'TrendingDown';
  };

  const currentData = activeTab === 'stocks' ? marketData : cryptoData;

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Icon name="BarChart3" size={16} color="white" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="font-headline font-bold text-foreground">Market Pulse</h3>
              <p className="text-xs text-muted-foreground">Real-time market data</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className={`flex items-center space-x-1 ${isLive ? 'text-success' : 'text-muted-foreground'}`}>
              <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-success pulse-gentle' : 'bg-muted-foreground'}`}></div>
              <span className="text-xs font-mono font-medium">{isLive ? 'LIVE' : 'PAUSED'}</span>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              iconName={isLive ? "Pause" : "Play"}
              iconSize={14}
              onClick={() => setIsLive(!isLive)}
              className="text-muted-foreground hover:text-foreground"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center bg-muted rounded-lg p-1">
          <button
            onClick={() => setActiveTab('stocks')}
            className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === 'stocks' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name="TrendingUp" size={14} />
            <span>Stocks</span>
          </button>
          <button
            onClick={() => setActiveTab('crypto')}
            className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === 'crypto' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name="Bitcoin" size={14} />
            <span>Crypto</span>
          </button>
        </div>
      </div>
      {/* Market Data */}
      <div className="divide-y divide-border">
        {currentData?.map((item) => {
          const formatted = formatChange(item?.change, item?.changePercent, item?.trend);
          
          return (
            <div
              key={item?.symbol}
              className="p-4 hover:bg-muted/50 transition-colors duration-200 cursor-pointer group"
              onClick={() => onStockClick(item)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-mono font-bold text-foreground">{item?.symbol}</span>
                    <Icon 
                      name={getTrendIcon(item?.trend)} 
                      size={14} 
                      className={getTrendColor(item?.trend)}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">{item?.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">Vol: {item?.volume}</p>
                </div>

                <div className="text-right">
                  <div className="font-mono font-bold text-foreground mb-1">
                    {formatPrice(item?.price, item?.symbol)}
                  </div>
                  <div className={`text-sm font-mono ${getTrendColor(item?.trend)}`}>
                    {formatted?.change}
                  </div>
                  <div className={`text-xs font-mono ${getTrendColor(item?.trend)}`}>
                    {formatted?.percent}
                  </div>
                </div>
              </div>
              {/* Mini Chart Placeholder */}
              <div className="mt-3 h-8 bg-muted/30 rounded flex items-end justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <div className="flex items-end space-x-1 h-full">
                  {Array.from({ length: 12 })?.map((_, i) => (
                    <div
                      key={i}
                      className={`w-1 rounded-t ${getTrendColor(item?.trend)?.replace('text-', 'bg-')} opacity-60`}
                      style={{ height: `${Math.random() * 100}%` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Footer */}
      <div className="p-4 border-t border-border bg-muted/30">
        <Button
          variant="outline"
          size="sm"
          iconName="ExternalLink"
          iconPosition="right"
          iconSize={14}
          className="w-full"
          onClick={() => window.open('/market-dashboard', '_blank')}
        >
          View Full Market Dashboard
        </Button>
      </div>
    </div>
  );
};

export default MarketDataWidget;