import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CategoryHeader = ({ 
  selectedCategory, 
  onCategoryChange, 
  categories, 
  viewMode, 
  onViewModeChange,
  searchQuery,
  onSearchChange 
}) => {
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const handleSearchToggle = () => {
    setIsSearchExpanded(!isSearchExpanded);
    if (isSearchExpanded && searchQuery) {
      onSearchChange('');
    }
  };

  return (
    <div className="bg-card border-b border-border sticky top-16 z-30">
      <div className="container-fluid py-6">
        {/* Main Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-sm">
              <Icon name="Grid3X3" size={24} color="white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl font-headline font-bold text-foreground">
                Category Hub
              </h1>
              <p className="text-muted-foreground font-body">
                Curated content streams with advanced filtering and trend analysis
              </p>
            </div>
          </div>

          {/* View Controls */}
          <div className="flex items-center space-x-3">
            {/* Search Toggle */}
            <div className="flex items-center">
              {isSearchExpanded ? (
                <div className="flex items-center space-x-2 bg-muted rounded-lg p-1">
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e?.target?.value)}
                    className="bg-transparent border-none outline-none px-3 py-2 text-sm w-64 placeholder:text-muted-foreground"
                    autoFocus
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="X"
                    iconSize={16}
                    onClick={handleSearchToggle}
                    className="text-muted-foreground hover:text-foreground"
                  />
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Search"
                  iconSize={18}
                  onClick={handleSearchToggle}
                  className="text-muted-foreground hover:text-foreground"
                />
              )}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-muted rounded-lg p-1">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                iconName="Grid3X3"
                iconSize={16}
                onClick={() => onViewModeChange('grid')}
                className="text-xs"
              />
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                iconName="List"
                iconSize={16}
                onClick={() => onViewModeChange('list')}
                className="text-xs"
              />
              <Button
                variant={viewMode === 'compact' ? 'default' : 'ghost'}
                size="sm"
                iconName="Menu"
                iconSize={16}
                onClick={() => onViewModeChange('compact')}
                className="text-xs"
              />
            </div>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap gap-2">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => onCategoryChange(category?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedCategory === category?.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
              }`}
            >
              <Icon name={category?.icon} size={16} strokeWidth={2} />
              <span>{category?.name}</span>
              <span className="text-xs opacity-70">({category?.count})</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryHeader;