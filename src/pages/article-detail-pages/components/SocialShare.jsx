import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SocialShare = ({ article, isVisible, onClose }) => {
  const [copied, setCopied] = useState(false);

  const shareUrl = `${window.location?.origin}/article/${article?.id}`;
  const shareTitle = article?.title;
  const shareText = article?.subtitle;

  const socialPlatforms = [
    {
      name: 'Twitter',
      icon: 'Twitter',
      color: 'text-blue-500',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`
    },
    {
      name: 'LinkedIn',
      icon: 'Linkedin',
      color: 'text-blue-600',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
    },
    {
      name: 'Facebook',
      icon: 'Facebook',
      color: 'text-blue-700',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
    },
    {
      name: 'WhatsApp',
      icon: 'MessageCircle',
      color: 'text-green-600',
      url: `https://wa.me/?text=${encodeURIComponent(`${shareTitle} ${shareUrl}`)}`
    },
    {
      name: 'Telegram',
      icon: 'Send',
      color: 'text-blue-500',
      url: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`
    },
    {
      name: 'Email',
      icon: 'Mail',
      color: 'text-gray-600',
      url: `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(`${shareText}\n\n${shareUrl}`)}`
    }
  ];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard?.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleShare = (platform) => {
    window.open(platform?.url, '_blank', 'width=600,height=400');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground flex items-center">
            <Icon name="Share2" size={20} className="mr-2 text-primary" />
            Share Article
          </h3>
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          />
        </div>

        {/* Article Preview */}
        <div className="p-6 border-b border-border">
          <h4 className="font-medium text-foreground mb-2 line-clamp-2">
            {article?.title}
          </h4>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {article?.subtitle}
          </p>
        </div>

        {/* Social Platforms */}
        <div className="p-6">
          <div className="grid grid-cols-3 gap-4 mb-6">
            {socialPlatforms?.map((platform) => (
              <button
                key={platform?.name}
                onClick={() => handleShare(platform)}
                className="flex flex-col items-center space-y-2 p-4 rounded-lg border border-border hover:bg-muted transition-colors duration-200"
              >
                <Icon 
                  name={platform?.icon} 
                  size={24} 
                  className={platform?.color}
                />
                <span className="text-xs font-medium text-foreground">
                  {platform?.name}
                </span>
              </button>
            ))}
          </div>

          {/* Copy Link */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">
              Copy Link
            </label>
            <div className="flex items-center space-x-2">
              <div className="flex-1 px-3 py-2 bg-muted rounded-lg border border-border">
                <span className="text-sm text-muted-foreground truncate">
                  {shareUrl}
                </span>
              </div>
              <Button
                variant={copied ? "success" : "outline"}
                size="sm"
                iconName={copied ? "Check" : "Copy"}
                onClick={handleCopyLink}
              >
                {copied ? "Copied!" : "Copy"}
              </Button>
            </div>
          </div>

          {/* Share Stats */}
          <div className="mt-6 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Icon name="Share2" size={14} className="text-muted-foreground" />
                  <span className="text-muted-foreground">1,247 shares</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Eye" size={14} className="text-muted-foreground" />
                  <span className="text-muted-foreground">12,847 views</span>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="TrendingUp" size={14} className="text-success" />
                <span className="text-xs text-success font-medium">Trending</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialShare;