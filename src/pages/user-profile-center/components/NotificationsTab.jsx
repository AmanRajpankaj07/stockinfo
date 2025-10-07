import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationsTab = ({ notifications, preferences, onUpdatePreferences, onMarkAsRead, onDeleteNotification }) => {
  const [activeSection, setActiveSection] = useState('notifications');

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  const handlePreferenceChange = (category, type, value) => {
    const updatedPreferences = {
      ...preferences,
      [category]: {
        ...preferences?.[category],
        [type]: value
      }
    };
    onUpdatePreferences(updatedPreferences);
  };

  return (
    <div className="space-y-6">
      {/* Section Navigation */}
      <div className="flex gap-2">
        <button
          onClick={() => setActiveSection('notifications')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeSection === 'notifications'
              ? 'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:text-foreground'
          }`}
        >
          Notifications ({unreadCount})
        </button>
        <button
          onClick={() => setActiveSection('preferences')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeSection === 'preferences' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:text-foreground'
          }`}
        >
          Preferences
        </button>
      </div>
      {activeSection === 'notifications' && (
        <div className="space-y-4">
          {/* Notifications Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Recent Notifications</h2>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" iconName="CheckCheck">
                Mark All Read
              </Button>
              <Button variant="ghost" size="sm" iconName="Trash2">
                Clear All
              </Button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="space-y-3">
            {notifications?.map((notification) => (
              <div
                key={notification?.id}
                className={`bg-card border rounded-lg p-4 transition-all duration-200 ${
                  !notification?.read 
                    ? 'border-primary/30 bg-primary/5' :'border-border hover:bg-muted/30'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    notification?.type === 'market' ? 'bg-success/10' :
                    notification?.type === 'news' ? 'bg-primary/10' :
                    notification?.type === 'portfolio' ? 'bg-accent/10' :
                    notification?.type === 'alert' ? 'bg-warning/10' : 'bg-muted'
                  }`}>
                    <Icon 
                      name={
                        notification?.type === 'market' ? 'TrendingUp' :
                        notification?.type === 'news' ? 'FileText' :
                        notification?.type === 'portfolio' ? 'PieChart' :
                        notification?.type === 'alert' ? 'AlertTriangle' : 'Bell'
                      } 
                      size={20} 
                      className={
                        notification?.type === 'market' ? 'text-success' :
                        notification?.type === 'news' ? 'text-primary' :
                        notification?.type === 'portfolio' ? 'text-accent' :
                        notification?.type === 'alert' ? 'text-warning' : 'text-muted-foreground'
                      }
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{notification?.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{notification?.message}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span>{notification?.timestamp}</span>
                          <span className={`px-2 py-1 rounded-full ${
                            notification?.type === 'market' ? 'bg-success/10 text-success' :
                            notification?.type === 'news' ? 'bg-primary/10 text-primary' :
                            notification?.type === 'portfolio' ? 'bg-accent/10 text-accent' :
                            notification?.type === 'alert' ? 'bg-warning/10 text-warning' : 'bg-muted text-muted-foreground'
                          }`}>
                            {notification?.type}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {!notification?.read && (
                          <button
                            onClick={() => onMarkAsRead(notification?.id)}
                            className="text-muted-foreground hover:text-primary transition-colors duration-200"
                          >
                            <Icon name="Check" size={16} />
                          </button>
                        )}
                        <button
                          onClick={() => onDeleteNotification(notification?.id)}
                          className="text-muted-foreground hover:text-error transition-colors duration-200"
                        >
                          <Icon name="X" size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {notifications?.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Bell" size={32} className="text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">No notifications</h3>
              <p className="text-muted-foreground">You're all caught up!</p>
            </div>
          )}
        </div>
      )}
      {activeSection === 'preferences' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Notification Preferences</h2>
            <p className="text-sm text-muted-foreground">Choose what notifications you want to receive</p>
          </div>

          {/* Market Alerts */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <Icon name="TrendingUp" size={20} className="text-success" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Market Alerts</h3>
                <p className="text-sm text-muted-foreground">Price movements and market updates</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">Push notifications</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences?.market?.push}
                    onChange={(e) => handlePreferenceChange('market', 'push', e?.target?.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">Email notifications</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences?.market?.email}
                    onChange={(e) => handlePreferenceChange('market', 'email', e?.target?.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">SMS notifications</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences?.market?.sms}
                    onChange={(e) => handlePreferenceChange('market', 'sms', e?.target?.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* News Updates */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="FileText" size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">News Updates</h3>
                <p className="text-sm text-muted-foreground">Breaking news and article recommendations</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">Breaking news alerts</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences?.news?.breaking}
                    onChange={(e) => handlePreferenceChange('news', 'breaking', e?.target?.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">Daily digest</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences?.news?.digest}
                    onChange={(e) => handlePreferenceChange('news', 'digest', e?.target?.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">Weekly summary</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences?.news?.weekly}
                    onChange={(e) => handlePreferenceChange('news', 'weekly', e?.target?.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Portfolio Updates */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon name="PieChart" size={20} className="text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Portfolio Updates</h3>
                <p className="text-sm text-muted-foreground">Performance and holding changes</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">Performance alerts</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences?.portfolio?.performance}
                    onChange={(e) => handlePreferenceChange('portfolio', 'performance', e?.target?.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">Dividend notifications</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences?.portfolio?.dividends}
                    onChange={(e) => handlePreferenceChange('portfolio', 'dividends', e?.target?.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationsTab;