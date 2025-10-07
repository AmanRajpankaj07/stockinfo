import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const newsletterOptions = [
    {
      id: 'morning-brief',
      name: 'Morning Market Brief',
      description: 'Daily market overview and key news before market open',
      icon: 'Sunrise',
      subscribers: '2.3M',
      frequency: 'Daily at 6:00 AM EST'
    },
    {
      id: 'breaking-news',
      name: 'Breaking News Alerts',
      description: 'Instant notifications for market-moving events',
      icon: 'Zap',
      subscribers: '1.8M',
      frequency: 'Real-time'
    },
    {
      id: 'weekly-analysis',
      name: 'Weekly Deep Dive',
      description: 'In-depth analysis of market trends and economic indicators',
      icon: 'BarChart3',
      subscribers: '1.2M',
      frequency: 'Every Sunday'
    },
    {
      id: 'sector-focus',
      name: 'Sector Spotlight',
      description: 'Focused coverage on specific industry sectors and themes',
      icon: 'Target',
      subscribers: '890K',
      frequency: 'Bi-weekly'
    }
  ];

  const handleTopicToggle = (topicId) => {
    setSelectedTopics(prev => 
      prev?.includes(topicId)
        ? prev?.filter(id => id !== topicId)
        : [...prev, topicId]
    );
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!email || selectedTopics?.length === 0) return;

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitted(true);
    setIsLoading(false);
  };

  if (isSubmitted) {
    return (
      <section className="py-16 bg-gradient-to-br from-success/5 via-primary/5 to-secondary/5">
        <div className="container-fluid">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="CheckCircle" size={40} className="text-success" />
            </div>
            
            <h2 className="text-3xl font-headline font-bold text-foreground mb-4">
              Welcome to CNBC News Hub!
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6">
              Thank you for subscribing! You'll receive your first newsletter within the next 24 hours. 
              Check your email for a confirmation link to complete your subscription.
            </p>

            <div className="bg-card border border-border rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-4">Your Subscription Summary:</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-mono text-foreground">{email}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Newsletters:</span>
                  <span className="text-foreground">{selectedTopics?.length} selected</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="default"
                iconName="ArrowRight"
                iconPosition="right"
                onClick={() => window.location?.reload()}
              >
                Continue Reading
              </Button>
              <Button
                variant="outline"
                iconName="Settings"
                iconPosition="left"
              >
                Manage Preferences
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 via-secondary/5 to-primary/5">
      <div className="container-fluid">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Icon name="Mail" size={32} className="text-primary" />
              <h2 className="text-3xl lg:text-4xl font-headline font-bold text-foreground">
                Stay Informed
              </h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get the latest market insights, breaking news, and expert analysis delivered directly to your inbox. 
              Join over 5 million professionals who trust CNBC News Hub for their financial intelligence.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Email Input */}
            <div className="max-w-md mx-auto">
              <Input
                type="email"
                label="Email Address"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e?.target?.value)}
                required
                className="text-center"
              />
            </div>

            {/* Newsletter Options */}
            <div>
              <h3 className="text-xl font-semibold text-foreground text-center mb-6">
                Choose Your Newsletters
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {newsletterOptions?.map((option) => (
                  <div
                    key={option?.id}
                    onClick={() => handleTopicToggle(option?.id)}
                    className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      selectedTopics?.includes(option?.id)
                        ? 'border-primary bg-primary/5 shadow-md'
                        : 'border-border bg-card hover:border-primary/50 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        selectedTopics?.includes(option?.id)
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        <Icon name={option?.icon} size={24} />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-foreground">{option?.name}</h4>
                          {selectedTopics?.includes(option?.id) && (
                            <Icon name="Check" size={20} className="text-primary" />
                          )}
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-3">
                          {option?.description}
                        </p>
                        
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{option?.subscribers} subscribers</span>
                          <span>{option?.frequency}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <Button
                type="submit"
                variant="default"
                size="lg"
                loading={isLoading}
                disabled={!email || selectedTopics?.length === 0}
                iconName="Send"
                iconPosition="right"
                className="bg-gradient-primary min-w-48"
              >
                {isLoading ? 'Subscribing...' : 'Subscribe Now'}
              </Button>
              
              <p className="text-xs text-muted-foreground mt-4 max-w-md mx-auto">
                By subscribing, you agree to our Terms of Service and Privacy Policy. 
                You can unsubscribe at any time with one click.
              </p>
            </div>
          </form>

          {/* Trust Indicators */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Shield" size={20} className="text-success" />
              <span className="text-sm text-muted-foreground">Spam-free guarantee</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Users" size={20} className="text-primary" />
              <span className="text-sm text-muted-foreground">5M+ trusted subscribers</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Clock" size={20} className="text-warning" />
              <span className="text-sm text-muted-foreground">Unsubscribe anytime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSignup;