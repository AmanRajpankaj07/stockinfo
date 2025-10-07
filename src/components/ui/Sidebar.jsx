import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggle }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [marketData, setMarketData] = useState([
    { symbol: 'SPY', price: '428.50', change: '+2.15', changePercent: '+0.50%', trend: 'up' },
    { symbol: 'QQQ', price: '365.20', change: '-1.80', changePercent: '-0.49%', trend: 'down' },
    { symbol: 'DIA', price: '342.75', change: '+0.95', changePercent: '+0.28%', trend: 'up' }
  ]);
  
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    { 
      name: 'Dashboard', 
      path: '/homepage', 
      icon: 'LayoutDashboard',
      description: 'Market overview & news'
    },
    { 
      name: 'Markets', 
      path: '/market-dashboard', 
      icon: 'TrendingUp',
      description: 'Live market data'
    },
    { 
      name: 'Categories', 
      path: '/category-landing-pages', 
      icon: 'Grid3X3',
      description: 'Browse by topic'
    },
    { 
      name: 'Articles', 
      path: '/article-detail-pages', 
      icon: 'FileText',
      description: 'Latest analysis'
    },
    { 
      name: 'Profile', 
      path: '/user-profile-center', 
      icon: 'User',
      description: 'Account settings'
    }
  ];

  const quickActions = [
    { name: 'Watchlist', icon: 'Star', count: 12 },
    { name: 'Alerts', icon: 'Bell', count: 3 },
    { name: 'Saved', icon: 'Bookmark', count: 8 }
  ];

  const adminItems = [
    { 
      name: 'Admin Center', 
      path: '/admin-command-center', 
      icon: 'Settings',
      description: 'System management'
    }
  ];

  useEffect(() => {
    // Simulate real-time market data updates
    const interval = setInterval(() => {
      setMarketData(prev => prev?.map(item => ({
        ...item,
        price: (parseFloat(item?.price) + (Math.random() - 0.5) * 2)?.toFixed(2),
        change: ((Math.random() - 0.5) * 4)?.toFixed(2),
        changePercent: ((Math.random() - 0.5) * 2)?.toFixed(2) + '%',
        trend: Math.random() > 0.5 ? 'up' : 'down'
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const sidebarWidth = isCollapsed ? 'w-16' : 'w-80';
  const shouldShowContent = !isCollapsed || isHovered;

  return (
    <aside 
      className={`fixed left-0 top-16 bottom-0 ${sidebarWidth} bg-card border-r border-border transition-all duration-300 ease-out z-40 overflow-hidden hover:shadow-lg`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-col h-full">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            {shouldShowContent && (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full pulse-gentle"></div>
                <span className="text-sm font-medium text-success font-mono">LIVE MARKETS</span>
              </div>
            )}
            {onToggle && (
              <Button
                variant="ghost"
                size="sm"
                iconName={isCollapsed ? "ChevronRight" : "ChevronLeft"}
                iconSize={16}
                onClick={onToggle}
                className="text-muted-foreground hover:text-foreground"
              />
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {/* Primary Navigation */}
          <div className="space-y-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 group ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
                title={isCollapsed ? item?.name : ''}
              >
                <Icon 
                  name={item?.icon} 
                  size={20} 
                  strokeWidth={2}
                  className="flex-shrink-0"
                />
                {shouldShowContent && (
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{item?.name}</div>
                    <div className="text-xs opacity-70 truncate">{item?.description}</div>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Quick Actions */}
          {shouldShowContent && (
            <div className="pt-6">
              <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Quick Actions
              </h3>
              <div className="space-y-1">
                {quickActions?.map((action) => (
                  <button
                    key={action?.name}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200"
                  >
                    <div className="flex items-center space-x-3">
                      <Icon name={action?.icon} size={18} strokeWidth={2} />
                      <span className="font-medium">{action?.name}</span>
                    </div>
                    <span className="text-xs bg-muted px-2 py-1 rounded-full">
                      {action?.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Market Data Widget */}
          {shouldShowContent && (
            <div className="pt-6">
              <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Market Pulse
              </h3>
              <div className="space-y-2">
                {marketData?.map((stock) => (
                  <div
                    key={stock?.symbol}
                    className="px-3 py-2 bg-muted/50 rounded-lg hover:bg-muted transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-semibold text-sm">{stock?.symbol}</span>
                      <div className="flex items-center space-x-1">
                        <Icon 
                          name={stock?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                          size={14} 
                          className={stock?.trend === 'up' ? 'text-success' : 'text-error'}
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="font-mono text-sm font-medium">${stock?.price}</span>
                      <div className="text-right">
                        <div className={`text-xs font-mono ${
                          stock?.trend === 'up' ? 'text-success' : 'text-error'
                        }`}>
                          {stock?.change}
                        </div>
                        <div className={`text-xs font-mono ${
                          stock?.trend === 'up' ? 'text-success' : 'text-error'
                        }`}>
                          {stock?.changePercent}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Admin Section */}
          <div className="pt-6 border-t border-border">
            {adminItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 ${
                  isActivePath(item?.path)
                    ? 'bg-secondary text-secondary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
                title={isCollapsed ? item?.name : ''}
              >
                <Icon 
                  name={item?.icon} 
                  size={20} 
                  strokeWidth={2}
                  className="flex-shrink-0"
                />
                {shouldShowContent && (
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{item?.name}</div>
                    <div className="text-xs opacity-70 truncate">{item?.description}</div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* Sidebar Footer */}
        {shouldShowContent && (
          <div className="p-4 border-t border-border">
            <div className="bg-gradient-accent rounded-lg p-3 text-white">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Zap" size={16} color="white" />
                <span className="text-sm font-semibold">Premium</span>
              </div>
              <p className="text-xs opacity-90 mb-3">
                Unlock advanced analytics and real-time alerts
              </p>
              <Button
                variant="secondary"
                size="sm"
                fullWidth
                className="bg-white/20 hover:bg-white/30 text-white border-white/30"
              >
                Upgrade Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;