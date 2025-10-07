import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ArticleHeader = ({ article, onShare, onSave, onFollow }) => {
  return (
    <header className="bg-card border-b border-border">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
          <span>Markets</span>
          <Icon name="ChevronRight" size={16} />
          <span>Technology</span>
          <Icon name="ChevronRight" size={16} />
          <span className="text-foreground">AI & Innovation</span>
        </nav>

        {/* Article Meta */}
        <div className="flex items-center space-x-4 mb-6">
          <span className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full">
            Breaking News
          </span>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Clock" size={16} />
            <span>5 min read</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Eye" size={16} />
            <span>12,847 views</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl lg:text-5xl font-headline font-bold text-foreground mb-6 leading-tight">
          {article?.title}
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-4xl">
          {article?.subtitle}
        </p>

        {/* Author & Actions */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Author Info */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Image
                src={article?.author?.avatar}
                alt={article?.author?.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                <Icon name="Check" size={10} color="white" strokeWidth={3} />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-semibold text-foreground">{article?.author?.name}</h3>
                <Icon name="BadgeCheck" size={16} className="text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">{article?.author?.title}</p>
              <div className="flex items-center space-x-4 mt-1">
                <span className="text-xs text-muted-foreground">{article?.publishedAt}</span>
                <span className="text-xs text-muted-foreground">Updated {article?.updatedAt}</span>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              iconName="UserPlus"
              iconPosition="left"
              onClick={() => onFollow(article?.author?.id)}
              className="ml-4"
            >
              Follow
            </Button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              iconName="Bookmark"
              iconPosition="left"
              onClick={() => onSave(article?.id)}
            >
              Save
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="Share2"
              iconPosition="left"
              onClick={() => onShare(article)}
            >
              Share
            </Button>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                iconName="ThumbsUp"
                className="text-muted-foreground hover:text-success"
              />
              <span className="text-sm text-muted-foreground">247</span>
            </div>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                iconName="MessageCircle"
                className="text-muted-foreground hover:text-primary"
              />
              <span className="text-sm text-muted-foreground">89</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default ArticleHeader;