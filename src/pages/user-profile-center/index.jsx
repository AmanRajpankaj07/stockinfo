import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ProfileHeader from './components/ProfileHeader';
import NavigationTabs from './components/NavigationTabs';
import OverviewTab from './components/OverviewTab';
import ReadingListsTab from './components/ReadingListsTab';
import PortfolioTab from './components/PortfolioTab';
import NotificationsTab from './components/NotificationsTab';
import SubscriptionsTab from './components/SubscriptionsTab';
import PrivacyTab from './components/PrivacyTab';

const UserProfileCenter = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState({
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    bio: "Financial analyst and investment enthusiast. Passionate about market trends and economic insights.",
    isPremium: true,
    stats: {
      articlesRead: 247,
      savedArticles: 34,
      readingStreak: 12
    },
    weeklyStats: {
      articles: 18,
      readingTime: 4.2
    },
    portfolioValue: 125750,
    activeAlerts: 8
  });

  const [recentActivity] = useState([
    {
      id: 1,
      type: 'read',
      title: 'Fed Signals Potential Rate Cut in Q2 2025',
      timestamp: '2 hours ago'
    },
    {
      id: 2,
      type: 'save',
      title: 'Tech Stocks Rally on AI Breakthrough News',
      timestamp: '4 hours ago'
    },
    {
      id: 3,
      type: 'share',
      title: 'Cryptocurrency Market Shows Signs of Recovery',
      timestamp: '6 hours ago'
    },
    {
      id: 4,
      type: 'read',
      title: 'Global Supply Chain Disruptions Continue',
      timestamp: '1 day ago'
    }
  ]);

  const [achievements] = useState([
    {
      id: 1,
      title: 'Speed Reader',
      description: 'Read 100 articles in a month',
      icon: 'Zap',
      unlocked: true
    },
    {
      id: 2,
      title: 'Market Watcher',
      description: 'Check portfolio daily for 30 days',
      icon: 'Eye',
      unlocked: true
    },
    {
      id: 3,
      title: 'Social Butterfly',
      description: 'Share 50 articles',
      icon: 'Share2',
      unlocked: false
    },
    {
      id: 4,
      title: 'Premium Member',
      description: 'Subscribe to premium plan',
      icon: 'Crown',
      unlocked: true
    }
  ]);

  const [readingLists, setReadingLists] = useState([
    { id: 'tech', name: 'Technology', articleCount: 12 },
    { id: 'markets', name: 'Market Analysis', articleCount: 8 },
    { id: 'crypto', name: 'Cryptocurrency', articleCount: 5 }
  ]);

  const [savedArticles] = useState([
    {
      id: 1,
      title: 'The Future of Artificial Intelligence in Finance',
      excerpt: 'Exploring how AI is revolutionizing financial services and investment strategies.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop',
      category: 'Technology',
      readTime: 8,
      author: {
        name: 'Dr. Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
      },
      listId: 'tech'
    },
    {
      id: 2,
      title: 'Federal Reserve Policy Impact on Stock Markets',
      excerpt: 'Analysis of how recent Fed decisions are shaping market sentiment and investor behavior.',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop',
      category: 'Markets',
      readTime: 6,
      author: {
        name: 'Jennifer Walsh',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face'
      },
      listId: 'markets'
    },
    {
      id: 3,
      title: 'Bitcoin ETF Approval: What It Means for Crypto',
      excerpt: 'Breaking down the implications of Bitcoin ETF approval for the cryptocurrency market.',
      image: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=400&h=250&fit=crop',
      category: 'Cryptocurrency',
      readTime: 5,
      author: {
        name: 'Alex Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
      },
      listId: 'crypto'
    }
  ]);

  const [portfolio] = useState({
    holdings: [
      {
        symbol: 'AAPL',
        name: 'Apple Inc.',
        shares: 50,
        currentPrice: 185.25,
        value: 9262.50,
        gainLoss: 1250.00,
        gainLossPercent: 15.6
      },
      {
        symbol: 'MSFT',
        name: 'Microsoft Corp.',
        shares: 30,
        currentPrice: 378.90,
        value: 11367.00,
        gainLoss: -450.00,
        gainLossPercent: -3.8
      },
      {
        symbol: 'GOOGL',
        name: 'Alphabet Inc.',
        shares: 25,
        currentPrice: 142.80,
        value: 3570.00,
        gainLoss: 320.00,
        gainLossPercent: 9.9
      },
      {
        symbol: 'TSLA',
        name: 'Tesla Inc.',
        shares: 15,
        currentPrice: 248.50,
        value: 3727.50,
        gainLoss: -180.00,
        gainLossPercent: -4.6
      }
    ]
  });

  const [watchlist, setWatchlist] = useState([
    {
      symbol: 'NVDA',
      name: 'NVIDIA Corporation',
      price: 875.30,
      change: 12.45,
      changePercent: 1.44
    },
    {
      symbol: 'AMD',
      name: 'Advanced Micro Devices',
      price: 142.80,
      change: -2.15,
      changePercent: -1.48
    },
    {
      symbol: 'META',
      name: 'Meta Platforms Inc.',
      price: 485.20,
      change: 8.90,
      changePercent: 1.87
    }
  ]);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'market',
      title: 'AAPL Price Alert',
      message: 'Apple stock has increased by 5% in the last hour',
      timestamp: '10 minutes ago',
      read: false
    },
    {
      id: 2,
      type: 'news',
      title: 'Breaking News',
      message: 'Fed announces emergency rate decision meeting',
      timestamp: '1 hour ago',
      read: false
    },
    {
      id: 3,
      type: 'portfolio',
      title: 'Portfolio Update',
      message: 'Your portfolio gained $1,250 today',
      timestamp: '2 hours ago',
      read: true
    },
    {
      id: 4,
      type: 'alert',
      title: 'Earnings Alert',
      message: 'Microsoft earnings report released',
      timestamp: '4 hours ago',
      read: true
    }
  ]);

  const [preferences] = useState({
    market: {
      push: true,
      email: true,
      sms: false
    },
    news: {
      breaking: true,
      digest: true,
      weekly: false
    },
    portfolio: {
      performance: true,
      dividends: true
    }
  });

  const [subscriptions] = useState({
    currentPlan: 'premium',
    status: 'active',
    nextBilling: 'March 15, 2025',
    amount: 19.99,
    cycle: 'month'
  });

  const [newsletters, setNewsletters] = useState([
    {
      id: 1,
      name: 'Market Morning Brief',
      description: 'Daily market overview and key news',
      category: 'market',
      frequency: 'Daily',
      subscribers: '125K',
      subscribed: true
    },
    {
      id: 2,
      name: 'Weekly Market Analysis',
      description: 'In-depth weekly market analysis and trends',
      category: 'analysis',
      frequency: 'Weekly',
      subscribers: '89K',
      subscribed: true
    },
    {
      id: 3,
      name: 'Breaking News Alerts',
      description: 'Instant alerts for major market-moving news',
      category: 'news',
      frequency: 'As needed',
      subscribers: '156K',
      subscribed: false
    },
    {
      id: 4,
      name: 'Crypto Insights',
      description: 'Cryptocurrency market updates and analysis',
      category: 'crypto',
      frequency: 'Bi-weekly',
      subscribers: '67K',
      subscribed: false
    }
  ]);

  const [privacySettings] = useState({
    profile: {
      visibility: 'public',
      showActivity: true,
      showPortfolio: false
    },
    data: {
      analytics: true,
      recommendations: true,
      thirdParty: false,
      retention: '90'
    }
  });

  // Mock credentials for authentication
  const mockCredentials = {
    email: "sarah.johnson@email.com",
    password: "SecurePass123!",
    twoFactorCode: "123456"
  };

  const handleEditProfile = (updatedUser) => {
    setUser(updatedUser);
  };

  const handleUploadPhoto = () => {
    // Mock photo upload functionality
    console.log('Photo upload triggered');
  };

  const handleCreateList = (name) => {
    const newList = {
      id: name?.toLowerCase()?.replace(/\s+/g, '-'),
      name,
      articleCount: 0
    };
    setReadingLists([...readingLists, newList]);
  };

  const handleDeleteList = (listId) => {
    setReadingLists(readingLists?.filter(list => list?.id !== listId));
  };

  const handleAddStock = (symbol) => {
    // Mock add stock to watchlist
    const newStock = {
      symbol,
      name: `${symbol} Corporation`,
      price: (Math.random() * 500 + 50)?.toFixed(2),
      change: (Math.random() * 20 - 10)?.toFixed(2),
      changePercent: (Math.random() * 4 - 2)?.toFixed(2)
    };
    setWatchlist([...watchlist, newStock]);
  };

  const handleRemoveStock = (symbol) => {
    setWatchlist(watchlist?.filter(stock => stock?.symbol !== symbol));
  };

  const handleMarkAsRead = (notificationId) => {
    setNotifications(notifications?.map(n => 
      n?.id === notificationId ? { ...n, read: true } : n
    ));
  };

  const handleDeleteNotification = (notificationId) => {
    setNotifications(notifications?.filter(n => n?.id !== notificationId));
  };

  const handleUpdatePreferences = (newPreferences) => {
    console.log('Preferences updated:', newPreferences);
  };

  const handleSubscribe = (newsletterId) => {
    setNewsletters(newsletters?.map(n => 
      n?.id === newsletterId ? { ...n, subscribed: true } : n
    ));
  };

  const handleUnsubscribe = (newsletterId) => {
    setNewsletters(newsletters?.map(n => 
      n?.id === newsletterId ? { ...n, subscribed: false } : n
    ));
  };

  const handleUpgrade = (planId) => {
    console.log('Upgrading to plan:', planId);
  };

  const handleUpdateSettings = (newSettings) => {
    console.log('Privacy settings updated:', newSettings);
  };

  const handleExportData = () => {
    console.log('Exporting user data...');
  };

  const handleDeleteAccount = () => {
    console.log('Account deletion requested');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <OverviewTab
            user={user}
            recentActivity={recentActivity}
            achievements={achievements}
          />
        );
      case 'reading':
        return (
          <ReadingListsTab
            readingLists={readingLists}
            savedArticles={savedArticles}
            onCreateList={handleCreateList}
            onDeleteList={handleDeleteList}
          />
        );
      case 'portfolio':
        return (
          <PortfolioTab
            portfolio={portfolio}
            watchlist={watchlist}
            onAddStock={handleAddStock}
            onRemoveStock={handleRemoveStock}
          />
        );
      case 'notifications':
        return (
          <NotificationsTab
            notifications={notifications}
            preferences={preferences}
            onUpdatePreferences={handleUpdatePreferences}
            onMarkAsRead={handleMarkAsRead}
            onDeleteNotification={handleDeleteNotification}
          />
        );
      case 'subscriptions':
        return (
          <SubscriptionsTab
            subscriptions={subscriptions}
            newsletters={newsletters}
            onSubscribe={handleSubscribe}
            onUnsubscribe={handleUnsubscribe}
            onUpgrade={handleUpgrade}
          />
        );
      case 'privacy':
        return (
          <PrivacyTab
            privacySettings={privacySettings}
            onUpdateSettings={handleUpdateSettings}
            onExportData={handleExportData}
            onDeleteAccount={handleDeleteAccount}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>User Profile Center - CNBC News Hub</title>
        <meta name="description" content="Manage your profile, reading lists, portfolio, notifications, and privacy settings on CNBC News Hub." />
        <meta name="keywords" content="user profile, settings, portfolio, notifications, privacy, CNBC" />
      </Helmet>

      <Header />

      <main className="pt-16">
        <div className="container-fluid max-w-7xl mx-auto py-8 space-y-6">
          {/* Profile Header */}
          <ProfileHeader
            user={user}
            onEditProfile={handleEditProfile}
            onUploadPhoto={handleUploadPhoto}
          />

          {/* Navigation Tabs */}
          <NavigationTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {/* Tab Content */}
          <div className="min-h-[600px]">
            {renderTabContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserProfileCenter;