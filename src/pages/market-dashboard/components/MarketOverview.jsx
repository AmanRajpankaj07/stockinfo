import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const MarketOverview = () => {
  const [marketData, setMarketData] = useState([
    {
      symbol: 'S&P 500',
      value: '4,285.50',
      change: '+12.45',
      changePercent: '+0.29%',
      trend: 'up',
      volume: '3.2B'
    },
    {
      symbol: 'NASDAQ',
      value: '13,240.77',
      change: '-45.23',
      changePercent: '-0.34%',
      trend: 'down',
      volume: '4.1B'
    },
    {
      symbol: 'DOW JONES',
      value: '34,567.89',
      change: '+89.12',
      changePercent: '+0.26%',
      trend: 'up',
      volume: '2.8B'
    },
    {
      symbol: 'RUSSELL 2000',
      value: '1,987.45',
      change: '-8.76',
      changePercent: '-0.44%',
      trend: 'down',
      volume: '1.5B'
    }
  ]);

  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setMarketData(prev => prev?.map(item => ({
        ...item,
        value: (parseFloat(item?.value?.replace(',', '')) + (Math.random() - 0.5) * 10)?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        change: ((Math.random() - 0.5) * 20)?.toFixed(2),
        changePercent: ((Math.random() - 0.5) * 2)?.toFixed(2) + '%',
        trend: Math.random() > 0.5 ? 'up' : 'down'
      })));
      setLastUpdate(new Date());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
            <Icon name="TrendingUp" size={20} color="white" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-xl font-headline font-semibold text-foreground">Market Overview</h2>
            <p className="text-sm text-muted-foreground">Major indices performance</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="w-2 h-2 bg-success rounded-full pulse-gentle"></div>
          <span className="font-mono">Last updated: {lastUpdate?.toLocaleTimeString()}</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {marketData?.map((market, index) => (
          <div
            key={market?.symbol}
            className="bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-colors duration-200"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-mono font-semibold text-sm text-foreground">{market?.symbol}</h3>
              <Icon
                name={market?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'}
                size={16}
                className={market?.trend === 'up' ? 'text-success' : 'text-error'}
              />
            </div>
            <div className="space-y-1">
              <div className="text-lg font-mono font-bold text-foreground">{market?.value}</div>
              <div className="flex items-center justify-between">
                <span className={`text-sm font-mono ${market?.trend === 'up' ? 'text-success' : 'text-error'}`}>
                  {market?.change > 0 ? '+' : ''}{market?.change}
                </span>
                <span className={`text-sm font-mono ${market?.trend === 'up' ? 'text-success' : 'text-error'}`}>
                  {market?.changePercent}
                </span>
              </div>
              <div className="text-xs text-muted-foreground font-mono">Vol: {market?.volume}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketOverview;