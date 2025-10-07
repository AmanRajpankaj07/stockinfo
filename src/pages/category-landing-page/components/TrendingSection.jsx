import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TrendingSection = ({ trendingArticles, onArticleClick }) => {
  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const articleTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - articleTime) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      default: return 'Minus';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'text-success';
      case 'down': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border bg-gradient-to-r from-accent/5 to-primary/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-accent rounded-lg flex items-center justify-center">
              <Icon name="Flame" size={16} color="white" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="font-headline font-bold text-foreground">Trending Now</h3>
              <p className="text-xs text-muted-foreground">Most engaging stories</p>
            </div>
          </div>
          <div className="flex items-center space-x-1 text-accent">
            <div className="w-2 h-2 bg-accent rounded-full pulse-gentle"></div>
            <span className="text-xs font-mono font-medium">LIVE</span>
          </div>
        </div>
      </div>
      {/* Trending Articles */}
      <div className="divide-y divide-border">
        {trendingArticles?.map((article, index) => (
          <div
            key={article?.id}
            className="p-4 hover:bg-muted/50 transition-colors duration-200 cursor-pointer group"
            onClick={() => onArticleClick(article)}
          >
            <div className="flex items-start space-x-3">
              {/* Trending Rank */}
              <div className="flex-shrink-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  index === 0 ? 'bg-accent text-white' :
                  index === 1 ? 'bg-warning text-white' :
                  index === 2 ? 'bg-success text-white': 'bg-muted text-muted-foreground'
                }`}>
                  {index + 1}
                </div>
              </div>

              {/* Article Image */}
              <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={article?.image}
                  alt={article?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>

              {/* Article Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {article?.category}
                  </span>
                  {article?.isBreaking && (
                    <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-full pulse-gentle">
                      BREAKING
                    </span>
                  )}
                </div>

                <h4 className="font-headline font-semibold text-sm text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors duration-200">
                  {article?.title}
                </h4>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                    <span>{article?.author}</span>
                    <span>•</span>
                    <span>{formatTimeAgo(article?.publishedAt)}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {/* Market Data */}
                    {article?.marketData && (
                      <div className={`flex items-center space-x-1 ${getTrendColor(article?.marketData?.trend)}`}>
                        <Icon name={getTrendIcon(article?.marketData?.trend)} size={12} />
                        <span className="text-xs font-mono">{article?.marketData?.change}</span>
                      </div>
                    )}

                    {/* Engagement Metrics */}
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Icon name="Eye" size={12} />
                        <span>{article?.views > 1000 ? `${(article?.views / 1000)?.toFixed(1)}k` : article?.views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="MessageCircle" size={12} />
                        <span>{article?.comments}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trending Indicator */}
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1 text-xs text-success">
                  <Icon name="TrendingUp" size={12} />
                  <span className="font-medium">+{article?.trendingScore}% engagement</span>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                iconName="ExternalLink"
                iconSize={12}
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-muted-foreground hover:text-foreground"
              />
            </div>
          </div>
        ))}
      </div>
      {/* View All Trending */}
      <div className="p-4 border-t border-border bg-muted/30">
        <Button
          variant="outline"
          size="sm"
          iconName="ArrowRight"
          iconPosition="right"
          iconSize={14}
          className="w-full"
        >
          View All Trending Stories
        </Button>
      </div>
    </div>
  );
};

export default TrendingSection;