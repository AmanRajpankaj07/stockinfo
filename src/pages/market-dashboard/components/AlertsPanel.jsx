import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AlertsPanel = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'price',
      symbol: 'AAPL',
      condition: 'above',
      value: 180.00,
      currentValue: 175.84,
      status: 'active',
      createdAt: new Date('2025-01-20'),
      triggered: false
    },
    {
      id: 2,
      type: 'price',
      symbol: 'TSLA',
      condition: 'below',
      value: 250.00,
      currentValue: 248.73,
      status: 'triggered',
      createdAt: new Date('2025-01-19'),
      triggered: true,
      triggeredAt: new Date('2025-01-22')
    },
    {
      id: 3,
      type: 'volume',
      symbol: 'NVDA',
      condition: 'above',
      value: 50000000,
      currentValue: 45000000,
      status: 'active',
      createdAt: new Date('2025-01-18'),
      triggered: false
    },
    {
      id: 4,
      type: 'news',
      symbol: 'MSFT',
      condition: 'earnings',
      status: 'active',
      createdAt: new Date('2025-01-17'),
      triggered: false
    }
  ]);

  const [showCreateAlert, setShowCreateAlert] = useState(false);
  const [newAlert, setNewAlert] = useState({
    type: 'price',
    symbol: '',
    condition: 'above',
    value: ''
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setAlerts(prev => prev?.map(alert => {
        if (alert?.type === 'price' && alert?.status === 'active') {
          const newCurrentValue = alert?.currentValue + (Math.random() - 0.5) * 5;
          const shouldTrigger = 
            (alert?.condition === 'above' && newCurrentValue >= alert?.value) ||
            (alert?.condition === 'below' && newCurrentValue <= alert?.value);
          
          return {
            ...alert,
            currentValue: parseFloat(newCurrentValue?.toFixed(2)),
            status: shouldTrigger ? 'triggered' : 'active',
            triggered: shouldTrigger,
            triggeredAt: shouldTrigger ? new Date() : alert?.triggeredAt
          };
        }
        return alert;
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleCreateAlert = () => {
    if (newAlert?.symbol && newAlert?.value) {
      const alert = {
        id: Date.now(),
        ...newAlert,
        value: parseFloat(newAlert?.value),
        currentValue: Math.random() * 200 + 100,
        status: 'active',
        createdAt: new Date(),
        triggered: false
      };
      setAlerts(prev => [alert, ...prev]);
      setNewAlert({ type: 'price', symbol: '', condition: 'above', value: '' });
      setShowCreateAlert(false);
    }
  };

  const deleteAlert = (id) => {
    setAlerts(prev => prev?.filter(alert => alert?.id !== id));
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'price': return 'DollarSign';
      case 'volume': return 'BarChart3';
      case 'news': return 'Newspaper';
      default: return 'Bell';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-primary';
      case 'triggered': return 'text-success';
      case 'paused': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const activeAlerts = alerts?.filter(alert => alert?.status === 'active')?.length;
  const triggeredAlerts = alerts?.filter(alert => alert?.status === 'triggered')?.length;

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-warning/10 border border-warning/20 rounded-lg flex items-center justify-center">
            <Icon name="Bell" size={20} className="text-warning" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-xl font-headline font-semibold text-foreground">Price Alerts</h2>
            <p className="text-sm text-muted-foreground">
              {activeAlerts} active • {triggeredAlerts} triggered
            </p>
          </div>
        </div>
        <Button
          variant="default"
          size="sm"
          iconName="Plus"
          iconPosition="left"
          iconSize={16}
          onClick={() => setShowCreateAlert(!showCreateAlert)}
        >
          New Alert
        </Button>
      </div>
      {/* Create Alert Form */}
      {showCreateAlert && (
        <div className="bg-muted/30 rounded-lg p-4 mb-6 space-y-4">
          <h3 className="font-medium text-foreground">Create New Alert</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <Input
              label="Symbol"
              type="text"
              placeholder="e.g., AAPL"
              value={newAlert?.symbol}
              onChange={(e) => setNewAlert(prev => ({ ...prev, symbol: e?.target?.value?.toUpperCase() }))}
            />
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Type</label>
              <select
                value={newAlert?.type}
                onChange={(e) => setNewAlert(prev => ({ ...prev, type: e?.target?.value }))}
                className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="price">Price</option>
                <option value="volume">Volume</option>
                <option value="news">News</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Condition</label>
              <select
                value={newAlert?.condition}
                onChange={(e) => setNewAlert(prev => ({ ...prev, condition: e?.target?.value }))}
                className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="above">Above</option>
                <option value="below">Below</option>
              </select>
            </div>
            <Input
              label="Value"
              type="number"
              placeholder="0.00"
              value={newAlert?.value}
              onChange={(e) => setNewAlert(prev => ({ ...prev, value: e?.target?.value }))}
            />
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="default"
              size="sm"
              onClick={handleCreateAlert}
            >
              Create Alert
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCreateAlert(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
      {/* Alerts List */}
      <div className="space-y-3">
        {alerts?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Bell" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No alerts configured</p>
            <p className="text-sm text-muted-foreground">Create your first alert to get notified</p>
          </div>
        ) : (
          alerts?.map((alert) => (
            <div
              key={alert?.id}
              className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-200 ${
                alert?.status === 'triggered' ?'bg-success/5 border-success/20'
                  : alert?.status === 'active' ?'bg-muted/30 border-border hover:bg-muted/50' :'bg-muted/20 border-border'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  alert?.status === 'triggered' ? 'bg-success/10' : 'bg-primary/10'
                }`}>
                  <Icon 
                    name={getAlertIcon(alert?.type)} 
                    size={16} 
                    className={alert?.status === 'triggered' ? 'text-success' : 'text-primary'} 
                  />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-semibold text-foreground">{alert?.symbol}</span>
                    <span className="text-sm text-muted-foreground">
                      {alert?.type === 'price' && `${alert?.condition} $${alert?.value}`}
                      {alert?.type === 'volume' && `${alert?.condition} ${(alert?.value / 1000000)?.toFixed(1)}M`}
                      {alert?.type === 'news' && alert?.condition}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <span>Created {alert?.createdAt?.toLocaleDateString()}</span>
                    {alert?.triggered && alert?.triggeredAt && (
                      <span>• Triggered {alert?.triggeredAt?.toLocaleString()}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                {alert?.type === 'price' && (
                  <div className="text-right">
                    <div className="font-mono text-sm text-foreground">${alert?.currentValue}</div>
                    <div className={`text-xs ${getStatusColor(alert?.status)}`}>
                      {alert?.status === 'triggered' ? 'Triggered!' : 'Monitoring'}
                    </div>
                  </div>
                )}
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => deleteAlert(alert?.id)}
                    className="p-1 text-muted-foreground hover:text-error transition-colors duration-200"
                  >
                    <Icon name="Trash2" size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      {alerts?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {alerts?.length} total alerts
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="Settings"
            iconPosition="left"
            iconSize={16}
            className="text-muted-foreground hover:text-foreground"
          >
            Manage All
          </Button>
        </div>
      )}
    </div>
  );
};

export default AlertsPanel;