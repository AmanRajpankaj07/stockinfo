import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ 
  filters, 
  onFiltersChange, 
  isCollapsed, 
  onToggle,
  savedSearches,
  onSaveSearch,
  onLoadSearch 
}) => {
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [selectedAuthors, setSelectedAuthors] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);

  const authors = [
    { id: 'sarah-chen', name: 'Sarah Chen', articles: 45 },
    { id: 'michael-rodriguez', name: 'Michael Rodriguez', articles: 38 },
    { id: 'david-kim', name: 'David Kim', articles: 52 },
    { id: 'jennifer-walsh', name: 'Jennifer Walsh', articles: 29 },
    { id: 'robert-taylor', name: 'Robert Taylor', articles: 41 }
  ];

  const tags = [
    { id: 'breaking-news', name: 'Breaking News', count: 156 },
    { id: 'market-analysis', name: 'Market Analysis', count: 234 },
    { id: 'earnings', name: 'Earnings', count: 189 },
    { id: 'cryptocurrency', name: 'Cryptocurrency', count: 167 },
    { id: 'federal-reserve', name: 'Federal Reserve', count: 98 },
    { id: 'tech-stocks', name: 'Tech Stocks', count: 145 },
    { id: 'inflation', name: 'Inflation', count: 123 },
    { id: 'merger-acquisition', name: 'M&A', count: 87 }
  ];

  const handleAuthorChange = (authorId, checked) => {
    const updated = checked 
      ? [...selectedAuthors, authorId]
      : selectedAuthors?.filter(id => id !== authorId);
    setSelectedAuthors(updated);
    onFiltersChange({ authors: updated });
  };

  const handleTagChange = (tagId, checked) => {
    const updated = checked 
      ? [...selectedTags, tagId]
      : selectedTags?.filter(id => id !== tagId);
    setSelectedTags(updated);
    onFiltersChange({ tags: updated });
  };

  const handleDateRangeChange = (field, value) => {
    const updated = { ...dateRange, [field]: value };
    setDateRange(updated);
    onFiltersChange({ dateRange: updated });
  };

  const clearAllFilters = () => {
    setDateRange({ from: '', to: '' });
    setSelectedAuthors([]);
    setSelectedTags([]);
    onFiltersChange({ dateRange: { from: '', to: '' }, authors: [], tags: [] });
  };

  const activeFiltersCount = selectedAuthors?.length + selectedTags?.length + 
    (dateRange?.from || dateRange?.to ? 1 : 0);

  if (isCollapsed) {
    return (
      <div className="w-12 bg-card border-r border-border p-2">
        <Button
          variant="ghost"
          size="sm"
          iconName="Filter"
          iconSize={18}
          onClick={onToggle}
          className="w-full text-muted-foreground hover:text-foreground"
        />
        {activeFiltersCount > 0 && (
          <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium mt-2 mx-auto">
            {activeFiltersCount}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-80 bg-card border-r border-border overflow-y-auto">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={20} strokeWidth={2} />
            <h3 className="font-headline font-semibold text-foreground">Filters</h3>
            {activeFiltersCount > 0 && (
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="ChevronLeft"
            iconSize={16}
            onClick={onToggle}
            className="text-muted-foreground hover:text-foreground"
          />
        </div>

        {/* Clear Filters */}
        {activeFiltersCount > 0 && (
          <Button
            variant="outline"
            size="sm"
            iconName="X"
            iconPosition="left"
            iconSize={14}
            onClick={clearAllFilters}
            className="w-full mb-6"
          >
            Clear All Filters
          </Button>
        )}

        {/* Saved Searches */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-foreground mb-3">Saved Searches</h4>
          <div className="space-y-2">
            {savedSearches?.map((search) => (
              <button
                key={search?.id}
                onClick={() => onLoadSearch(search)}
                className="w-full flex items-center justify-between p-2 rounded-lg text-left hover:bg-muted transition-colors duration-200"
              >
                <div>
                  <div className="text-sm font-medium text-foreground">{search?.name}</div>
                  <div className="text-xs text-muted-foreground">{search?.description}</div>
                </div>
                <Icon name="ChevronRight" size={14} className="text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>

        {/* Date Range */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-foreground mb-3">Date Range</h4>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">From</label>
              <input
                type="date"
                value={dateRange?.from}
                onChange={(e) => handleDateRangeChange('from', e?.target?.value)}
                className="w-full px-3 py-2 bg-input border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">To</label>
              <input
                type="date"
                value={dateRange?.to}
                onChange={(e) => handleDateRangeChange('to', e?.target?.value)}
                className="w-full px-3 py-2 bg-input border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>
        </div>

        {/* Authors */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-foreground mb-3">Authors</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {authors?.map((author) => (
              <div key={author?.id} className="flex items-center justify-between">
                <Checkbox
                  label={author?.name}
                  checked={selectedAuthors?.includes(author?.id)}
                  onChange={(e) => handleAuthorChange(author?.id, e?.target?.checked)}
                  className="flex-1"
                />
                <span className="text-xs text-muted-foreground ml-2">
                  {author?.articles}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-foreground mb-3">Topics</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {tags?.map((tag) => (
              <div key={tag?.id} className="flex items-center justify-between">
                <Checkbox
                  label={tag?.name}
                  checked={selectedTags?.includes(tag?.id)}
                  onChange={(e) => handleTagChange(tag?.id, e?.target?.checked)}
                  className="flex-1"
                />
                <span className="text-xs text-muted-foreground ml-2">
                  {tag?.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Save Current Search */}
        <div className="pt-4 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            iconName="Save"
            iconPosition="left"
            iconSize={14}
            onClick={onSaveSearch}
            className="w-full"
            disabled={activeFiltersCount === 0}
          >
            Save Current Search
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;