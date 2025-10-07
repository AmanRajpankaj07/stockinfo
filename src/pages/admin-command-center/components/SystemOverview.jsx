import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SystemOverview = () => {
  const [systemStatus, setSystemStatus] = useState({
    overall: 'operational',
    lastUpdate: new Date()?.toLocaleString()
  });

  const [realtimeMetrics, setRealtimeMetrics] = useState({
    activeUsers: 2847,
    contentViews: 15420,
    apiCalls: 8934,
    serverLoad: 67
  });

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setRealtimeMetrics(prev => ({
        activeUsers: prev?.activeUsers + Math.floor(Math.random() * 20) - 10,
        contentViews: prev?.contentViews + Math.floor(Math.random() * 100),
        apiCalls: prev?.apiCalls + Math.floor(Math.random() * 50),
        serverLoad: Math.max(30, Math.min(90, prev?.serverLoad + Math.floor(Math.random() * 10) - 5))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const systemServices = [
    {
      name: 'Content Management System',
      status: 'operational',
      uptime: '99.9%',
      lastCheck: '2 min ago',
      icon: 'FileText'
    },
    {
      name: 'Real-time Market Data',
      status: 'operational',
      uptime: '99.8%',
      lastCheck: '1 min ago',
      icon: 'TrendingUp'
    },
    {
      name: 'User Authentication',
      status: 'operational',
      uptime: '100%',
      lastCheck: '30 sec ago',
      icon: 'Shield'
    },
    {
      name: 'Newsletter Service',
      status: 'maintenance',
      uptime: '98.5%',
      lastCheck: '5 min ago',
      icon: 'Mail'
    },
    {
      name: 'Video Streaming',
      status: 'operational',
      uptime: '99.7%',
      lastCheck: '1 min ago',
      icon: 'Play'
    },
    {
      name: 'Push Notifications',
      status: 'degraded',
      uptime: '97.2%',
      lastCheck: '3 min ago',
      icon: 'Bell'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'content',
      message: "New breaking news article published: \'Fed Signals Rate Cut'",
      timestamp: '2 minutes ago',
      icon: 'Zap',
      color: 'text-accent'
    },
    {
      id: 2,
      type: 'system',
      message: 'Newsletter service maintenance completed successfully',
      timestamp: '15 minutes ago',
      icon: 'CheckCircle',
      color: 'text-success'
    },
    {
      id: 3,
      type: 'user',
      message: '127 new user registrations in the last hour',
      timestamp: '1 hour ago',
      icon: 'UserPlus',
      color: 'text-primary'
    },
    {
      id: 4,
      type: 'alert',
      message: 'High server load detected on content delivery network',
      timestamp: '2 hours ago',
      icon: 'AlertTriangle',
      color: 'text-warning'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return 'text-success bg-success/10 border-success/20';
      case 'degraded': return 'text-warning bg-warning/10 border-warning/20';
      case 'maintenance': return 'text-primary bg-primary/10 border-primary/20';
      case 'outage': return 'text-error bg-error/10 border-error/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'operational': return 'CheckCircle';
      case 'degraded': return 'AlertTriangle';
      case 'maintenance': return 'Settings';
      case 'outage': return 'XCircle';
      default: return 'Circle';
    }
  };

  return (
    <div className="space-y-6">
      {/* System Status Header */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Activity" size={20} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">System Overview</h2>
              <p className="text-sm text-muted-foreground">Real-time system health and performance</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full pulse-gentle"></div>
              <span className="text-sm font-medium text-success">All Systems Operational</span>
            </div>
            <Button variant="outline" size="sm" iconName="RefreshCw">
              Refresh
            </Button>
          </div>
        </div>

        {/* Real-time Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Users" size={20} className="text-primary" />
              <div>
                <div className="text-2xl font-bold text-foreground">{realtimeMetrics?.activeUsers?.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Eye" size={20} className="text-accent" />
              <div>
                <div className="text-2xl font-bold text-foreground">{realtimeMetrics?.contentViews?.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Content Views</div>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Zap" size={20} className="text-secondary" />
              <div>
                <div className="text-2xl font-bold text-foreground">{realtimeMetrics?.apiCalls?.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">API Calls/min</div>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Server" size={20} className="text-warning" />
              <div>
                <div className="text-2xl font-bold text-foreground">{realtimeMetrics?.serverLoad}%</div>
                <div className="text-sm text-muted-foreground">Server Load</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Services */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">System Services</h3>
          <div className="space-y-4">
            {systemServices?.map((service, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name={service?.icon} size={18} className="text-muted-foreground" />
                  <div>
                    <div className="font-medium text-foreground">{service?.name}</div>
                    <div className="text-sm text-muted-foreground">Uptime: {service?.uptime}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-xs text-muted-foreground">{service?.lastCheck}</span>
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name={getStatusIcon(service?.status)} 
                      size={16} 
                      className={service?.status === 'operational' ? 'text-success' : 
                                service?.status === 'degraded' ? 'text-warning' :
                                service?.status === 'maintenance' ? 'text-primary' : 'text-error'}
                    />
                    <span className={`text-xs px-2 py-1 rounded-full border capitalize ${getStatusColor(service?.status)}`}>
                      {service?.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
            <Button variant="ghost" size="sm" iconName="ExternalLink">
              View All
            </Button>
          </div>
          <div className="space-y-4">
            {recentActivities?.map((activity) => (
              <div key={activity?.id} className="flex items-start space-x-3 p-3 hover:bg-muted/30 rounded-lg transition-colors duration-200">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-muted ${activity?.color}`}>
                  <Icon name={activity?.icon} size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{activity?.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity?.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Quick Actions */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="h-20 flex-col space-y-2">
            <Icon name="Database" size={20} />
            <span>Backup System</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col space-y-2">
            <Icon name="Shield" size={20} />
            <span>Security Scan</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col space-y-2">
            <Icon name="BarChart3" size={20} />
            <span>Generate Report</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col space-y-2">
            <Icon name="Settings" size={20} />
            <span>System Settings</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SystemOverview;