import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SubscriptionsTab = ({ subscriptions, newsletters, onSubscribe, onUnsubscribe, onUpgrade }) => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: { monthly: 0, yearly: 0 },
      features: [
        'Access to basic articles',
        'Limited market data',
        'Email newsletter',
        'Community access'
      ],
      limitations: [
        '5 articles per month',
        'Basic market data only',
        'Ads included'
      ],
      current: subscriptions?.currentPlan === 'free'
    },
    {
      id: 'premium',
      name: 'Premium',
      price: { monthly: 19.99, yearly: 199.99 },
      features: [
        'Unlimited article access',
        'Real-time market data',
        'Premium newsletters',
        'Advanced portfolio tools',
        'Priority customer support',
        'Ad-free experience'
      ],
      popular: true,
      current: subscriptions?.currentPlan === 'premium'
    },
    {
      id: 'professional',
      name: 'Professional',
      price: { monthly: 49.99, yearly: 499.99 },
      features: [
        'Everything in Premium',
        'Advanced analytics',
        'Custom alerts',
        'API access',
        'Exclusive research reports',
        'Direct analyst access',
        'White-label options'
      ],
      current: subscriptions?.currentPlan === 'professional'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Current Subscription */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Current Subscription</h2>
            <p className="text-sm text-muted-foreground">Manage your subscription and billing</p>
          </div>
          <div className="flex items-center gap-2">
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
              subscriptions?.status === 'active' ? 'bg-success/10 text-success' :
              subscriptions?.status === 'cancelled'? 'bg-error/10 text-error' : 'bg-warning/10 text-warning'
            }`}>
              {subscriptions?.status}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Plan</p>
            <p className="text-lg font-semibold text-foreground capitalize">{subscriptions?.currentPlan}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Next Billing</p>
            <p className="text-lg font-semibold text-foreground">{subscriptions?.nextBilling}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Amount</p>
            <p className="text-lg font-semibold text-foreground">
              ${subscriptions?.amount}/{subscriptions?.cycle}
            </p>
          </div>
        </div>

        {subscriptions?.currentPlan !== 'free' && (
          <div className="mt-6 flex items-center gap-3">
            <Button variant="outline" iconName="CreditCard" iconPosition="left">
              Update Payment
            </Button>
            <Button variant="outline" iconName="Download" iconPosition="left">
              Download Invoice
            </Button>
            <Button variant="ghost" iconName="X" className="text-error hover:text-error">
              Cancel Subscription
            </Button>
          </div>
        )}
      </div>
      {/* Subscription Plans */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Subscription Plans</h3>
            <p className="text-sm text-muted-foreground">Choose the plan that works best for you</p>
          </div>
          <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                billingCycle === 'monthly' ?'bg-primary text-primary-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                billingCycle === 'yearly' ?'bg-primary text-primary-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Yearly
              <span className="ml-1 text-xs bg-success/20 text-success px-1 rounded">Save 17%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans?.map((plan) => (
            <div
              key={plan?.id}
              className={`relative border rounded-lg p-6 transition-all duration-200 ${
                plan?.current
                  ? 'border-primary bg-primary/5'
                  : plan?.popular
                  ? 'border-accent bg-accent/5' :'border-border hover:border-primary/50'
              }`}
            >
              {plan?.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              {plan?.current && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                    Current Plan
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h4 className="text-xl font-semibold text-foreground mb-2">{plan?.name}</h4>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-foreground">
                    ${plan?.price?.[billingCycle]}
                  </span>
                  {plan?.price?.[billingCycle] > 0 && (
                    <span className="text-muted-foreground">
                      /{billingCycle === 'monthly' ? 'month' : 'year'}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {plan?.features?.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Icon name="Check" size={16} className="text-success flex-shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
                {plan?.limitations && plan?.limitations?.map((limitation, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Icon name="X" size={16} className="text-error flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{limitation}</span>
                  </div>
                ))}
              </div>

              <Button
                variant={plan?.current ? "outline" : plan?.popular ? "default" : "outline"}
                fullWidth
                disabled={plan?.current}
                onClick={() => onUpgrade(plan?.id)}
                className={plan?.popular ? "bg-gradient-accent" : ""}
              >
                {plan?.current ? 'Current Plan' : plan?.id === 'free' ? 'Downgrade' : 'Upgrade'}
              </Button>
            </div>
          ))}
        </div>
      </div>
      {/* Newsletter Subscriptions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Newsletter Subscriptions</h3>
            <p className="text-sm text-muted-foreground">Manage your email preferences</p>
          </div>
        </div>

        <div className="space-y-4">
          {newsletters?.map((newsletter) => (
            <div key={newsletter?.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  newsletter?.category === 'market' ? 'bg-success/10' :
                  newsletter?.category === 'news' ? 'bg-primary/10' :
                  newsletter?.category === 'analysis' ? 'bg-accent/10' : 'bg-muted'
                }`}>
                  <Icon 
                    name={
                      newsletter?.category === 'market' ? 'TrendingUp' :
                      newsletter?.category === 'news' ? 'FileText' :
                      newsletter?.category === 'analysis' ? 'BarChart3' : 'Mail'
                    } 
                    size={20} 
                    className={
                      newsletter?.category === 'market' ? 'text-success' :
                      newsletter?.category === 'news' ? 'text-primary' :
                      newsletter?.category === 'analysis' ? 'text-accent' : 'text-muted-foreground'
                    }
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{newsletter?.name}</h4>
                  <p className="text-sm text-muted-foreground">{newsletter?.description}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">{newsletter?.frequency}</span>
                    <span className="text-xs bg-muted px-2 py-1 rounded-full">
                      {newsletter?.subscribers} subscribers
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newsletter?.subscribed}
                    onChange={(e) => {
                      if (e?.target?.checked) {
                        onSubscribe(newsletter?.id);
                      } else {
                        onUnsubscribe(newsletter?.id);
                      }
                    }}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubscriptionsTab;