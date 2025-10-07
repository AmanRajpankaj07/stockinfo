import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WatchlistWidget = () => {
  const [watchlist, setWatchlist] = useState([
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      price: '175.84',
      change: '+2.15',
      changePercent: '+1.24%',
      trend: 'up',
      marketCap: '2.8T'
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      price: '138.45',
      change: '-1.23',
      changePercent: '-0.88%',
      trend: 'down',
      marketCap: '1.7T'
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corp.',
      price: '378.92',
      change: '+4.56',
      changePercent: '+1.22%',
      trend: 'up',
      marketCap: '2.8T'
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      price: '248.73',
      change: '-8.91',
      changePercent: '-3.46%',
      trend: 'down',
      marketCap: '789B'
    },
    {
      symbol: 'NVDA',
      name: 'NVIDIA Corp.',
      price: '456.78',
      change: '+12.34',
      changePercent: '+2.78%',
      trend: 'up',
      marketCap: '1.1T'
    }
  ]);

  const [sortBy, setSortBy] = useState('symbol');
  const [sortOrder, setSortOrder] = useState('asc');

  useEffect(() => {
    const interval = setInterval(() => {
      setWatchlist(prev => prev?.map(stock => ({
        ...stock,
        price: (parseFloat(stock?.price) + (Math.random() - 0.5) * 5)?.toFixed(2),
        change: ((Math.random() - 0.5) * 10)?.toFixed(2),
        changePercent: ((Math.random() - 0.5) * 4)?.toFixed(2) + '%',
        trend: Math.random() > 0.5 ? 'up' : 'down'
      })));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const sortedWatchlist = [...watchlist]?.sort((a, b) => {
    let aValue = a?.[sortBy];
    let bValue = b?.[sortBy];
    
    if (sortBy === 'price' || sortBy === 'change') {
      aValue = parseFloat(aValue);
      bValue = parseFloat(bValue);
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const removeFromWatchlist = (symbol) => {
    setWatchlist(prev => prev?.filter(stock => stock?.symbol !== symbol));
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/10 border border-accent/20 rounded-lg flex items-center justify-center">
            <Icon name="Star" size={20} className="text-accent" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-xl font-headline font-semibold text-foreground">My Watchlist</h2>
            <p className="text-sm text-muted-foreground">{watchlist?.length} stocks tracked</p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="Plus"
          iconPosition="left"
          iconSize={16}
        >
          Add Stock
        </Button>
      </div>
      <div className="space-y-3">
        <div className="flex items-center space-x-2 pb-2 border-b border-border">
          <button
            onClick={() => handleSort('symbol')}
            className="flex items-center space-x-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>Symbol</span>
            <Icon name="ArrowUpDown" size={14} />
          </button>
          <button
            onClick={() => handleSort('price')}
            className="flex items-center space-x-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors ml-auto"
          >
            <span>Price</span>
            <Icon name="ArrowUpDown" size={14} />
          </button>
        </div>

        {sortedWatchlist?.map((stock) => (
          <div
            key={stock?.symbol}
            className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors duration-200 group"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-xs font-mono font-bold text-primary">
                  {stock?.symbol?.charAt(0)}
                </span>
              </div>
              <div>
                <div className="font-mono font-semibold text-sm text-foreground">{stock?.symbol}</div>
                <div className="text-xs text-muted-foreground truncate max-w-32">{stock?.name}</div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="font-mono font-semibold text-sm text-foreground">${stock?.price}</div>
                <div className={`text-xs font-mono ${stock?.trend === 'up' ? 'text-success' : 'text-error'}`}>
                  {stock?.change > 0 ? '+' : ''}{stock?.change} ({stock?.changePercent})
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Icon
                  name={stock?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'}
                  size={16}
                  className={stock?.trend === 'up' ? 'text-success' : 'text-error'}
                />
                <button
                  onClick={() => removeFromWatchlist(stock?.symbol)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 hover:bg-error/10 rounded"
                >
                  <Icon name="X" size={14} className="text-error" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          iconName="BarChart3"
          iconPosition="left"
          iconSize={16}
          fullWidth
          className="text-muted-foreground hover:text-foreground"
        >
          View Detailed Analysis
        </Button>
      </div>
    </div>
  );
};

export default WatchlistWidget;