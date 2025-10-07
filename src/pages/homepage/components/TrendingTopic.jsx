import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrendingTopics = () => {
  const [trendingData, setTrendingData] = useState([
    { 
      id: 1, 
      topic: 'Federal Reserve Rate Decision', 
      mentions: 2847, 
      change: 23, 
      sentiment: 'neutral',
      category: 'Economy',
      articles: 156,
      timeframe: '24h'
    },
    { 
      id: 2, 
      topic: 'AI Stock Rally', 
      mentions: 1923, 
      change: 45, 
      sentiment: 'positive',
      category: 'Technology',
      articles: 89,
      timeframe: '24h'
    },
    { 
      id: 3, 
      topic: 'Oil Price Volatility', 
      mentions: 1654, 
      change: -12, 
      sentiment: 'negative',
      category: 'Energy',
      articles: 134,
      timeframe: '24h'
    },
    { 
      id: 4, 
      topic: 'Cryptocurrency Regulation', 
      mentions: 1432, 
      change: 67, 
      sentiment: 'mixed',
      category: 'Crypto',
      articles: 78,
      timeframe: '24h'
    },
    { 
      id: 5, 
      topic: 'Supply Chain Recovery', 
      mentions: 1287, 
      change: 18, 
      sentiment: 'positive',
      category: 'Business',
      articles: 92,
      timeframe: '24h'
    },
    { 
      id: 6, 
      topic: 'Banking Sector Stress', 
      mentions: 1156, 
      change: -8, 
      sentiment: 'negative',
      category: 'Financial',
      articles: 67,
      timeframe: '24h'
    }
  ]);

  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');
  const navigate = useNavigate();

  const timeframes = [
    { value: '1h', label: '1 Hour' },
    { value: '24h', label: '24 Hours' },
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTrendingData(prevData => 
        prevData?.map(item => ({
          ...item,
          mentions: Math.max(100, item?.mentions + Math.floor((Math.random() - 0.5) * 100)),
          change: Math.floor((Math.random() - 0.5) * 100),
          articles: Math.max(10, item?.articles + Math.floor((Math.random() - 0.5) * 20))
        }))
      );
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return 'text-success bg-success/10 border-success/20';
      case 'negative':
        return 'text-error bg-error/10 border-error/20';
      case 'mixed':
        return 'text-warning bg-warning/10 border-warning/20';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return 'TrendingUp';
      case 'negative':
        return 'TrendingDown';
      case 'mixed':
        return 'Activity';
      default:
        return 'Minus';
    }
  };

  const getChangeColor = (change) => {
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  const handleTopicClick = (topic) => {
    navigate('/category-landing-pages', { state: { searchTerm: topic?.topic } });
  };

  const handleViewAll = () => {
    navigate('/category-landing-pages', { state: { section: 'trending' } });
  };

  return (
    <section className="py-16 bg-background">
      <div className="container-fluid">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h2 className="text-3xl lg:text-4xl font-headline font-bold text-foreground mb-4">
              Trending Topics
            </h2>
            <p className="text-lg text-muted-foreground">
              Real-time analysis of the most discussed topics in financial markets and business news.
            </p>
          </div>
          
          <div className="mt-6 lg:mt-0 flex items-center space-x-4">
            {/* Timeframe Selector */}
            <div className="flex items-center space-x-2">
              {timeframes?.map((timeframe) => (
                <button
                  key={timeframe?.value}
                  onClick={() => setSelectedTimeframe(timeframe?.value)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    selectedTimeframe === timeframe?.value
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                  }`}
                >
                  {timeframe?.label}
                </button>
              ))}
            </div>
            
            <Button
              variant="outline"
              iconName="BarChart3"
              iconPosition="left"
              onClick={handleViewAll}
            >
              View Analytics
            </Button>
          </div>
        </div>

        {/* Trending Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingData?.map((item, index) => (
            <div
              key={item?.id}
              onClick={() => handleTopicClick(item)}
              className="group bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer card-hover"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold text-primary">#{index + 1}</span>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getSentimentColor(item?.sentiment)}`}>
                    <div className="flex items-center space-x-1">
                      <Icon name={getSentimentIcon(item?.sentiment)} size={12} />
                      <span className="capitalize">{item?.sentiment}</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className={`text-sm font-mono ${getChangeColor(item?.change)}`}>
                    {item?.change > 0 ? '+' : ''}{item?.change}%
                  </div>
                  <div className="text-xs text-muted-foreground">{item?.timeframe}</div>
                </div>
              </div>

              {/* Topic Title */}
              <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-200">
                {item?.topic}
              </h3>

              {/* Category */}
              <div className="flex items-center space-x-2 mb-4">
                <span className="bg-muted px-2 py-1 rounded-full text-xs font-medium text-muted-foreground">
                  {item?.category}
                </span>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-2xl font-bold text-foreground">
                    {item?.mentions?.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">Mentions</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">
                    {item?.articles}
                  </div>
                  <div className="text-sm text-muted-foreground">Articles</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                  <span>Trending Score</span>
                  <span>{Math.min(100, Math.floor((item?.mentions / 30) + (item?.articles / 2)))}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary rounded-full h-2 transition-all duration-500"
                    style={{ 
                      width: `${Math.min(100, Math.floor((item?.mentions / 30) + (item?.articles / 2)))}%` 
                    }}
                  ></div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="ArrowRight"
                  iconPosition="right"
                  fullWidth
                  className="text-primary hover:bg-primary/10"
                >
                  Explore Topic
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Trending Insights */}
        <div className="mt-12 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 rounded-2xl p-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Market Sentiment */}
            <div className="text-center">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="TrendingUp" size={32} className="text-success" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Market Sentiment</h3>
              <p className="text-muted-foreground">
                Overall market sentiment is cautiously optimistic with 67% positive mentions across trending topics.
              </p>
            </div>

            {/* Hot Sectors */}
            <div className="text-center">
              <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Flame" size={32} className="text-warning" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Hot Sectors</h3>
              <p className="text-muted-foreground">
                Technology and Energy sectors dominate discussions with AI and renewable energy leading conversations.
              </p>
            </div>

            {/* Breaking Alerts */}
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Bell" size={32} className="text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Breaking Alerts</h3>
              <p className="text-muted-foreground">
                Set up personalized alerts for trending topics that matter to your portfolio and interests.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-8">
            <Button
              variant="default"
              size="lg"
              iconName="Zap"
              iconPosition="left"
              onClick={() => navigate('/user-profile-center')}
              className="bg-gradient-primary"
            >
              Customize Your Trending Feed
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingTopics;