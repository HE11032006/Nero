import { useState } from 'react';
import { Check, Zap, Rocket, Building2, CheckCircle2 } from 'lucide-react';

export default function Billing() {
  const [currentPlan, setCurrentPlan] = useState('Free');
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  const handleUpgrade = (planName: string) => {
    setIsUpdating(planName);
    setTimeout(() => {
      setCurrentPlan(planName);
      setIsUpdating(null);
    }, 1500);
  };

  const plans = [
    {
      name: 'Free',
      icon: <Zap className="text-muted-foreground" />,
      price: '$0',
      description: 'Perfect for hobbyists and side projects.',
      features: ['1 Active Project', 'Basic AI Generation', 'Community Support'],
      buttonText: 'Current Plan',
      isPopular: false
    },
    {
      name: 'Pro',
      icon: <Rocket className="text-primary" />,
      price: '$49',
      description: 'For professional developers and teams.',
      features: ['Unlimited Projects', 'Advanced AI Agents', 'Priority Support', 'Custom Domains', 'Team Collaboration'],
      buttonText: 'Upgrade to Pro',
      isPopular: true
    },
    {
      name: 'Enterprise',
      icon: <Building2 className="text-purple-500" />,
      price: 'Custom',
      description: 'For large-scale organizations.',
      features: ['Dedicated Manager', 'Custom AI Models', 'SLA Guarantees', 'SSO & Security', 'On-premise options'],
      buttonText: 'Contact Sales',
      isPopular: false
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-black mb-3">Billing & Plans</h1>
        <p className="text-muted-foreground text-lg">Scale your AI applications with the right plan.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div 
            key={plan.name} 
            className={`bg-card border-2 rounded-3xl p-8 shadow-sm flex flex-col transition-all hover:shadow-xl ${
              currentPlan === plan.name ? 'border-primary' : 'border-border'
            } ${plan.isPopular ? 'scale-105 z-10' : ''}`}
          >
            {plan.isPopular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                Recommended
              </div>
            )}
            
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-secondary/50 p-3 rounded-2xl">
                {plan.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-tight">{plan.description}</p>
              </div>
            </div>

            <div className="mb-8">
              <span className="text-4xl font-black">{plan.price}</span>
              {plan.price !== 'Custom' && <span className="text-muted-foreground font-medium ml-1">/mo</span>}
            </div>

            <ul className="space-y-4 mb-10 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm font-medium">
                  <div className="bg-green-500/10 text-green-500 p-0.5 rounded-full">
                    <Check size={14} />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>

            <button 
              disabled={currentPlan === plan.name || isUpdating !== null}
              onClick={() => plan.name !== 'Enterprise' ? handleUpgrade(plan.name) : window.alert('Contacting sales...')}
              className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
                currentPlan === plan.name 
                  ? 'bg-secondary text-secondary-foreground cursor-default' 
                  : 'bg-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/20'
              } disabled:opacity-70`}
            >
              {isUpdating === plan.name ? (
                <>
                  <div className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Updating...
                </>
              ) : currentPlan === plan.name ? (
                <>
                  <CheckCircle2 size={18} />
                  Active Plan
                </>
              ) : (
                plan.buttonText
              )}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-secondary/30 border border-border rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="text-xl font-bold mb-1">Need a custom solution?</h4>
          <p className="text-muted-foreground text-sm">We offer dedicated deployments and custom AI orchestration for large teams.</p>
        </div>
        <button className="bg-foreground text-background px-8 py-3 rounded-xl font-bold hover:opacity-90 transition-opacity shrink-0">
          Talk to an Expert
        </button>
      </div>
    </div>
  );
}
