import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PortfolioTab = ({ portfolio, watchlist, onAddStock, onRemoveStock }) => {
  const [newStock, setNewStock] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleAddStock = () => {
    if (newStock?.trim()) {
      onAddStock(newStock?.trim()?.toUpperCase());
      setNewStock('');
      setIsAdding(false);
    }
  };

  const totalValue = portfolio?.holdings?.reduce((sum, holding) => sum + holding?.value, 0);
  const totalGainLoss = portfolio?.holdings?.reduce((sum, holding) => sum + holding?.gainLoss, 0);
  const totalGainLossPercent = ((totalGainLoss / (totalValue - totalGainLoss)) * 100)?.toFixed(2);

  return (
    <div className="space-y-6">
      {/* Portfolio Overview */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Portfolio Overview</h2>
            <p className="text-sm text-muted-foreground">Track your investments and performance</p>
          </div>
          <div className="flex items-center gap-2 mt-4 sm:mt-0">
            <Button variant="outline" iconName="Download" iconPosition="left">
              Export
            </Button>
            <Button variant="default" iconName="Plus" iconPosition="left">
              Add Holding
            </Button>
          </div>
        </div>

        {/* Portfolio Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Total Value</p>
            <p className="text-3xl font-bold text-foreground">${totalValue?.toLocaleString()}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Total Gain/Loss</p>
            <p className={`text-3xl font-bold ${totalGainLoss >= 0 ? 'text-success' : 'text-error'}`}>
              {totalGainLoss >= 0 ? '+' : ''}${totalGainLoss?.toLocaleString()}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Percentage</p>
            <p className={`text-3xl font-bold ${totalGainLoss >= 0 ? 'text-success' : 'text-error'}`}>
              {totalGainLoss >= 0 ? '+' : ''}{totalGainLossPercent}%
            </p>
          </div>
        </div>

        {/* Holdings Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 text-sm font-semibold text-muted-foreground">Symbol</th>
                <th className="text-left py-3 px-2 text-sm font-semibold text-muted-foreground">Shares</th>
                <th className="text-left py-3 px-2 text-sm font-semibold text-muted-foreground">Price</th>
                <th className="text-left py-3 px-2 text-sm font-semibold text-muted-foreground">Value</th>
                <th className="text-left py-3 px-2 text-sm font-semibold text-muted-foreground">Gain/Loss</th>
                <th className="text-left py-3 px-2 text-sm font-semibold text-muted-foreground">%</th>
                <th className="text-left py-3 px-2 text-sm font-semibold text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {portfolio?.holdings?.map((holding) => (
                <tr key={holding?.symbol} className="border-b border-border/50 hover:bg-muted/30">
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold">{holding?.symbol}</span>
                      <span className="text-xs text-muted-foreground">{holding?.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2 font-mono">{holding?.shares}</td>
                  <td className="py-3 px-2 font-mono">${holding?.currentPrice}</td>
                  <td className="py-3 px-2 font-mono font-semibold">${holding?.value?.toLocaleString()}</td>
                  <td className={`py-3 px-2 font-mono font-semibold ${
                    holding?.gainLoss >= 0 ? 'text-success' : 'text-error'
                  }`}>
                    {holding?.gainLoss >= 0 ? '+' : ''}${holding?.gainLoss?.toLocaleString()}
                  </td>
                  <td className={`py-3 px-2 font-mono font-semibold ${
                    holding?.gainLossPercent >= 0 ? 'text-success' : 'text-error'
                  }`}>
                    {holding?.gainLossPercent >= 0 ? '+' : ''}{holding?.gainLossPercent}%
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" iconName="TrendingUp" />
                      <Button variant="ghost" size="sm" iconName="Trash2" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Watchlist */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Watchlist</h3>
            <p className="text-sm text-muted-foreground">Stocks you're monitoring</p>
          </div>
          <Button 
            variant="outline" 
            iconName="Plus" 
            iconPosition="left"
            onClick={() => setIsAdding(true)}
          >
            Add Stock
          </Button>
        </div>

        {/* Add Stock Form */}
        {isAdding && (
          <div className="mb-4 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={newStock}
                onChange={(e) => setNewStock(e?.target?.value)}
                placeholder="Enter stock symbol (e.g., AAPL)"
                className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                autoFocus
              />
              <Button variant="default" onClick={handleAddStock}>
                Add
              </Button>
              <Button variant="ghost" onClick={() => setIsAdding(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Watchlist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {watchlist?.map((stock) => (
            <div key={stock?.symbol} className="bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-colors duration-200">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h4 className="font-mono font-semibold text-foreground">{stock?.symbol}</h4>
                  <p className="text-xs text-muted-foreground truncate">{stock?.name}</p>
                </div>
                <button
                  onClick={() => onRemoveStock(stock?.symbol)}
                  className="text-muted-foreground hover:text-error transition-colors duration-200"
                >
                  <Icon name="X" size={16} />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono font-semibold text-lg">${stock?.price}</p>
                  <div className="flex items-center gap-1">
                    <Icon 
                      name={stock?.change >= 0 ? 'TrendingUp' : 'TrendingDown'} 
                      size={14} 
                      className={stock?.change >= 0 ? 'text-success' : 'text-error'}
                    />
                    <span className={`text-sm font-mono ${
                      stock?.change >= 0 ? 'text-success' : 'text-error'
                    }`}>
                      {stock?.change >= 0 ? '+' : ''}{stock?.changePercent}%
                    </span>
                  </div>
                </div>
                <Button variant="ghost" size="sm" iconName="Plus">
                  Add to Portfolio
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty Watchlist */}
        {watchlist?.length === 0 && (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="Eye" size={24} className="text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No stocks in your watchlist yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PortfolioTab;