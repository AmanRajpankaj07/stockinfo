import React from 'react';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const OverviewTab = ({ user, recentActivity, achievements }) => {
  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Articles This Week</p>
              <p className="text-2xl font-bold text-foreground">{user?.weeklyStats?.articles}</p>
            </div>
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="FileText" size={20} className="text-primary" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1">
            <Icon name="TrendingUp" size={14} className="text-success" />
            <span className="text-xs text-success">+12% from last week</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Reading Time</p>
              <p className="text-2xl font-bold text-foreground">{user?.weeklyStats?.readingTime}h</p>
            </div>
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="Clock" size={20} className="text-accent" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1">
            <Icon name="TrendingUp" size={14} className="text-success" />
            <span className="text-xs text-success">+8% from last week</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Portfolio Value</p>
              <p className="text-2xl font-bold text-foreground">${user?.portfolioValue?.toLocaleString()}</p>
            </div>
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="DollarSign" size={20} className="text-success" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1">
            <Icon name="TrendingUp" size={14} className="text-success" />
            <span className="text-xs text-success">+2.4% today</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Alerts Active</p>
              <p className="text-2xl font-bold text-foreground">{user?.activeAlerts}</p>
            </div>
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="Bell" size={20} className="text-warning" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1">
            <Icon name="Activity" size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">3 triggered today</span>
          </div>
        </div>
      </div>
      {/* Recent Activity & Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
            <Button variant="ghost" size="sm" iconName="ExternalLink">
              View All
            </Button>
          </div>
          <div className="space-y-4">
            {recentActivity?.map((activity) => (
              <div key={activity?.id} className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  activity?.type === 'read' ? 'bg-primary/10' :
                  activity?.type === 'save' ? 'bg-accent/10' :
                  activity?.type === 'share' ? 'bg-success/10' : 'bg-muted'
                }`}>
                  <Icon 
                    name={
                      activity?.type === 'read' ? 'Eye' :
                      activity?.type === 'save' ? 'Bookmark' :
                      activity?.type === 'share' ? 'Share2' : 'Activity'
                    } 
                    size={16} 
                    className={
                      activity?.type === 'read' ? 'text-primary' :
                      activity?.type === 'save' ? 'text-accent' :
                      activity?.type === 'share' ? 'text-success' : 'text-muted-foreground'
                    }
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground font-medium truncate">{activity?.title}</p>
                  <p className="text-xs text-muted-foreground">{activity?.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Achievements</h3>
            <Button variant="ghost" size="sm" iconName="Award">
              View All
            </Button>
          </div>
          <div className="space-y-4">
            {achievements?.map((achievement) => (
              <div key={achievement?.id} className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  achievement?.unlocked ? 'bg-gradient-accent' : 'bg-muted'
                }`}>
                  <Icon 
                    name={achievement?.icon} 
                    size={20} 
                    color={achievement?.unlocked ? 'white' : 'currentColor'}
                  />
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${
                    achievement?.unlocked ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {achievement?.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{achievement?.description}</p>
                </div>
                {achievement?.unlocked && (
                  <div className="text-xs bg-success/10 text-success px-2 py-1 rounded-full">
                    Unlocked
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Quick Actions */}
      <div className="bg-gradient-primary rounded-lg p-6 text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-1">Upgrade to Premium</h3>
            <p className="text-sm opacity-90">
              Get unlimited access to exclusive content, advanced analytics, and personalized insights.
            </p>
          </div>
          <Button 
            variant="secondary" 
            iconName="Crown" 
            iconPosition="left"
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
          >
            Upgrade Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;