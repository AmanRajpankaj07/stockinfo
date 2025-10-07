import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PortfolioTracker = () => {
  const [portfolioData, setPortfolioData] = useState({
    totalValue: 125847.50,
    dayChange: 2456.78,
    dayChangePercent: 1.99,
    totalGainLoss: 18934.25,
    totalGainLossPercent: 17.72
  });

  const [holdings, setHoldings] = useState([
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      shares: 150,
      avgCost: 145.50,
      currentPrice: 175.84,
      value: 26376.00,
      gainLoss: 4551.00,
      gainLossPercent: 20.86,
      allocation: 21.0
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corp.',
      shares: 75,
      avgCost: 320.00,
      currentPrice: 378.92,
      value: 28419.00,
      gainLoss: 4419.00,
      gainLossPercent: 18.41,
      allocation: 22.6
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      shares: 100,
      avgCost: 125.00,
      currentPrice: 138.45,
      value: 13845.00,
      gainLoss: 1345.00,
      gainLossPercent: 10.76,
      allocation: 11.0
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      shares: 50,
      avgCost: 280.00,
      currentPrice: 248.73,
      value: 12436.50,
      gainLoss: -1563.50,
      gainLossPercent: -11.17,
      allocation: 9.9
    }
  ]);

  const [timeframe, setTimeframe] = useState('1D');

  useEffect(() => {
    const interval = setInterval(() => {
      setHoldings(prev => prev?.map(holding => {
        const newPrice = parseFloat(holding?.currentPrice) + (Math.random() - 0.5) * 5;
        const newValue = holding?.shares * newPrice;
        const newGainLoss = newValue - (holding?.shares * holding?.avgCost);
        const newGainLossPercent = (newGainLoss / (holding?.shares * holding?.avgCost)) * 100;
        
        return {
          ...holding,
          currentPrice: newPrice?.toFixed(2),
          value: newValue,
          gainLoss: newGainLoss,
          gainLossPercent: newGainLossPercent
        };
      }));

      // Update portfolio totals
      setPortfolioData(prev => ({
        ...prev,
        totalValue: prev?.totalValue + (Math.random() - 0.5) * 1000,
        dayChange: (Math.random() - 0.5) * 3000,
        dayChangePercent: (Math.random() - 0.5) * 3
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const timeframes = ['1D', '1W', '1M', '3M', '1Y', 'ALL'];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-success/10 border border-success/20 rounded-lg flex items-center justify-center">
            <Icon name="PieChart" size={20} className="text-success" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-xl font-headline font-semibold text-foreground">Portfolio Tracker</h2>
            <p className="text-sm text-muted-foreground">Your investment performance</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {timeframes?.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors duration-200 ${
                timeframe === tf
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>
      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Total Value</div>
          <div className="text-2xl font-mono font-bold text-foreground">
            ${portfolioData?.totalValue?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Day Change</div>
          <div className={`text-xl font-mono font-bold ${portfolioData?.dayChange >= 0 ? 'text-success' : 'text-error'}`}>
            {portfolioData?.dayChange >= 0 ? '+' : ''}${Math.abs(portfolioData?.dayChange)?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className={`text-sm font-mono ${portfolioData?.dayChange >= 0 ? 'text-success' : 'text-error'}`}>
            {portfolioData?.dayChangePercent >= 0 ? '+' : ''}{portfolioData?.dayChangePercent?.toFixed(2)}%
          </div>
        </div>
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Total Gain/Loss</div>
          <div className={`text-xl font-mono font-bold ${portfolioData?.totalGainLoss >= 0 ? 'text-success' : 'text-error'}`}>
            {portfolioData?.totalGainLoss >= 0 ? '+' : ''}${Math.abs(portfolioData?.totalGainLoss)?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className={`text-sm font-mono ${portfolioData?.totalGainLoss >= 0 ? 'text-success' : 'text-error'}`}>
            {portfolioData?.totalGainLossPercent >= 0 ? '+' : ''}{portfolioData?.totalGainLossPercent?.toFixed(2)}%
          </div>
        </div>
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Holdings</div>
          <div className="text-2xl font-mono font-bold text-foreground">{holdings?.length}</div>
          <div className="text-sm text-muted-foreground">Active positions</div>
        </div>
      </div>
      {/* Holdings List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-border">
          <span className="text-sm font-medium text-muted-foreground">Holdings</span>
          <div className="flex items-center space-x-8 text-sm font-medium text-muted-foreground">
            <span>Shares</span>
            <span>Value</span>
            <span>Gain/Loss</span>
          </div>
        </div>

        {holdings?.map((holding) => (
          <div
            key={holding?.symbol}
            className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors duration-200"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-xs font-mono font-bold text-primary">
                  {holding?.symbol?.charAt(0)}
                </span>
              </div>
              <div>
                <div className="font-mono font-semibold text-sm text-foreground">{holding?.symbol}</div>
                <div className="text-xs text-muted-foreground truncate max-w-32">{holding?.name}</div>
              </div>
            </div>

            <div className="flex items-center space-x-8">
              <div className="text-right min-w-16">
                <div className="font-mono text-sm text-foreground">{holding?.shares}</div>
                <div className="text-xs text-muted-foreground">${holding?.avgCost}</div>
              </div>
              <div className="text-right min-w-20">
                <div className="font-mono font-semibold text-sm text-foreground">
                  ${holding?.value?.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                </div>
                <div className="text-xs text-muted-foreground">${holding?.currentPrice}</div>
              </div>
              <div className="text-right min-w-20">
                <div className={`font-mono font-semibold text-sm ${holding?.gainLoss >= 0 ? 'text-success' : 'text-error'}`}>
                  {holding?.gainLoss >= 0 ? '+' : ''}${Math.abs(holding?.gainLoss)?.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                </div>
                <div className={`text-xs font-mono ${holding?.gainLoss >= 0 ? 'text-success' : 'text-error'}`}>
                  {holding?.gainLossPercent >= 0 ? '+' : ''}{holding?.gainLossPercent?.toFixed(2)}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          iconName="Plus"
          iconPosition="left"
          iconSize={16}
        >
          Add Position
        </Button>
        <Button
          variant="ghost"
          size="sm"
          iconName="Download"
          iconPosition="left"
          iconSize={16}
          className="text-muted-foreground hover:text-foreground"
        >
          Export Report
        </Button>
      </div>
    </div>
  );
};

export default PortfolioTracker;