import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ContentManagementPanel = () => {
  const [selectedContent, setSelectedContent] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const contentTypes = [
    { value: 'all', label: 'All Content' },
    { value: 'articles', label: 'Articles' },
    { value: 'videos', label: 'Videos' },
    { value: 'newsletters', label: 'Newsletters' },
    { value: 'breaking-news', label: 'Breaking News' }
  ];

  const contentItems = [
    {
      id: 1,
      title: "Federal Reserve Signals Rate Cut Ahead",
      type: "Breaking News",
      author: "Sarah Johnson",
      status: "Published",
      publishDate: "2025-09-22 14:30",
      views: 15420,
      engagement: 89
    },
    {
      id: 2,
      title: "Tech Earnings Preview: What to Expect",
      type: "Article",
      author: "Michael Chen",
      status: "Draft",
      publishDate: "2025-09-22 16:00",
      views: 0,
      engagement: 0
    },
    {
      id: 3,
      title: "Market Outlook: Weekly Analysis",
      type: "Video",
      author: "David Rodriguez",
      status: "Scheduled",
      publishDate: "2025-09-23 09:00",
      views: 0,
      engagement: 0
    },
    {
      id: 4,
      title: "Morning Market Brief - Sept 22",
      type: "Newsletter",
      author: "Emma Thompson",
      status: "Sent",
      publishDate: "2025-09-22 06:00",
      views: 8750,
      engagement: 67
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Published': return 'text-success bg-success/10 border-success/20';
      case 'Draft': return 'text-warning bg-warning/10 border-warning/20';
      case 'Scheduled': return 'text-primary bg-primary/10 border-primary/20';
      case 'Sent': return 'text-secondary bg-secondary/10 border-secondary/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Breaking News': return 'Zap';
      case 'Article': return 'FileText';
      case 'Video': return 'Play';
      case 'Newsletter': return 'Mail';
      default: return 'File';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="FileText" size={20} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Content Management</h2>
              <p className="text-sm text-muted-foreground">Manage articles, videos, and newsletters</p>
            </div>
          </div>
          <Button variant="default" iconName="Plus" iconPosition="left">
            Create Content
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              type="search"
              placeholder="Search content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="w-full"
            />
          </div>
          <div className="w-full sm:w-48">
            <Select
              options={contentTypes}
              value={selectedContent}
              onChange={setSelectedContent}
              placeholder="Filter by type"
            />
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {contentItems?.map((item) => (
            <div key={item?.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors duration-200">
              <div className="flex items-center space-x-4 flex-1">
                <div className="w-10 h-10 bg-background rounded-lg flex items-center justify-center border border-border">
                  <Icon name={getTypeIcon(item?.type)} size={18} className="text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground truncate">{item?.title}</h3>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="text-sm text-muted-foreground">{item?.author}</span>
                    <span className="text-sm text-muted-foreground">{item?.publishDate}</span>
                    <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(item?.status)}`}>
                      {item?.status}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-medium text-foreground">{item?.views?.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">Views</div>
                </div>
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-medium text-foreground">{item?.engagement}%</div>
                  <div className="text-xs text-muted-foreground">Engagement</div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" iconName="Edit" />
                  <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentManagementPanel;