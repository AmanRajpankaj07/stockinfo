import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ReadingListsTab = ({ readingLists, savedArticles, onCreateList, onDeleteList }) => {
  const [activeList, setActiveList] = useState('all');
  const [isCreating, setIsCreating] = useState(false);
  const [newListName, setNewListName] = useState('');

  const handleCreateList = () => {
    if (newListName?.trim()) {
      onCreateList(newListName?.trim());
      setNewListName('');
      setIsCreating(false);
    }
  };

  const filteredArticles = activeList === 'all' 
    ? savedArticles 
    : savedArticles?.filter(article => article?.listId === activeList);

  return (
    <div className="space-y-6">
      {/* Reading Lists Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Reading Lists</h2>
          <p className="text-sm text-muted-foreground">Organize your saved articles</p>
        </div>
        <Button 
          variant="default" 
          iconName="Plus" 
          iconPosition="left"
          onClick={() => setIsCreating(true)}
        >
          Create List
        </Button>
      </div>
      {/* Create New List Modal */}
      {isCreating && (
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={newListName}
              onChange={(e) => setNewListName(e?.target?.value)}
              placeholder="Enter list name..."
              className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              autoFocus
            />
            <Button variant="default" onClick={handleCreateList}>
              Create
            </Button>
            <Button variant="ghost" onClick={() => setIsCreating(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}
      {/* Lists Navigation */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveList('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeList === 'all' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
          }`}
        >
          All Articles ({savedArticles?.length})
        </button>
        {readingLists?.map((list) => (
          <div key={list?.id} className="relative group">
            <button
              onClick={() => setActiveList(list?.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeList === list?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
              }`}
            >
              {list?.name} ({list?.articleCount})
            </button>
            <button
              onClick={() => onDeleteList(list?.id)}
              className="absolute -top-1 -right-1 w-5 h-5 bg-error rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              <Icon name="X" size={12} color="white" strokeWidth={2} />
            </button>
          </div>
        ))}
      </div>
      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles?.map((article) => (
          <div key={article?.id} className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200">
            <div className="aspect-video overflow-hidden">
              <Image
                src={article?.image}
                alt={article?.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  article?.category === 'Markets' ? 'bg-success/10 text-success' :
                  article?.category === 'Technology' ? 'bg-primary/10 text-primary' :
                  article?.category === 'Business'? 'bg-accent/10 text-accent' : 'bg-muted text-muted-foreground'
                }`}>
                  {article?.category}
                </span>
                <span className="text-xs text-muted-foreground">{article?.readTime} min read</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{article?.title}</h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{article?.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full overflow-hidden">
                    <Image
                      src={article?.author?.avatar}
                      alt={article?.author?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{article?.author?.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" iconName="Share2" />
                  <Button variant="ghost" size="sm" iconName="BookmarkX" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Empty State */}
      {filteredArticles?.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="BookOpen" size={32} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No articles saved yet</h3>
          <p className="text-muted-foreground mb-4">
            Start building your reading list by saving articles you find interesting
          </p>
          <Button variant="default" iconName="Plus" iconPosition="left">
            Browse Articles
          </Button>
        </div>
      )}
    </div>
  );
};

export default ReadingListsTab;