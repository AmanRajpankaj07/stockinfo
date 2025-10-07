import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MarketChart = () => {
  const [chartData, setChartData] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState('SPY');
  const [chartType, setChartType] = useState('line');
  const [timeframe, setTimeframe] = useState('1D');

  const indices = [
    { symbol: 'SPY', name: 'S&P 500', color: '#10B981' },
    { symbol: 'QQQ', name: 'NASDAQ', color: '#3B82F6' },
    { symbol: 'DIA', name: 'Dow Jones', color: '#8B5CF6' },
    { symbol: 'IWM', name: 'Russell 2000', color: '#F59E0B' }
  ];

  const timeframes = ['1D', '5D', '1M', '3M', '6M', '1Y'];

  useEffect(() => {
    // Generate mock chart data
    const generateData = () => {
      const baseValue = 4200;
      const dataPoints = timeframe === '1D' ? 24 : timeframe === '5D' ? 120 : 180;
      const data = [];
      
      for (let i = 0; i < dataPoints; i++) {
        const time = new Date();
        if (timeframe === '1D') {
          time?.setHours(9 + Math.floor(i * 6.5 / dataPoints), (i * 60) % 60);
        } else {
          time?.setDate(time?.getDate() - (dataPoints - i));
        }
        
        const value = baseValue + Math.sin(i * 0.1) * 100 + (Math.random() - 0.5) * 50;
        data?.push({
          time: timeframe === '1D' ? time?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : time?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          value: value?.toFixed(2),
          volume: Math.floor(Math.random() * 1000000) + 500000
        });
      }
      return data;
    };

    setChartData(generateData());
  }, [selectedIndex, timeframe]);

  const currentIndex = indices?.find(idx => idx?.symbol === selectedIndex);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className="text-sm text-muted-foreground">
            Value: <span className="font-mono font-semibold text-foreground">${payload?.[0]?.value}</span>
          </p>
          {payload?.[0]?.payload?.volume && (
            <p className="text-sm text-muted-foreground">
              Volume: <span className="font-mono text-foreground">{(payload?.[0]?.payload?.volume / 1000000)?.toFixed(1)}M</span>
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-secondary/10 border border-secondary/20 rounded-lg flex items-center justify-center">
            <Icon name="BarChart3" size={20} className="text-secondary" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-xl font-headline font-semibold text-foreground">Market Chart</h2>
            <p className="text-sm text-muted-foreground">Interactive price visualization</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setChartType(chartType === 'line' ? 'area' : 'line')}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors duration-200"
            title={`Switch to ${chartType === 'line' ? 'area' : 'line'} chart`}
          >
            <Icon name={chartType === 'line' ? 'AreaChart' : 'LineChart'} size={18} />
          </button>
        </div>
      </div>
      {/* Index Selection */}
      <div className="flex items-center space-x-2 mb-4">
        {indices?.map((index) => (
          <button
            key={index?.symbol}
            onClick={() => setSelectedIndex(index?.symbol)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              selectedIndex === index?.symbol
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <div className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: index?.color }}
              ></div>
              <span>{index?.symbol}</span>
            </div>
          </button>
        ))}
      </div>
      {/* Timeframe Selection */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-1">
          {timeframes?.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors duration-200 ${
                timeframe === tf
                  ? 'bg-muted text-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Clock" size={16} />
          <span className="font-mono">Real-time data</span>
        </div>
      </div>
      {/* Chart */}
      <div className="h-80 w-full" aria-label={`${currentIndex?.name} Price Chart`}>
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="time" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                fontFamily="var(--font-mono)"
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                fontFamily="var(--font-mono)"
                domain={['dataMin - 10', 'dataMax + 10']}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="value"
                stroke={currentIndex?.color || '#10B981'}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, stroke: currentIndex?.color, strokeWidth: 2 }}
              />
            </LineChart>
          ) : (
            <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="time" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                fontFamily="var(--font-mono)"
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                fontFamily="var(--font-mono)"
                domain={['dataMin - 10', 'dataMax + 10']}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke={currentIndex?.color || '#10B981'}
                fill={`${currentIndex?.color || '#10B981'}20`}
                strokeWidth={2}
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
      {/* Chart Controls */}
      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            iconSize={16}
          >
            Export
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Maximize2"
            iconPosition="left"
            iconSize={16}
            className="text-muted-foreground hover:text-foreground"
          >
            Fullscreen
          </Button>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="TrendingUp" size={16} className="text-success" />
          <span className="font-mono">+2.45% today</span>
        </div>
      </div>
    </div>
  );
};

export default MarketChart;