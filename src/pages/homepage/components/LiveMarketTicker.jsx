import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const LiveMarketTicker = () => {
  const [marketData, setMarketData] = useState([
    { symbol: 'SPY', name: 'SPDR S&P 500', price: 428.50, change: 2.15, changePercent: 0.50, volume: '45.2M' },
    { symbol: 'QQQ', name: 'Invesco QQQ Trust', price: 365.20, change: -1.80, changePercent: -0.49, volume: '32.1M' },
    { symbol: 'DIA', name: 'SPDR Dow Jones', price: 342.75, change: 0.95, changePercent: 0.28, volume: '18.7M' },
    { symbol: 'AAPL', name: 'Apple Inc.', price: 175.84, change: 3.21, changePercent: 1.86, volume: '67.3M' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 338.11, change: -2.45, changePercent: -0.72, volume: '28.9M' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 134.56, change: 1.78, changePercent: 1.34, volume: '41.2M' },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.73, change: 12.45, changePercent: 5.27, volume: '89.1M' },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 456.78, change: -8.23, changePercent: -1.77, volume: '52.4M' },
    { symbol: 'META', name: 'Meta Platforms', price: 298.45, change: 4.67, changePercent: 1.59, volume: '35.6M' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 127.89, change: -0.98, changePercent: -0.76, volume: '44.8M' }
  ]);

  const [isPlaying, setIsPlaying] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setMarketData(prevData => 
        prevData?.map(stock => ({
          ...stock,
          price: parseFloat((stock?.price + (Math.random() - 0.5) * 2)?.toFixed(2)),
          change: parseFloat(((Math.random() - 0.5) * 4)?.toFixed(2)),
          changePercent: parseFloat(((Math.random() - 0.5) * 2)?.toFixed(2)),
          volume: `${(Math.random() * 100 + 10)?.toFixed(1)}M`
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleStockClick = (symbol) => {
    navigate('/market-dashboard', { state: { selectedStock: symbol } });
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const getChangeColor = (change) => {
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  const getChangeIcon = (change) => {
    if (change > 0) return 'TrendingUp';
    if (change < 0) return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div className="bg-card border-y border-border shadow-sm">
      <div className="container-fluid">
        <div className="flex items-center py-3">
          {/* Controls */}
          <div className="flex items-center space-x-4 mr-6">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-success pulse-gentle' : 'bg-muted-foreground'}`}></div>
              <span className="text-sm font-medium text-foreground">
                {isPlaying ? 'LIVE' : 'PAUSED'}
              </span>
            </div>
            
            <button
              onClick={togglePlayPause}
              className="flex items-center justify-center w-8 h-8 rounded-full bg-muted hover:bg-muted/80 transition-colors duration-200"
            >
              <Icon 
                name={isPlaying ? 'Pause' : 'Play'} 
                size={14} 
                className="text-muted-foreground"
              />
            </button>

            <button
              onClick={() => navigate('/market-dashboard')}
              className="text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-200"
            >
              View All Markets →
            </button>
          </div>

          {/* Scrolling Ticker */}
          <div className="flex-1 overflow-hidden">
            <div className={`flex space-x-8 ${isPlaying ? 'ticker-scroll' : ''}`}>
              {marketData?.concat(marketData)?.map((stock, index) => (
                <div
                  key={`${stock?.symbol}-${index}`}
                  onClick={() => handleStockClick(stock?.symbol)}
                  className="flex items-center space-x-3 cursor-pointer hover:bg-muted/50 px-3 py-2 rounded-lg transition-colors duration-200 whitespace-nowrap"
                >
                  {/* Symbol */}
                  <div className="font-mono font-bold text-foreground">
                    {stock?.symbol}
                  </div>

                  {/* Price */}
                  <div className="font-mono text-foreground">
                    ${stock?.price?.toFixed(2)}
                  </div>

                  {/* Change */}
                  <div className={`flex items-center space-x-1 ${getChangeColor(stock?.change)}`}>
                    <Icon 
                      name={getChangeIcon(stock?.change)} 
                      size={12} 
                      strokeWidth={2}
                    />
                    <span className="font-mono text-sm">
                      {stock?.change > 0 ? '+' : ''}{stock?.change?.toFixed(2)}
                    </span>
                    <span className="font-mono text-sm">
                      ({stock?.changePercent > 0 ? '+' : ''}{stock?.changePercent?.toFixed(2)}%)
                    </span>
                  </div>

                  {/* Volume */}
                  <div className="text-xs text-muted-foreground font-mono">
                    Vol: {stock?.volume}
                  </div>

                  {/* Separator */}
                  <div className="w-px h-4 bg-border"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Market Status */}
          <div className="flex items-center space-x-4 ml-6">
            <div className="text-right">
              <div className="text-xs text-muted-foreground">Market Status</div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span className="text-sm font-medium text-success">Open</span>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-xs text-muted-foreground">Last Update</div>
              <div className="text-sm font-mono text-foreground">
                {new Date()?.toLocaleTimeString('en-US', { 
                  hour12: false, 
                  hour: '2-digit', 
                  minute: '2-digit', 
                  second: '2-digit' 
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMarketTicker;