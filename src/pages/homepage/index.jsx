import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import LiveMarketTicker from './components/LiveMarketTicker';
import NewsGrid from './components/NewsGrid';
import MarketOverview from './components/MarketOverview';
import TrendingTopics from './components/TrendingTopics';
import NewsletterSignup from './components/NewsletterSignup';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header />
      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section */}
        <HeroSection />
        
        {/* Live Market Ticker */}
        <LiveMarketTicker />
        
        {/* Market Overview */}
        <MarketOverview />
        
        {/* News Grid */}
        <NewsGrid />
        
        {/* Trending Topics */}
        <TrendingTopics />
        
        {/* Newsletter Signup */}
        <NewsletterSignup />
      </main>
      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container-fluid">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Column */}
            <div className="md:col-span-1">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">C</span>
                </div>
                <div>
                  <h3 className="font-headline font-bold text-foreground">CNBC News Hub</h3>
                  <p className="text-xs text-muted-foreground font-mono">Financial Intelligence</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Your trusted source for real-time market data, breaking financial news, and expert analysis.
              </p>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <div className="w-2 h-2 bg-success rounded-full pulse-gentle"></div>
                <span>Live Market Data</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/market-dashboard" className="hover:text-foreground transition-colors">Market Dashboard</a></li>
                <li><a href="/category-landing-pages" className="hover:text-foreground transition-colors">Categories</a></li>
                <li><a href="/article-detail-pages" className="hover:text-foreground transition-colors">Latest Articles</a></li>
                <li><a href="/user-profile-center" className="hover:text-foreground transition-colors">My Profile</a></li>
              </ul>
            </div>

            {/* Market Data */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Market Data</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>S&P 500: <span className="text-success">+0.29%</span></li>
                <li>NASDAQ: <span className="text-success">+0.68%</span></li>
                <li>Dow Jones: <span className="text-error">-0.13%</span></li>
                <li>Russell 2000: <span className="text-success">+1.18%</span></li>
              </ul>
            </div>

            {/* Contact & Legal */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Advertise</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} CNBC News Hub. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className="text-xs text-muted-foreground">Market data delayed by 15 minutes</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span className="text-xs text-success font-medium">Markets Open</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;