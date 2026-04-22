import { useState } from 'react';
import { FiGithub } from 'react-icons/fi';
import { Link as LinkIcon, CheckCircle2, Loader2, ExternalLink } from 'lucide-react';

export default function Integrations() {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [status, setStatus] = useState('');

  const handleConnect = async () => {
    setIsConnecting(true);
    setStatus('Opening GitHub OAuth...');
    await new Promise(r => setTimeout(r, 1000));
    
    setStatus('Authenticating with GitHub...');
    await new Promise(r => setTimeout(r, 1500));
    
    setStatus('Syncing account data...');
    await new Promise(r => setTimeout(r, 1000));
    
    setIsConnected(true);
    setIsConnecting(false);
    setStatus('');
  };

  const handleDisconnect = () => {
    if (window.confirm('Are you sure you want to disconnect GitHub?')) {
      setIsConnected(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="mb-10">
        <h1 className="text-4xl font-black mb-3 tracking-tight">Integrations</h1>
        <p className="text-muted-foreground text-lg">Connect your favorite tools to supercharge your workflow.</p>
      </div>
      
      <div className="bg-card border-2 border-border rounded-3xl p-8 shadow-sm flex flex-col md:flex-row items-start gap-8 transition-all hover:border-primary/30">
        <div className="bg-secondary p-6 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-inner">
          <FiGithub size={48} className={isConnected ? 'text-primary' : 'text-muted-foreground'} />
        </div>
        
        <div className="flex-1 w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-2xl font-bold">GitHub</h3>
                {isConnected && <CheckCircle2 size={20} className="text-green-500" />}
              </div>
              <p className="text-sm font-medium flex items-center gap-2 transition-colors">
                {isConnecting ? (
                  <span className="flex items-center gap-2 text-primary animate-pulse">
                    <Loader2 size={14} className="animate-spin" /> {status}
                  </span>
                ) : isConnected ? (
                  <span className="text-green-500 flex items-center gap-1.5 bg-green-500/10 px-2 py-0.5 rounded-full text-xs">
                    Connected as @nextify-user
                  </span>
                ) : (
                  <span className="text-muted-foreground flex items-center gap-1.5 bg-secondary px-2 py-0.5 rounded-full text-xs">
                    <LinkIcon size={12} /> Not Linked
                  </span>
                )}
              </p>
            </div>
            
            {isConnected ? (
              <button 
                onClick={handleDisconnect}
                className="bg-secondary text-secondary-foreground border border-border px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-destructive hover:text-destructive-foreground transition-all"
              >
                Disconnect
              </button>
            ) : (
              <button 
                onClick={handleConnect}
                disabled={isConnecting}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-xl text-sm font-bold hover:opacity-90 shadow-lg shadow-primary/20 flex items-center gap-2 disabled:opacity-50"
              >
                {isConnecting ? <Loader2 size={18} className="animate-spin" /> : <FiGithub size={18} />}
                Connect GitHub
              </button>
            )}
          </div>
          
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            Connect your GitHub account to sync repositories, deploy applications directly to your branches, and allow AI agents to open pull requests. We only request read/write access to selected repositories.
          </p>
          
          <div className="space-y-4 pt-6 border-t border-border">
            <h4 className="font-bold text-sm flex items-center gap-2 uppercase tracking-widest text-muted-foreground">
              Configuration
            </h4>
            
            {isConnected ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-secondary/30 rounded-2xl border border-border">
                  <div className="text-[10px] font-black uppercase text-muted-foreground mb-1">Repositories</div>
                  <div className="text-sm font-bold flex items-center justify-between">
                    12 Repos Synced
                    <button className="text-primary hover:underline flex items-center gap-1">Manage <ExternalLink size={12} /></button>
                  </div>
                </div>
                <div className="p-4 bg-secondary/30 rounded-2xl border border-border">
                  <div className="text-[10px] font-black uppercase text-muted-foreground mb-1">Webhook Status</div>
                  <div className="text-sm font-bold text-green-500">Healthy</div>
                </div>
              </div>
            ) : (
              <div className="bg-secondary/20 border border-dashed border-border rounded-2xl p-8 text-center text-sm text-muted-foreground font-medium">
                Please connect your account to view repository settings.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

