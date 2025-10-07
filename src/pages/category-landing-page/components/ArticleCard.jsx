import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ArticleCard = ({ article, viewMode = 'grid', onSave, onShare }) => {
  const navigate = useNavigate();

  const handleReadMore = () => {
    navigate('/article-detail-pages', { state: { articleId: article?.id } });
  };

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

  if (viewMode === 'compact') {
    return (
      <div className="flex items-center space-x-4 p-4 bg-card border border-border rounded-lg hover:shadow-md transition-all duration-200 group">
        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={article?.image}
            alt={article?.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        </div>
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
          
          <h3 className="font-headline font-semibold text-foreground text-sm line-clamp-2 mb-1 group-hover:text-primary transition-colors duration-200">
            {article?.title}
          </h3>
          
          <div className="flex items-center space-x-3 text-xs text-muted-foreground">
            <span>{article?.author}</span>
            <span>•</span>
            <span>{formatTimeAgo(article?.publishedAt)}</span>
            <span>•</span>
            <div className="flex items-center space-x-1">
              <Icon name="Eye" size={12} />
              <span>{article?.views?.toLocaleString()}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {article?.marketData && (
            <div className={`flex items-center space-x-1 ${getTrendColor(article?.marketData?.trend)}`}>
              <Icon name={getTrendIcon(article?.marketData?.trend)} size={14} />
              <span className="text-xs font-mono">{article?.marketData?.change}</span>
            </div>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            iconName="ExternalLink"
            iconSize={14}
            onClick={handleReadMore}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          />
        </div>
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="flex space-x-6 p-6 bg-card border border-border rounded-lg hover:shadow-md transition-all duration-200 group">
        <div className="w-48 h-32 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={article?.image}
            alt={article?.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              {article?.category}
            </span>
            {article?.isBreaking && (
              <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full pulse-gentle">
                BREAKING
              </span>
            )}
            {article?.isPremium && (
              <span className="text-sm font-medium text-warning bg-warning/10 px-3 py-1 rounded-full">
                PREMIUM
              </span>
            )}
          </div>
          
          <h3 className="font-headline font-bold text-xl text-foreground line-clamp-2 mb-3 group-hover:text-primary transition-colors duration-200">
            {article?.title}
          </h3>
          
          <p className="text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
            {article?.excerpt}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full overflow-hidden">
                  <Image
                    src={article?.authorAvatar}
                    alt={article?.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-medium">{article?.author}</span>
              </div>
              <span>•</span>
              <span>{formatTimeAgo(article?.publishedAt)}</span>
              <span>•</span>
              <div className="flex items-center space-x-1">
                <Icon name="Eye" size={14} />
                <span>{article?.views?.toLocaleString()}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="MessageCircle" size={14} />
                <span>{article?.comments}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {article?.marketData && (
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full bg-muted ${getTrendColor(article?.marketData?.trend)}`}>
                  <Icon name={getTrendIcon(article?.marketData?.trend)} size={14} />
                  <span className="text-sm font-mono">{article?.marketData?.change}</span>
                </div>
              )}
              
              <Button
                variant="ghost"
                size="sm"
                iconName="Bookmark"
                iconSize={16}
                onClick={() => onSave(article?.id)}
                className="text-muted-foreground hover:text-foreground"
              />
              
              <Button
                variant="ghost"
                size="sm"
                iconName="Share"
                iconSize={16}
                onClick={() => onShare(article)}
                className="text-muted-foreground hover:text-foreground"
              />
              
              <Button
                variant="default"
                size="sm"
                onClick={handleReadMore}
              >
                Read More
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid view (default)
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200 group">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={article?.image}
          alt={article?.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        
        <div className="absolute top-3 left-3 flex items-center space-x-2">
          <span className="text-xs font-medium text-primary bg-primary/90 backdrop-blur-sm px-2 py-1 rounded-full text-white">
            {article?.category}
          </span>
          {article?.isBreaking && (
            <span className="text-xs font-medium text-white bg-accent/90 backdrop-blur-sm px-2 py-1 rounded-full pulse-gentle">
              BREAKING
            </span>
          )}
        </div>
        
        {article?.marketData && (
          <div className="absolute top-3 right-3">
            <div className={`flex items-center space-x-1 px-2 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white`}>
              <Icon name={getTrendIcon(article?.marketData?.trend)} size={12} />
              <span className="text-xs font-mono">{article?.marketData?.change}</span>
            </div>
          </div>
        )}
        
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <Button
            variant="secondary"
            size="sm"
            iconName="ExternalLink"
            iconSize={14}
            onClick={handleReadMore}
            className="bg-white/90 backdrop-blur-sm hover:bg-white"
          />
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-headline font-bold text-lg text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors duration-200">
          {article?.title}
        </h3>
        
        <p className="text-muted-foreground text-sm line-clamp-2 mb-4 leading-relaxed">
          {article?.excerpt}
        </p>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-full overflow-hidden">
              <Image
                src={article?.authorAvatar}
                alt={article?.author}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-medium">{article?.author}</span>
          </div>
          <span>{formatTimeAgo(article?.publishedAt)}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Eye" size={12} />
              <span>{article?.views?.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="MessageCircle" size={12} />
              <span>{article?.comments}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              iconName="Bookmark"
              iconSize={14}
              onClick={() => onSave(article?.id)}
              className="text-muted-foreground hover:text-foreground"
            />
            <Button
              variant="ghost"
              size="sm"
              iconName="Share"
              iconSize={14}
              onClick={() => onShare(article)}
              className="text-muted-foreground hover:text-foreground"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;