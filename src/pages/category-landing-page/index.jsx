import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import CategoryHeader from './components/CategoryHeader';
import FilterSidebar from './components/FilterSidebar';
import ArticleCard from './components/ArticleCard';
import TrendingSection from './components/TrendingSection';
import MarketDataWidget from './components/MarketDataWidget';
import ExpertCommentary from './components/ExpertCommentary';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const CategoryLandingPages = () => {
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({});
  const [isFilterSidebarCollapsed, setIsFilterSidebarCollapsed] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  // Mock data
  const categories = [
    { id: 'all', name: 'All Categories', icon: 'Grid3X3', count: 1247 },
    { id: 'markets', name: 'Markets', icon: 'TrendingUp', count: 342 },
    { id: 'business', name: 'Business', icon: 'Building2', count: 289 },
    { id: 'technology', name: 'Technology', icon: 'Smartphone', count: 198 },
    { id: 'economy', name: 'Economy', icon: 'DollarSign', count: 156 },
    { id: 'personal-finance', name: 'Personal Finance', icon: 'PiggyBank', count: 134 },
    { id: 'world', name: 'World', icon: 'Globe', count: 87 },
    { id: 'crypto', name: 'Crypto', icon: 'Bitcoin', count: 41 }
  ];

  const mockArticles = [
    {
      id: 1,
      title: "Federal Reserve Signals Potential Rate Cut as Inflation Shows Signs of Cooling",
      excerpt: "The Federal Reserve's latest meeting minutes suggest policymakers are considering a more dovish stance as inflation metrics continue to moderate from their recent peaks.",
      category: "Economy",
      author: "Sarah Chen",
      authorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
      publishedAt: new Date(Date.now() - 1800000),
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800",
      views: 15420,
      comments: 89,
      isBreaking: true,
      isPremium: false,
      marketData: { change: "+0.75%", trend: "up" },
      trendingScore: 23
    },
    {
      id: 2,
      title: "Tech Giants Report Mixed Q4 Earnings as AI Investments Drive Growth",
      excerpt: "Major technology companies delivered varied quarterly results, with artificial intelligence investments emerging as a key differentiator in performance metrics.",
      category: "Technology",
      author: "Michael Rodriguez",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      publishedAt: new Date(Date.now() - 3600000),
      image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800",
      views: 12890,
      comments: 156,
      isBreaking: false,
      isPremium: true,
      marketData: { change: "-1.2%", trend: "down" },
      trendingScore: 18
    },
    {
      id: 3,
      title: "Cryptocurrency Market Sees Renewed Institutional Interest Amid Regulatory Clarity",
      excerpt: "Digital asset markets are experiencing increased institutional participation following recent regulatory developments and clearer compliance frameworks.",
      category: "Crypto",
      author: "David Kim",
      authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      publishedAt: new Date(Date.now() - 7200000),
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800",
      views: 9876,
      comments: 234,
      isBreaking: false,
      isPremium: false,
      marketData: { change: "+3.4%", trend: "up" },
      trendingScore: 31
    },
    {
      id: 4,
      title: "Global Supply Chain Disruptions Continue to Impact Manufacturing Sector",
      excerpt: "Manufacturing companies worldwide are adapting to persistent supply chain challenges while implementing new strategies for operational resilience.",
      category: "Business",
      author: "Jennifer Walsh",
      authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
      publishedAt: new Date(Date.now() - 10800000),
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800",
      views: 7654,
      comments: 67,
      isBreaking: false,
      isPremium: false,
      marketData: { change: "-0.8%", trend: "down" },
      trendingScore: 12
    },
    {
      id: 5,
      title: "Personal Finance: Expert Tips for Navigating Market Volatility in 2024",
      excerpt: "Financial advisors share strategies for individual investors to protect and grow their portfolios during uncertain market conditions.",
      category: "Personal Finance",
      author: "Robert Taylor",
      authorAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150",
      publishedAt: new Date(Date.now() - 14400000),
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800",
      views: 11234,
      comments: 145,
      isBreaking: false,
      isPremium: true,
      trendingScore: 27
    },
    {
      id: 6,
      title: "Energy Sector Transformation: Renewable Investments Reach Record Highs",
      excerpt: "Global investment in renewable energy infrastructure has reached unprecedented levels as companies accelerate their transition to sustainable operations.",
      category: "Markets",
      author: "Lisa Anderson",
      authorAvatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150",
      publishedAt: new Date(Date.now() - 18000000),
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800",
      views: 8765,
      comments: 92,
      isBreaking: false,
      isPremium: false,
      marketData: { change: "+2.1%", trend: "up" },
      trendingScore: 19
    }
  ];

  const trendingArticles = mockArticles?.slice(0, 5)?.map(article => ({
    ...article,
    trendingScore: Math.floor(Math.random() * 50) + 10
  }));

  const experts = [
    {
      id: 1,
      name: "Dr. Sarah Chen",
      title: "Chief Market Strategist",
      company: "Goldman Sachs",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
      expertise: "Market Analysis",
      isVerified: true,
      followers: 45600,
      accuracy: 87,
      totalArticles: 234,
      joinedDate: "2019",
      lastCommentary: {
        id: 101,
        title: "Why the Fed\'s Next Move Could Reshape Market Dynamics",
        excerpt: "The Federal Reserve's upcoming decision represents a critical inflection point for both equity and bond markets, with implications extending far beyond traditional monetary policy.",
        publishedAt: new Date(Date.now() - 3600000),
        views: 12400,
        comments: 89,
        likes: 567,
        shares: 123,
        tags: ["Federal Reserve", "Interest Rates", "Market Analysis"],
        marketSentiment: "bullish"
      }
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      title: "Senior Economist",
      company: "JPMorgan Chase",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      expertise: "Economics",
      isVerified: true,
      followers: 38200,
      accuracy: 92,
      totalArticles: 189,
      joinedDate: "2020",
      lastCommentary: {
        id: 102,
        title: "Inflation Trends Signal Potential Economic Soft Landing",
        excerpt: "Recent inflation data suggests the economy may be achieving the elusive soft landing that policymakers have been targeting, though risks remain.",
        publishedAt: new Date(Date.now() - 7200000),
        views: 9800,
        comments: 156,
        likes: 423,
        shares: 87,
        tags: ["Inflation", "Economic Policy", "GDP Growth"],
        marketSentiment: "neutral"
      }
    },
    {
      id: 3,
      name: "David Kim",
      title: "Cryptocurrency Analyst",
      company: "Coinbase",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      expertise: "Cryptocurrency",
      isVerified: true,
      followers: 52100,
      accuracy: 79,
      totalArticles: 156,
      joinedDate: "2021",
      lastCommentary: {
        id: 103,
        title: "Bitcoin's Institutional Adoption Reaches New Milestone",
        excerpt: "Corporate treasury allocations to Bitcoin have surged 40% this quarter, signaling a fundamental shift in institutional cryptocurrency adoption strategies.",
        publishedAt: new Date(Date.now() - 10800000),
        views: 15600,
        comments: 234,
        likes: 789,
        shares: 156,
        tags: ["Bitcoin", "Institutional Investment", "Cryptocurrency"],
        marketSentiment: "bullish"
      }
    }
  ];

  const savedSearches = [
    { id: 1, name: "Breaking Market News", description: "Latest market-moving stories" },
    { id: 2, name: "Tech Earnings", description: "Technology sector earnings reports" },
    { id: 3, name: "Fed Policy Updates", description: "Federal Reserve policy changes" }
  ];

  // Load more articles (infinite scroll simulation)
  const loadMoreArticles = useCallback(() => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const newArticles = mockArticles?.map(article => ({
        ...article,
        id: article?.id + (page * 100),
        publishedAt: new Date(Date.now() - (page * 86400000))
      }));
      
      setArticles(prev => [...prev, ...newArticles]);
      setPage(prev => prev + 1);
      setLoading(false);
      
      if (page >= 3) {
        setHasMore(false);
      }
    }, 1000);
  }, [loading, hasMore, page]);

  // Initialize articles
  useEffect(() => {
    setArticles(mockArticles);
  }, []);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement?.scrollTop !== document.documentElement?.offsetHeight) return;
      loadMoreArticles();
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMoreArticles]);

  // Filter articles based on selected category and search
  const filteredArticles = articles?.filter(article => {
    const matchesCategory = selectedCategory === 'all' || 
      article?.category?.toLowerCase() === categories?.find(cat => cat?.id === selectedCategory)?.name?.toLowerCase();
    const matchesSearch = !searchQuery || 
      article?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      article?.excerpt?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSaveArticle = (articleId) => {
    console.log('Saving article:', articleId);
    // Implement save functionality
  };

  const handleShareArticle = (article) => {
    console.log('Sharing article:', article);
    // Implement share functionality
  };

  const handleStockClick = (stock) => {
    console.log('Stock clicked:', stock);
    // Navigate to market dashboard or stock detail
  };

  const handleExpertClick = (expert) => {
    console.log('Expert clicked:', expert);
    // Navigate to expert profile
  };

  const handleCommentaryClick = (commentary) => {
    console.log('Commentary clicked:', commentary);
    // Navigate to commentary detail
  };

  const handleTrendingArticleClick = (article) => {
    console.log('Trending article clicked:', article);
    // Navigate to article detail
  };

  const handleSaveSearch = () => {
    console.log('Saving current search');
    // Implement save search functionality
  };

  const handleLoadSearch = (search) => {
    console.log('Loading saved search:', search);
    // Implement load search functionality
  };

  const getGridColumns = () => {
    switch (viewMode) {
      case 'grid':
        return 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3';
      case 'list':
        return 'grid-cols-1';
      case 'compact':
        return 'grid-cols-1';
      default:
        return 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar 
          isCollapsed={isSidebarCollapsed} 
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
        />
        
        <main className={`flex-1 transition-all duration-300 ${
          isSidebarCollapsed ? 'ml-16' : 'ml-80'
        }`}>
          <CategoryHeader
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categories={categories}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
          
          <div className="flex">
            <FilterSidebar
              filters={filters}
              onFiltersChange={setFilters}
              isCollapsed={isFilterSidebarCollapsed}
              onToggle={() => setIsFilterSidebarCollapsed(!isFilterSidebarCollapsed)}
              savedSearches={savedSearches}
              onSaveSearch={handleSaveSearch}
              onLoadSearch={handleLoadSearch}
            />
            
            <div className={`flex-1 transition-all duration-300 ${
              isFilterSidebarCollapsed ? 'ml-12' : 'ml-80'
            }`}>
              <div className="container-fluid py-6">
                <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
                  {/* Main Content */}
                  <div className="xl:col-span-3">
                    {/* Results Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="text-xl font-headline font-bold text-foreground">
                          {selectedCategory === 'all' ? 'All Articles' : 
                           categories?.find(cat => cat?.id === selectedCategory)?.name}
                        </h2>
                        <p className="text-muted-foreground">
                          {filteredArticles?.length?.toLocaleString()} articles found
                          {searchQuery && ` for "${searchQuery}"`}
                        </p>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          iconName="Filter"
                          iconPosition="left"
                          iconSize={14}
                          onClick={() => setIsFilterSidebarCollapsed(!isFilterSidebarCollapsed)}
                        >
                          Filters
                        </Button>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          iconName="ArrowUpDown"
                          iconPosition="left"
                          iconSize={14}
                        >
                          Sort
                        </Button>
                      </div>
                    </div>
                    
                    {/* Articles Grid */}
                    <div className={`grid ${getGridColumns()} gap-6 mb-8`}>
                      {filteredArticles?.map((article) => (
                        <ArticleCard
                          key={article?.id}
                          article={article}
                          viewMode={viewMode}
                          onSave={handleSaveArticle}
                          onShare={handleShareArticle}
                        />
                      ))}
                    </div>
                    
                    {/* Load More */}
                    {hasMore && (
                      <div className="text-center">
                        <Button
                          variant="outline"
                          size="lg"
                          iconName={loading ? "Loader2" : "ChevronDown"}
                          iconPosition="left"
                          iconSize={16}
                          onClick={loadMoreArticles}
                          disabled={loading}
                          className={loading ? "animate-spin" : ""}
                        >
                          {loading ? 'Loading...' : 'Load More Articles'}
                        </Button>
                      </div>
                    )}
                    
                    {!hasMore && (
                      <div className="text-center py-8">
                        <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-4" />
                        <h3 className="font-headline font-semibold text-foreground mb-2">
                          You've reached the end
                        </h3>
                        <p className="text-muted-foreground">
                          You've seen all articles in this category
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {/* Sidebar Content */}
                  <div className="xl:col-span-1 space-y-6">
                    <TrendingSection
                      trendingArticles={trendingArticles}
                      onArticleClick={handleTrendingArticleClick}
                    />
                    
                    <MarketDataWidget
                      onStockClick={handleStockClick}
                    />
                    
                    <ExpertCommentary
                      experts={experts}
                      onExpertClick={handleExpertClick}
                      onCommentaryClick={handleCommentaryClick}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CategoryLandingPages;