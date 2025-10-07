import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const AnalyticsDashboard = () => {
  const [timeRange, setTimeRange] = useState('7d');

  const timeRangeOptions = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' }
  ];

  const pageViewsData = [
    { name: 'Mon', views: 12400, unique: 8900 },
    { name: 'Tue', views: 15600, unique: 11200 },
    { name: 'Wed', views: 18900, unique: 13400 },
    { name: 'Thu', views: 16700, unique: 12100 },
    { name: 'Fri', views: 21300, unique: 15800 },
    { name: 'Sat', views: 14200, unique: 10900 },
    { name: 'Sun', views: 13800, unique: 10200 }
  ];

  const contentPerformanceData = [
    { name: 'Articles', value: 45, color: '#1B365D' },
    { name: 'Videos', value: 30, color: '#2E5984' },
    { name: 'Newsletters', value: 15, color: '#FF6B35' },
    { name: 'Breaking News', value: 10, color: '#10B981' }
  ];

  const engagementData = [
    { name: 'Jan', engagement: 65 },
    { name: 'Feb', engagement: 72 },
    { name: 'Mar', engagement: 68 },
    { name: 'Apr', engagement: 78 },
    { name: 'May', engagement: 82 },
    { name: 'Jun', engagement: 85 },
    { name: 'Jul', engagement: 89 }
  ];

  const keyMetrics = [
    {
      title: 'Total Page Views',
      value: '2.4M',
      change: '+12.5%',
      trend: 'up',
      icon: 'Eye'
    },
    {
      title: 'Unique Visitors',
      value: '847K',
      change: '+8.3%',
      trend: 'up',
      icon: 'Users'
    },
    {
      title: 'Avg. Session Duration',
      value: '4m 32s',
      change: '+15.2%',
      trend: 'up',
      icon: 'Clock'
    },
    {
      title: 'Bounce Rate',
      value: '32.1%',
      change: '-5.7%',
      trend: 'down',
      icon: 'TrendingDown'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="BarChart3" size={20} className="text-accent" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Analytics Dashboard</h2>
              <p className="text-sm text-muted-foreground">Content performance and user insights</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Select
              options={timeRangeOptions}
              value={timeRange}
              onChange={setTimeRange}
              className="w-40"
            />
            <Button variant="outline" size="sm" iconName="Download">
              Export
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {keyMetrics?.map((metric, index) => (
            <div key={index} className="p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <Icon name={metric?.icon} size={20} className="text-muted-foreground" />
                <span className={`text-sm font-medium ${
                  metric?.trend === 'up' ? 'text-success' : 'text-error'
                }`}>
                  {metric?.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">{metric?.value}</div>
              <div className="text-sm text-muted-foreground">{metric?.title}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Page Views Chart */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Page Views Trend</h3>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pageViewsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'var(--color-popover)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="views" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="unique" fill="var(--color-secondary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Content Performance */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Content Performance</h3>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={contentPerformanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {contentPerformanceData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {contentPerformanceData?.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item?.color }}
                ></div>
                <span className="text-sm text-muted-foreground">{item?.name}</span>
                <span className="text-sm font-medium text-foreground">{item?.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Engagement Trend */}
        <div className="bg-card rounded-lg border border-border p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-foreground mb-4">User Engagement Trend</h3>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'var(--color-popover)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="engagement" 
                  stroke="var(--color-accent)" 
                  strokeWidth={3}
                  dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;