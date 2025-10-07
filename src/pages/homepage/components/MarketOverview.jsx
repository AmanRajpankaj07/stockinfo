import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MarketOverview = () => {
  const [marketData, setMarketData] = useState({
    indices: [
      { name: 'S&P 500', symbol: 'SPX', value: 4285.50, change: 12.45, changePercent: 0.29, trend: 'up' },
      { name: 'Dow Jones', symbol: 'DJI', value: 33847.23, change: -45.67, changePercent: -0.13, trend: 'down' },
      { name: 'NASDAQ', symbol: 'IXIC', value: 13245.87, change: 89.34, changePercent: 0.68, trend: 'up' },
      { name: 'Russell 2000', symbol: 'RUT', value: 1987.45, change: 23.12, changePercent: 1.18, trend: 'up' }
    ],
    sectors: [
      { name: 'Technology', change: 1.45, trend: 'up', volume: '2.3B' },
      { name: 'Healthcare', change: 0.78, trend: 'up', volume: '1.8B' },
      { name: 'Financial', change: -0.34, trend: 'down', volume: '2.1B' },
      { name: 'Energy', change: 2.12, trend: 'up', volume: '1.5B' },
      { name: 'Consumer', change: -0.89, trend: 'down', volume: '1.9B' },
      { name: 'Industrial', change: 0.45, trend: 'up', volume: '1.2B' }
    ],
    commodities: [
      { name: 'Gold', symbol: 'XAUUSD', price: 1987.45, change: 12.34, changePercent: 0.63, trend: 'up' },
      { name: 'Silver', symbol: 'XAGUSD', price: 24.78, change: -0.23, changePercent: -0.92, trend: 'down' },
      { name: 'Oil (WTI)', symbol: 'WTIUSD', price: 78.92, change: 2.45, changePercent: 3.20, trend: 'up' },
      { name: 'Natural Gas', symbol: 'NGAS', price: 3.45, change: -0.12, changePercent: -3.36, trend: 'down' }
    ]
  });

  const [activeTab, setActiveTab] = useState('indices');
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setMarketData(prevData => ({
        ...prevData,
        indices: prevData?.indices?.map(index => ({
          ...index,
          value: parseFloat((index?.value + (Math.random() - 0.5) * 10)?.toFixed(2)),
          change: parseFloat(((Math.random() - 0.5) * 20)?.toFixed(2)),
          changePercent: parseFloat(((Math.random() - 0.5) * 2)?.toFixed(2)),
          trend: Math.random() > 0.5 ? 'up' : 'down'
        })),
        sectors: prevData?.sectors?.map(sector => ({
          ...sector,
          change: parseFloat(((Math.random() - 0.5) * 4)?.toFixed(2)),
          trend: Math.random() > 0.5 ? 'up' : 'down'
        })),
        commodities: prevData?.commodities?.map(commodity => ({
          ...commodity,
          price: parseFloat((commodity?.price + (Math.random() - 0.5) * 5)?.toFixed(2)),
          change: parseFloat(((Math.random() - 0.5) * 3)?.toFixed(2)),
          changePercent: parseFloat(((Math.random() - 0.5) * 2)?.toFixed(2)),
          trend: Math.random() > 0.5 ? 'up' : 'down'
        }))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const tabs = [
    { id: 'indices', name: 'Indices', icon: 'TrendingUp' },
    { id: 'sectors', name: 'Sectors', icon: 'PieChart' },
    { id: 'commodities', name: 'Commodities', icon: 'Coins' }
  ];

  const getChangeColor = (change) => {
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  const getChangeIcon = (trend) => {
    return trend === 'up' ? 'TrendingUp' : 'TrendingDown';
  };

  const getChangeBgColor = (change) => {
    if (change > 0) return 'bg-success/10 border-success/20';
    if (change < 0) return 'bg-error/10 border-error/20';
    return 'bg-muted border-border';
  };

  const handleViewDetails = () => {
    navigate('/market-dashboard');
  };

  const renderIndices = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {marketData?.indices?.map((index) => (
        <div
          key={index?.symbol}
          className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-md cursor-pointer ${getChangeBgColor(index?.change)}`}
          onClick={handleViewDetails}
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-foreground">{index?.name}</h4>
            <Icon 
              name={getChangeIcon(index?.trend)} 
              size={16} 
              className={getChangeColor(index?.change)}
            />
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-mono font-bold text-foreground">
              {index?.value?.toLocaleString()}
            </div>
            <div className={`flex items-center space-x-2 text-sm ${getChangeColor(index?.change)}`}>
              <span className="font-mono">
                {index?.change > 0 ? '+' : ''}{index?.change?.toFixed(2)}
              </span>
              <span className="font-mono">
                ({index?.changePercent > 0 ? '+' : ''}{index?.changePercent?.toFixed(2)}%)
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderSectors = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {marketData?.sectors?.map((sector) => (
        <div
          key={sector?.name}
          className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-md cursor-pointer ${getChangeBgColor(sector?.change)}`}
          onClick={handleViewDetails}
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-foreground">{sector?.name}</h4>
            <Icon 
              name={getChangeIcon(sector?.trend)} 
              size={16} 
              className={getChangeColor(sector?.change)}
            />
          </div>
          <div className="space-y-2">
            <div className={`text-lg font-mono font-bold ${getChangeColor(sector?.change)}`}>
              {sector?.change > 0 ? '+' : ''}{sector?.change?.toFixed(2)}%
            </div>
            <div className="text-sm text-muted-foreground">
              Volume: {sector?.volume}
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderCommodities = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {marketData?.commodities?.map((commodity) => (
        <div
          key={commodity?.symbol}
          className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-md cursor-pointer ${getChangeBgColor(commodity?.change)}`}
          onClick={handleViewDetails}
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-foreground">{commodity?.name}</h4>
            <Icon 
              name={getChangeIcon(commodity?.trend)} 
              size={16} 
              className={getChangeColor(commodity?.change)}
            />
          </div>
          <div className="space-y-1">
            <div className="text-xl font-mono font-bold text-foreground">
              ${commodity?.price?.toFixed(2)}
            </div>
            <div className={`flex items-center space-x-2 text-sm ${getChangeColor(commodity?.change)}`}>
              <span className="font-mono">
                {commodity?.change > 0 ? '+' : ''}{commodity?.change?.toFixed(2)}
              </span>
              <span className="font-mono">
                ({commodity?.changePercent > 0 ? '+' : ''}{commodity?.changePercent?.toFixed(2)}%)
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'indices':
        return renderIndices();
      case 'sectors':
        return renderSectors();
      case 'commodities':
        return renderCommodities();
      default:
        return renderIndices();
    }
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="container-fluid">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h2 className="text-3xl lg:text-4xl font-headline font-bold text-foreground mb-4">
              Market Overview
            </h2>
            <p className="text-lg text-muted-foreground">
              Real-time market data and performance across major indices, sectors, and commodities.
            </p>
          </div>
          
          <div className="mt-6 lg:mt-0 flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-success rounded-full pulse-gentle"></div>
              <span>Live Data</span>
            </div>
            <Button
              variant="outline"
              iconName="ExternalLink"
              iconPosition="right"
              onClick={handleViewDetails}
            >
              Full Dashboard
            </Button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-card text-muted-foreground hover:bg-muted hover:text-foreground border border-border'
              }`}
            >
              <Icon name={tab?.icon} size={16} strokeWidth={2} />
              <span>{tab?.name}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="space-y-6">
          {renderContent()}
        </div>

        {/* Market Status Footer */}
        <div className="mt-8 p-4 bg-card border border-border rounded-lg">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-success rounded-full pulse-gentle"></div>
                <span className="text-sm font-medium text-success">Markets Open</span>
              </div>
              <div className="text-sm text-muted-foreground">
                Next Close: 4:00 PM EST
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>Last Updated: {new Date()?.toLocaleTimeString()}</span>
              <Button
                variant="ghost"
                size="sm"
                iconName="RefreshCw"
                iconSize={14}
                onClick={() => window.location?.reload()}
              >
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketOverview;