import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const NewsGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const categories = ['All', 'Markets', 'Technology', 'Business', 'Economy', 'Crypto', 'Energy'];

  const newsArticles = [
    {
      id: 1,
      title: "Bitcoin Surges Past $45,000 as Institutional Adoption Accelerates",
      summary: "Major corporations announce Bitcoin treasury allocations while ETF inflows reach record highs, signaling mainstream acceptance.",
      category: "Crypto",
      author: "Jennifer Walsh",
      publishedAt: "2025-09-22T17:30:00Z",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=600&q=80",
      isBreaking: true,
      isPremium: false,
      views: "12.5K",
      comments: 89
    },
    {
      id: 2,
      title: "AI Revolution Drives Cloud Computing Stocks to New Heights",
      summary: "Amazon Web Services and Microsoft Azure report unprecedented growth as enterprises rush to implement AI solutions.",
      category: "Technology",
      author: "Marcus Thompson",
      publishedAt: "2025-09-22T16:45:00Z",
      readTime: "5 min read",
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600",
      isBreaking: false,
      isPremium: true,
      views: "8.7K",
      comments: 156
    },
    {
      id: 3,
      title: "Global Supply Chain Disruptions Impact Manufacturing Sector",
      summary: "Port strikes and geopolitical tensions create bottlenecks, forcing companies to reassess logistics strategies.",
      category: "Business",
      author: "Elena Rodriguez",
      publishedAt: "2025-09-22T15:20:00Z",
      readTime: "4 min read",
      image: "https://images.pixabay.com/photo/2021-08-04/13/06/software-developer-6521720_1280.jpg",
      isBreaking: false,
      isPremium: false,
      views: "15.2K",
      comments: 203
    },
    {
      id: 4,
      title: "Federal Reserve Minutes Reveal Split on Interest Rate Policy",
      summary: "Internal debates emerge over timing of rate cuts as economic data shows mixed signals on inflation trends.",
      category: "Economy",
      author: "Robert Chen",
      publishedAt: "2025-09-22T14:15:00Z",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80",
      isBreaking: true,
      isPremium: true,
      views: "22.1K",
      comments: 445
    },
    {
      id: 5,
      title: "Renewable Energy Stocks Rally on Climate Policy Announcements",
      summary: "Solar and wind energy companies surge as governments unveil ambitious carbon neutrality targets and funding.",
      category: "Energy",
      author: "Sarah Kim",
      publishedAt: "2025-09-22T13:30:00Z",
      readTime: "4 min read",
      image: "https://images.pexels.com/photos/9875409/pexels-photo-9875409.jpeg?auto=compress&cs=tinysrgb&w=600",
      isBreaking: false,
      isPremium: false,
      views: "9.8K",
      comments: 127
    },
    {
      id: 6,
      title: "Merger Activity Heats Up as Companies Seek Growth Through Acquisition",
      summary: "Record M&A volumes expected as cash-rich corporations target strategic acquisitions in key growth sectors.",
      category: "Markets",
      author: "David Park",
      publishedAt: "2025-09-22T12:45:00Z",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=600&q=80",
      isBreaking: false,
      isPremium: true,
      views: "11.3K",
      comments: 78
    }
  ];

  const filteredArticles = selectedCategory === 'All' 
    ? newsArticles 
    : newsArticles?.filter(article => article?.category === selectedCategory);

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const published = new Date(timestamp);
    const diffInMinutes = Math.floor((now - published) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const handleArticleClick = (articleId) => {
    navigate('/article-detail-pages', { state: { articleId } });
  };

  const handleCategoryClick = (category) => {
    if (category === 'All') {
      setSelectedCategory('All');
    } else {
      navigate('/category-landing-pages', { state: { category } });
    }
  };

  return (
    <section className="py-16 bg-background">
      <div className="container-fluid">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-headline font-bold text-foreground mb-4">
              Latest Market News
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Stay informed with real-time updates on market movements, economic indicators, and business developments that matter to your portfolio.
            </p>
          </div>
          
          <div className="mt-6 lg:mt-0">
            <Button
              variant="outline"
              iconName="Rss"
              iconPosition="left"
              onClick={() => navigate('/category-landing-pages')}
            >
              View All Categories
            </Button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories?.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles?.map((article, index) => (
            <article
              key={article?.id}
              className={`group cursor-pointer card-hover ${
                index === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
              onClick={() => handleArticleClick(article?.id)}
            >
              <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                {/* Image Container */}
                <div className="relative overflow-hidden">
                  <Image
                    src={article?.image}
                    alt={article?.title}
                    className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                      index === 0 ? 'h-64 lg:h-80' : 'h-48'
                    }`}
                  />
                  
                  {/* Overlay Badges */}
                  <div className="absolute top-4 left-4 flex items-center space-x-2">
                    {article?.isBreaking && (
                      <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                        Breaking
                      </span>
                    )}
                    {article?.isPremium && (
                      <span className="bg-warning text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                        <Icon name="Crown" size={12} />
                        <span>Premium</span>
                      </span>
                    )}
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                      {article?.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta Information */}
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                    <span>By {article?.author}</span>
                    <span>•</span>
                    <span>{formatTimeAgo(article?.publishedAt)}</span>
                    <span>•</span>
                    <span>{article?.readTime}</span>
                  </div>

                  {/* Title */}
                  <h3 className={`font-headline font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-200 ${
                    index === 0 ? 'text-xl lg:text-2xl' : 'text-lg'
                  }`}>
                    {article?.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {article?.summary}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Icon name="Eye" size={16} />
                        <span>{article?.views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="MessageCircle" size={16} />
                        <span>{article?.comments}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Bookmark"
                        iconSize={16}
                        className="text-muted-foreground hover:text-foreground"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Share2"
                        iconSize={16}
                        className="text-muted-foreground hover:text-foreground"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            iconName="ArrowDown"
            iconPosition="right"
            onClick={() => navigate('/category-landing-pages')}
          >
            Load More Stories
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NewsGrid;