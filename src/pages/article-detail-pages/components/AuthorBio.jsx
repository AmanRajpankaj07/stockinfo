import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const AuthorBio = ({ author, onFollow }) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [showFullBio, setShowFullBio] = useState(false);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    onFollow(author?.id, !isFollowing);
  };

  return (
    <section className="bg-card border border-border rounded-lg p-6 mb-8">
      <div className="flex items-start space-x-4">
        {/* Author Avatar */}
        <div className="relative flex-shrink-0">
          <Image
            src={author?.avatar}
            alt={author?.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center border-2 border-card">
            <Icon name="Check" size={12} color="white" strokeWidth={3} />
          </div>
        </div>

        {/* Author Info */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="text-lg font-semibold text-foreground">
                  {author?.name}
                </h3>
                <Icon name="BadgeCheck" size={18} className="text-primary" />
                {author?.expert && (
                  <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                    Expert Analyst
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-1">
                {author?.title}
              </p>
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Icon name="MapPin" size={12} />
                  <span>{author?.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Calendar" size={12} />
                  <span>Joined {author?.joinedDate}</span>
                </div>
              </div>
            </div>

            <Button
              variant={isFollowing ? "outline" : "default"}
              size="sm"
              iconName={isFollowing ? "UserCheck" : "UserPlus"}
              iconPosition="left"
              onClick={handleFollow}
            >
              {isFollowing ? "Following" : "Follow"}
            </Button>
          </div>

          {/* Bio */}
          <p className={`text-sm text-muted-foreground leading-relaxed mb-4 ${
            !showFullBio ? 'line-clamp-3' : ''
          }`}>
            {author?.bio}
          </p>

          {author?.bio?.length > 200 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowFullBio(!showFullBio)}
              className="text-primary hover:text-primary/80 p-0 h-auto"
            >
              {showFullBio ? "Show less" : "Read more"}
            </Button>
          )}

          {/* Stats */}
          <div className="flex items-center space-x-6 mt-4 pt-4 border-t border-border">
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">
                {author?.stats?.articles}
              </p>
              <p className="text-xs text-muted-foreground">Articles</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">
                {author?.stats?.followers}
              </p>
              <p className="text-xs text-muted-foreground">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">
                {author?.stats?.views}
              </p>
              <p className="text-xs text-muted-foreground">Total Views</p>
            </div>
            <div className="text-center">
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={16} className="text-yellow-500 fill-current" />
                <p className="text-lg font-semibold text-foreground">
                  {author?.stats?.rating}
                </p>
              </div>
              <p className="text-xs text-muted-foreground">Rating</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-3 mt-4">
            <span className="text-sm text-muted-foreground">Follow:</span>
            {author?.socialLinks?.map((link) => (
              <a
                key={link?.platform}
                href={link?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                <Icon name={link?.icon} size={16} />
              </a>
            ))}
          </div>

          {/* Recent Articles */}
          <div className="mt-6">
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Recent Articles by {author?.name}
            </h4>
            <div className="space-y-2">
              {author?.recentArticles?.map((article) => (
                <a
                  key={article?.id}
                  href={`/article/${article?.id}`}
                  className="block p-3 rounded-lg border border-border hover:bg-muted transition-colors duration-200"
                >
                  <h5 className="text-sm font-medium text-foreground mb-1 line-clamp-1">
                    {article?.title}
                  </h5>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{article?.publishedAt}</span>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Icon name="Eye" size={10} />
                        <span>{article?.views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="ThumbsUp" size={10} />
                        <span>{article?.likes}</span>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthorBio;