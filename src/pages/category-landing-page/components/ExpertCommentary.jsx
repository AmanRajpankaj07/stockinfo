import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ExpertCommentary = ({ experts, onExpertClick, onCommentaryClick }) => {
  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const commentTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - commentTime) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getExpertiseColor = (expertise) => {
    const colors = {
      'Market Analysis': 'text-primary bg-primary/10',
      'Cryptocurrency': 'text-warning bg-warning/10',
      'Economics': 'text-success bg-success/10',
      'Technology': 'text-accent bg-accent/10',
      'Banking': 'text-secondary bg-secondary/10'
    };
    return colors?.[expertise] || 'text-muted-foreground bg-muted';
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Icon name="Users" size={16} color="white" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="font-headline font-bold text-foreground">Expert Commentary</h3>
              <p className="text-xs text-muted-foreground">Latest insights from financial analysts</p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            iconName="ArrowRight"
            iconSize={14}
            className="text-muted-foreground hover:text-foreground"
          >
            View All
          </Button>
        </div>
      </div>
      {/* Expert Commentary List */}
      <div className="divide-y divide-border">
        {experts?.map((expert) => (
          <div
            key={expert?.id}
            className="p-4 hover:bg-muted/50 transition-colors duration-200 group"
          >
            {/* Expert Header */}
            <div className="flex items-start space-x-3 mb-3">
              <div 
                className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 cursor-pointer"
                onClick={() => onExpertClick(expert)}
              >
                <Image
                  src={expert?.avatar}
                  alt={expert?.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 
                    className="font-headline font-semibold text-foreground cursor-pointer hover:text-primary transition-colors duration-200"
                    onClick={() => onExpertClick(expert)}
                  >
                    {expert?.name}
                  </h4>
                  {expert?.isVerified && (
                    <Icon name="BadgeCheck" size={16} className="text-primary" />
                  )}
                </div>
                
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-xs text-muted-foreground">{expert?.title}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">{expert?.company}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${getExpertiseColor(expert?.expertise)}`}>
                    {expert?.expertise}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {expert?.followers?.toLocaleString()} followers
                  </span>
                </div>
              </div>
              
              <div className="text-xs text-muted-foreground">
                {formatTimeAgo(expert?.lastCommentary?.publishedAt)}
              </div>
            </div>

            {/* Latest Commentary */}
            <div 
              className="cursor-pointer"
              onClick={() => onCommentaryClick(expert?.lastCommentary)}
            >
              <h5 className="font-headline font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-200">
                {expert?.lastCommentary?.title}
              </h5>
              
              <p className="text-muted-foreground text-sm line-clamp-2 mb-3 leading-relaxed">
                {expert?.lastCommentary?.excerpt}
              </p>
              
              {/* Commentary Tags */}
              <div className="flex items-center space-x-2 mb-3">
                {expert?.lastCommentary?.tags?.slice(0, 3)?.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
                {expert?.lastCommentary?.tags?.length > 3 && (
                  <span className="text-xs text-muted-foreground">
                    +{expert?.lastCommentary?.tags?.length - 3} more
                  </span>
                )}
              </div>
            </div>

            {/* Engagement Metrics */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Icon name="Eye" size={12} />
                  <span>{expert?.lastCommentary?.views?.toLocaleString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="MessageCircle" size={12} />
                  <span>{expert?.lastCommentary?.comments}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Heart" size={12} />
                  <span>{expert?.lastCommentary?.likes}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Share" size={12} />
                  <span>{expert?.lastCommentary?.shares}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {/* Market Sentiment */}
                {expert?.lastCommentary?.marketSentiment && (
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${
                    expert?.lastCommentary?.marketSentiment === 'bullish' ?'text-success bg-success/10' 
                      : expert?.lastCommentary?.marketSentiment === 'bearish' ?'text-error bg-error/10' :'text-muted-foreground bg-muted'
                  }`}>
                    <Icon 
                      name={expert?.lastCommentary?.marketSentiment === 'bullish' ? 'TrendingUp' : 
                            expert?.lastCommentary?.marketSentiment === 'bearish' ? 'TrendingDown' : 'Minus'} 
                      size={12} 
                    />
                    <span className="capitalize">{expert?.lastCommentary?.marketSentiment}</span>
                  </div>
                )}
                
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="ExternalLink"
                  iconSize={12}
                  onClick={() => onCommentaryClick(expert?.lastCommentary)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-muted-foreground hover:text-foreground"
                />
              </div>
            </div>

            {/* Expert Stats */}
            <div className="mt-3 pt-3 border-t border-border/50">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center space-x-4">
                  <span>Accuracy: {expert?.accuracy}%</span>
                  <span>Articles: {expert?.totalArticles}</span>
                  <span>Joined: {expert?.joinedDate}</span>
                </div>
                
                <Button
                  variant="outline"
                  size="sm"
                  iconName="UserPlus"
                  iconSize={12}
                  onClick={() => onExpertClick(expert)}
                  className="text-xs"
                >
                  Follow
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Footer */}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="text-xs text-muted-foreground">
            Updated every 15 minutes
          </div>
          <Button
            variant="outline"
            size="sm"
            iconName="Users"
            iconPosition="left"
            iconSize={14}
            className="text-xs"
          >
            View All Experts
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExpertCommentary;