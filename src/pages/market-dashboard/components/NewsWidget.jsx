import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const NewsWidget = () => {
  const [news, setNews] = useState([
    {
      id: 1,
      title: "Federal Reserve Signals Potential Rate Cut in Q2 2025",
      summary: "Fed officials hint at monetary policy shift amid cooling inflation data and economic indicators showing signs of stabilization.",
      source: "CNBC Markets",
      timestamp: new Date(Date.now() - 1800000),
      category: "Federal Reserve",
      impact: "high",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=200&fit=crop",
      tickers: ["SPY", "QQQ", "DIA"]
    },
    {
      id: 2,
      title: "Tech Giants Report Strong Q4 Earnings Despite Market Volatility",
      summary: "Apple, Microsoft, and Google exceed analyst expectations with robust revenue growth driven by AI investments and cloud services.",
      source: "CNBC Tech",
      timestamp: new Date(Date.now() - 3600000),
      category: "Earnings",
      impact: "high",
      image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=200&fit=crop",
      tickers: ["AAPL", "MSFT", "GOOGL"]
    },
    {
      id: 3,
      title: "Oil Prices Surge 3% on Middle East Supply Concerns",
      summary: "Crude oil futures jump as geopolitical tensions raise questions about supply chain stability in key producing regions.",
      source: "CNBC Energy",
      timestamp: new Date(Date.now() - 5400000),
      category: "Commodities",
      impact: "medium",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop",
      tickers: ["XOM", "CVX", "COP"]
    },
    {
      id: 4,
      title: "Bitcoin Breaks $45,000 as Institutional Adoption Accelerates",
      summary: "Cryptocurrency markets rally following major pension fund announcements and regulatory clarity from key financial authorities.",
      source: "CNBC Crypto",
      timestamp: new Date(Date.now() - 7200000),
      category: "Cryptocurrency",
      impact: "medium",
      image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=400&h=200&fit=crop",
      tickers: ["BTC", "ETH"]
    },
    {
      id: 5,
      title: "Manufacturing PMI Shows Unexpected Growth in January",
      summary: "US manufacturing activity expands for third consecutive month, signaling economic resilience despite global headwinds.",
      source: "CNBC Economics",
      timestamp: new Date(Date.now() - 9000000),
      category: "Economic Data",
      impact: "medium",
      image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=400&h=200&fit=crop",
      tickers: ["XLI", "CAT", "GE"]
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [refreshing, setRefreshing] = useState(false);

  const categories = ['All', 'Federal Reserve', 'Earnings', 'Commodities', 'Cryptocurrency', 'Economic Data'];

  useEffect(() => {
    // Simulate real-time news updates
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newArticle = {
          id: Date.now(),
          title: "Breaking: Market Update - " + new Date()?.toLocaleTimeString(),
          summary: "Latest market developments continue to shape investor sentiment as trading volumes remain elevated across major indices.",
          source: "CNBC Breaking",
          timestamp: new Date(),
          category: "Breaking News",
          impact: "high",
          image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=400&h=200&fit=crop",
          tickers: ["SPY", "QQQ"]
        };
        setNews(prev => [newArticle, ...prev?.slice(0, 9)]);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const filteredNews = selectedCategory === 'All' 
    ? news 
    : news?.filter(article => article?.category === selectedCategory);

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 60) {
      return `${minutes}m ago`;
    } else {
      return `${hours}h ago`;
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-error/10 border border-error/20 rounded-lg flex items-center justify-center">
            <Icon name="Newspaper" size={20} className="text-error" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-xl font-headline font-semibold text-foreground">Market News</h2>
            <p className="text-sm text-muted-foreground">Latest financial updates</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="RefreshCw"
            iconSize={16}
            onClick={handleRefresh}
            loading={refreshing}
            className="text-muted-foreground hover:text-foreground"
          />
          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
            <div className="w-2 h-2 bg-success rounded-full pulse-gentle"></div>
            <span className="font-mono">LIVE</span>
          </div>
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
      {/* News List */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredNews?.map((article) => (
          <div
            key={article?.id}
            className="flex items-start space-x-4 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors duration-200 cursor-pointer group"
          >
            <div className="w-16 h-16 flex-shrink-0 overflow-hidden rounded-lg">
              <Image
                src={article?.image}
                alt={article?.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-foreground text-sm line-clamp-2 group-hover:text-primary transition-colors duration-200">
                  {article?.title}
                </h3>
                <div className="flex items-center space-x-1 ml-2">
                  <Icon 
                    name="TrendingUp" 
                    size={12} 
                    className={getImpactColor(article?.impact)} 
                  />
                </div>
              </div>
              
              <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                {article?.summary}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-medium text-primary">{article?.source}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground font-mono">
                    {getTimeAgo(article?.timestamp)}
                  </span>
                </div>
                
                {article?.tickers && (
                  <div className="flex items-center space-x-1">
                    {article?.tickers?.slice(0, 3)?.map((ticker) => (
                      <span
                        key={ticker}
                        className="px-1.5 py-0.5 bg-primary/10 text-primary text-xs font-mono rounded"
                      >
                        {ticker}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {filteredNews?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Newspaper" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No news available for this category</p>
        </div>
      )}
      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          {filteredNews?.length} articles
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="ExternalLink"
          iconPosition="right"
          iconSize={16}
          className="text-muted-foreground hover:text-foreground"
        >
          View All News
        </Button>
      </div>
    </div>
  );
};

export default NewsWidget;