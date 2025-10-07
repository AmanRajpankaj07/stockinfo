import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const featuredStories = [
    {
      id: 1,
      title: "Federal Reserve Signals Potential Rate Cut as Inflation Cools",
      summary: "Markets rally as Fed Chair Powell hints at dovish policy shift in upcoming FOMC meeting, with core PCE showing encouraging trends.",
      category: "Markets",
      author: "Sarah Chen",
      publishedAt: "2025-09-22T17:45:00Z",
      readTime: "4 min read",
      image: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800",
      isBreaking: true,
      tags: ["Federal Reserve", "Interest Rates", "Inflation"]
    },
    {
      id: 2,
      title: "Tech Giants Report Strong Q3 Earnings Despite Economic Headwinds",
      summary: "Apple, Microsoft, and Google exceed analyst expectations, driving NASDAQ to new highs as AI investments show promising returns.",
      category: "Technology",
      author: "Michael Rodriguez",
      publishedAt: "2025-09-22T16:30:00Z",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
      isBreaking: false,
      tags: ["Earnings", "Tech Stocks", "AI"]
    },
    {
      id: 3,
      title: "Oil Prices Surge on Middle East Tensions and Supply Concerns",
      summary: "Brent crude jumps 4% as geopolitical risks escalate, while energy sector stocks lead market gains amid supply chain disruptions.",
      category: "Energy",
      author: "David Kim",
      publishedAt: "2025-09-22T15:15:00Z",
      readTime: "3 min read",
      image: "https://images.pixabay.com/photo/2016/11/27/21/42/stock-1863880_1280.jpg",
      isBreaking: true,
      tags: ["Oil", "Energy", "Geopolitics"]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredStories.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [featuredStories.length]);

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
  };

  const handleReadMore = (storyId) => {
    navigate('/article-detail-pages', { state: { articleId: storyId } });
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const published = new Date(timestamp);
    const diffInMinutes = Math.floor((now - published) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const currentStory = featuredStories[currentSlide];

  return (
    <section className="relative bg-gradient-to-br from-primary via-secondary to-primary/90 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="relative container-fluid py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div className="space-y-8">
            {/* Breaking News Badge */}
            {currentStory.isBreaking && (
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-2 bg-accent px-4 py-2 rounded-full">
                  <div className="w-2 h-2 bg-white rounded-full pulse-gentle"></div>
                  <span className="text-sm font-semibold uppercase tracking-wide">Breaking News</span>
                </div>
                <span className="text-sm opacity-80">{formatTimeAgo(currentStory.publishedAt)}</span>
              </div>
            )}

            {/* Category & Meta */}
            <div className="flex items-center space-x-4 text-sm">
              <span className="bg-white/20 px-3 py-1 rounded-full font-medium">
                {currentStory.category}
              </span>
              <span className="opacity-80">By {currentStory.author}</span>
              <span className="opacity-80">{currentStory.readTime}</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-headline font-bold leading-tight">
              {currentStory.title}
            </h1>

            {/* Summary */}
            <p className="text-lg lg:text-xl opacity-90 leading-relaxed max-w-2xl">
              {currentStory.summary}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {currentStory.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-white/10 border border-white/20 px-3 py-1 rounded-full text-sm hover:bg-white/20 transition-colors duration-200 cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="secondary"
                size="lg"
                iconName="ArrowRight"
                iconPosition="right"
                onClick={() => handleReadMore(currentStory.id)}
                className="bg-white text-primary hover:bg-white/90"
              >
                Read Full Story
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Share2"
                iconPosition="left"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Share Story
              </Button>
            </div>
          </div>

          {/* Image Side */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src={currentStory.image}
                alt={currentStory.title}
                className="w-full h-96 lg:h-[500px] object-cover transition-transform duration-700 hover:scale-105"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              
              {/* Live Indicator */}
              <div className="absolute top-4 right-4 flex items-center space-x-2 bg-black/50 backdrop-blur-sm px-3 py-2 rounded-full">
                <div className="w-2 h-2 bg-accent rounded-full pulse-gentle"></div>
                <span className="text-sm font-medium">LIVE</span>
              </div>
            </div>

            {/* Slide Navigation */}
            <div className="flex justify-center space-x-3 mt-6">
              {featuredStories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleSlideChange(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'bg-white scale-125' :'bg-white/40 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="absolute left-4 right-4 top-1/2 transform -translate-y-1/2 flex justify-between pointer-events-none lg:left-8 lg:right-8">
          <Button
            variant="ghost"
            size="icon"
            iconName="ChevronLeft"
            iconSize={24}
            onClick={() => handleSlideChange((currentSlide - 1 + featuredStories.length) % featuredStories.length)}
            className="pointer-events-auto bg-black/20 backdrop-blur-sm text-white hover:bg-black/40 border-white/20"
          />
          <Button
            variant="ghost"
            size="icon"
            iconName="ChevronRight"
            iconSize={24}
            onClick={() => handleSlideChange((currentSlide + 1) % featuredStories.length)}
            className="pointer-events-auto bg-black/20 backdrop-blur-sm text-white hover:bg-black/40 border-white/20"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;