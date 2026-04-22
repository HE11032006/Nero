export default function Billing() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Billing & Plans</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col">
          <h3 className="text-xl font-bold mb-2">Free</h3>
          <p className="text-muted-foreground text-sm mb-4">Perfect for hobbyists and side projects.</p>
          <div className="mb-6"><span className="text-3xl font-bold">$0</span><span className="text-muted-foreground">/mo</span></div>
          <ul className="space-y-2 mb-8 flex-1 text-sm">
            <li>✓ 1 Active Project</li>
            <li>✓ Basic AI Generation</li>
            <li>✓ Community Support</li>
          </ul>
          <button className="w-full border border-border bg-secondary text-secondary-foreground py-2 rounded font-medium">
            Current Plan
          </button>
        </div>
        
        <div className="bg-card border-2 border-primary rounded-xl p-6 shadow-md relative flex flex-col">
          <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">POPULAR</div>
          <h3 className="text-xl font-bold mb-2">Pro</h3>
          <p className="text-muted-foreground text-sm mb-4">For professional developers and teams.</p>
          <div className="mb-6"><span className="text-3xl font-bold">$49</span><span className="text-muted-foreground">/mo</span></div>
          <ul className="space-y-2 mb-8 flex-1 text-sm">
            <li>✓ Unlimited Projects</li>
            <li>✓ Advanced AI Agents</li>
            <li>✓ Priority Support</li>
            <li>✓ Custom Domains</li>
            <li>✓ Team Collaboration</li>
          </ul>
          <button className="w-full bg-primary text-primary-foreground py-2 rounded font-medium hover:opacity-90">
            Upgrade to Pro
          </button>
        </div>
        
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col">
          <h3 className="text-xl font-bold mb-2">Enterprise</h3>
          <p className="text-muted-foreground text-sm mb-4">For large-scale organizations.</p>
          <div className="mb-6"><span className="text-3xl font-bold">Custom</span></div>
          <ul className="space-y-2 mb-8 flex-1 text-sm">
            <li>✓ Dedicated Support Manager</li>
            <li>✓ Custom AI Models (BYOK)</li>
            <li>✓ SLA Guarantees</li>
            <li>✓ SSO & Advanced Security</li>
            <li>✓ On-premise deployment options</li>
          </ul>
          <button className="w-full border border-border bg-secondary text-secondary-foreground py-2 rounded font-medium">
            Contact Sales
          </button>
        </div>
      </div>
    </div>
  );
}
