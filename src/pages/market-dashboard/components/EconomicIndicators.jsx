import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EconomicIndicators = () => {
  const [indicators, setIndicators] = useState([
    {
      id: 1,
      name: 'GDP Growth Rate',
      value: '2.4%',
      change: '+0.2%',
      trend: 'up',
      period: 'Q4 2024',
      description: 'Quarterly annualized growth rate',
      category: 'Growth',
      importance: 'high'
    },
    {
      id: 2,
      name: 'Unemployment Rate',
      value: '3.7%',
      change: '-0.1%',
      trend: 'down',
      period: 'Jan 2025',
      description: 'Seasonally adjusted unemployment',
      category: 'Employment',
      importance: 'high'
    },
    {
      id: 3,
      name: 'Core CPI',
      value: '3.2%',
      change: '-0.3%',
      trend: 'down',
      period: 'Jan 2025',
      description: 'Year-over-year core inflation',
      category: 'Inflation',
      importance: 'high'
    },
    {
      id: 4,
      name: 'Federal Funds Rate',
      value: '5.25%',
      change: '0.0%',
      trend: 'neutral',
      period: 'Current',
      description: 'Target federal funds rate',
      category: 'Monetary Policy',
      importance: 'high'
    },
    {
      id: 5,
      name: 'Consumer Confidence',
      value: '107.2',
      change: '+2.8',
      trend: 'up',
      period: 'Jan 2025',
      description: 'Consumer confidence index',
      category: 'Sentiment',
      importance: 'medium'
    },
    {
      id: 6,
      name: 'Manufacturing PMI',
      value: '52.4',
      change: '+1.2',
      trend: 'up',
      period: 'Jan 2025',
      description: 'Purchasing managers index',
      category: 'Manufacturing',
      importance: 'medium'
    },
    {
      id: 7,
      name: 'Housing Starts',
      value: '1.34M',
      change: '+5.2%',
      trend: 'up',
      period: 'Dec 2024',
      description: 'Annualized housing starts',
      category: 'Housing',
      importance: 'medium'
    },
    {
      id: 8,
      name: 'Trade Balance',
      value: '-$68.9B',
      change: '+$2.1B',
      trend: 'up',
      period: 'Dec 2024',
      description: 'Monthly trade deficit',
      category: 'Trade',
      importance: 'low'
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('importance');

  const categories = ['All', 'Growth', 'Employment', 'Inflation', 'Monetary Policy', 'Sentiment', 'Manufacturing', 'Housing', 'Trade'];

  useEffect(() => {
    // Simulate periodic updates to economic indicators
    const interval = setInterval(() => {
      setIndicators(prev => prev?.map(indicator => {
        if (Math.random() > 0.8) {
          const changeValue = (Math.random() - 0.5) * 0.2;
          return {
            ...indicator,
            change: changeValue >= 0 ? `+${changeValue?.toFixed(1)}%` : `${changeValue?.toFixed(1)}%`,
            trend: changeValue > 0 ? 'up' : changeValue < 0 ? 'down' : 'neutral'
          };
        }
        return indicator;
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const filteredIndicators = selectedCategory === 'All' 
    ? indicators 
    : indicators?.filter(indicator => indicator?.category === selectedCategory);

  const sortedIndicators = [...filteredIndicators]?.sort((a, b) => {
    if (sortBy === 'importance') {
      const importanceOrder = { high: 3, medium: 2, low: 1 };
      return importanceOrder?.[b?.importance] - importanceOrder?.[a?.importance];
    }
    return a?.name?.localeCompare(b?.name);
  });

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      case 'neutral': return 'Minus';
      default: return 'Minus';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'text-success';
      case 'down': return 'text-error';
      case 'neutral': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getImportanceColor = (importance) => {
    switch (importance) {
      case 'high': return 'border-error/20 bg-error/5';
      case 'medium': return 'border-warning/20 bg-warning/5';
      case 'low': return 'border-success/20 bg-success/5';
      default: return 'border-border bg-muted/30';
    }
  };

  const getImportanceBadge = (importance) => {
    switch (importance) {
      case 'high': return 'bg-error/10 text-error';
      case 'medium': return 'bg-warning/10 text-warning';
      case 'low': return 'bg-success/10 text-success';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-secondary/10 border border-secondary/20 rounded-lg flex items-center justify-center">
            <Icon name="Activity" size={20} className="text-secondary" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-xl font-headline font-semibold text-foreground">Economic Indicators</h2>
            <p className="text-sm text-muted-foreground">Key economic metrics and trends</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e?.target?.value)}
            className="px-3 py-1.5 text-xs bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="importance">By Importance</option>
            <option value="name">By Name</option>
          </select>
        </div>
      </div>
      {/* Category Filter */}
      <div className="flex items-center space-x-2 mb-6 overflow-x-auto">
        {categories?.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 py-1.5 text-xs font-medium rounded-full whitespace-nowrap transition-colors duration-200 ${
              selectedCategory === category
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      {/* Indicators Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sortedIndicators?.map((indicator) => (
          <div
            key={indicator?.id}
            className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-sm ${getImportanceColor(indicator?.importance)}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-medium text-foreground text-sm">{indicator?.name}</h3>
                  <span className={`px-1.5 py-0.5 text-xs font-medium rounded-full ${getImportanceBadge(indicator?.importance)}`}>
                    {indicator?.importance}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{indicator?.description}</p>
              </div>
              <Icon
                name={getTrendIcon(indicator?.trend)}
                size={16}
                className={getTrendColor(indicator?.trend)}
              />
            </div>

            <div className="flex items-end justify-between">
              <div>
                <div className="text-2xl font-mono font-bold text-foreground mb-1">
                  {indicator?.value}
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm font-mono ${getTrendColor(indicator?.trend)}`}>
                    {indicator?.change}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {indicator?.period}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-muted-foreground uppercase tracking-wide">
                  {indicator?.category}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {sortedIndicators?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Activity" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No indicators available for this category</p>
        </div>
      )}
      <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          {sortedIndicators?.length} indicators • Last updated: {new Date()?.toLocaleTimeString()}
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="ExternalLink"
          iconPosition="right"
          iconSize={16}
          className="text-muted-foreground hover:text-foreground"
        >
          View Full Report
        </Button>
      </div>
    </div>
  );
};

export default EconomicIndicators;