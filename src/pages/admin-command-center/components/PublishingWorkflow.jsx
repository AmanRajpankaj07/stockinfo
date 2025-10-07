import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PublishingWorkflow = () => {
  const [activeWorkflow, setActiveWorkflow] = useState('breaking-news');

  const workflows = [
    {
      id: 'breaking-news',
      name: 'Breaking News',
      icon: 'Zap',
      color: 'text-accent bg-accent/10',
      steps: [
        { name: 'Alert Received', status: 'completed', time: '14:25' },
        { name: 'Fact Verification', status: 'completed', time: '14:27' },
        { name: 'Editorial Review', status: 'active', time: '14:30' },
        { name: 'Push Notification', status: 'pending', time: 'TBD' },
        { name: 'Social Media', status: 'pending', time: 'TBD' }
      ]
    },
    {
      id: 'daily-article',
      name: 'Daily Article',
      icon: 'FileText',
      color: 'text-primary bg-primary/10',
      steps: [
        { name: 'Draft Complete', status: 'completed', time: '09:00' },
        { name: 'Editor Review', status: 'completed', time: '11:30' },
        { name: 'SEO Optimization', status: 'completed', time: '13:15' },
        { name: 'Final Approval', status: 'active', time: '15:00' },
        { name: 'Scheduled Publish', status: 'pending', time: '16:00' }
      ]
    },
    {
      id: 'newsletter',
      name: 'Newsletter',
      icon: 'Mail',
      color: 'text-secondary bg-secondary/10',
      steps: [
        { name: 'Content Curation', status: 'completed', time: '08:00' },
        { name: 'Template Design', status: 'completed', time: '10:00' },
        { name: 'A/B Test Setup', status: 'active', time: '14:00' },
        { name: 'Subscriber Segment', status: 'pending', time: 'TBD' },
        { name: 'Send Campaign', status: 'pending', time: '18:00' }
      ]
    }
  ];

  const getStepIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle';
      case 'active': return 'Clock';
      case 'pending': return 'Circle';
      default: return 'Circle';
    }
  };

  const getStepColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success';
      case 'active': return 'text-primary';
      case 'pending': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const currentWorkflow = workflows?.find(w => w?.id === activeWorkflow);

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="GitBranch" size={20} className="text-secondary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Publishing Workflows</h2>
            <p className="text-sm text-muted-foreground">Track content through editorial process</p>
          </div>
        </div>

        <div className="flex space-x-2">
          {workflows?.map((workflow) => (
            <button
              key={workflow?.id}
              onClick={() => setActiveWorkflow(workflow?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeWorkflow === workflow?.id
                  ? workflow?.color
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name={workflow?.icon} size={16} />
              <span>{workflow?.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        {currentWorkflow && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">{currentWorkflow?.name} Workflow</h3>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" iconName="Pause">
                  Pause
                </Button>
                <Button variant="default" size="sm" iconName="Play">
                  Continue
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {currentWorkflow?.steps?.map((step, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step?.status === 'completed' ? 'bg-success/10' :
                    step?.status === 'active' ? 'bg-primary/10' : 'bg-muted'
                  }`}>
                    <Icon 
                      name={getStepIcon(step?.status)} 
                      size={16} 
                      className={getStepColor(step?.status)}
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className={`font-medium ${
                        step?.status === 'active' ? 'text-primary' : 'text-foreground'
                      }`}>
                        {step?.name}
                      </span>
                      <span className="text-sm text-muted-foreground font-mono">
                        {step?.time}
                      </span>
                    </div>
                    {step?.status === 'active' && (
                      <div className="mt-2">
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full w-3/4 transition-all duration-300"></div>
                        </div>
                      </div>
                    )}
                  </div>

                  {index < currentWorkflow?.steps?.length - 1 && (
                    <div className="absolute left-4 mt-8 w-px h-6 bg-border"></div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Icon name="Clock" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Estimated completion</span>
                </div>
                <span className="text-sm font-medium text-foreground">16:30 EST</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PublishingWorkflow;