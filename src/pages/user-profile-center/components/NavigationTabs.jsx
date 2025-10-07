import React from 'react';
import Icon from '../../../components/AppIcon';

const NavigationTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'reading', label: 'Reading Lists', icon: 'BookOpen' },
    { id: 'portfolio', label: 'Portfolio', icon: 'TrendingUp' },
    { id: 'notifications', label: 'Notifications', icon: 'Bell' },
    { id: 'subscriptions', label: 'Subscriptions', icon: 'Mail' },
    { id: 'privacy', label: 'Privacy', icon: 'Shield' }
  ];

  return (
    <div className="bg-card border border-border rounded-xl p-2 shadow-sm">
      <div className="flex flex-wrap gap-1">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => onTabChange(tab?.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === tab?.id
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <Icon 
              name={tab?.icon} 
              size={16} 
              strokeWidth={2}
            />
            <span className="hidden sm:inline">{tab?.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default NavigationTabs;