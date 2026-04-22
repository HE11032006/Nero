import { useState } from 'react';
import { FiGithub } from 'react-icons/fi';
import { Link as LinkIcon, CheckCircle2 } from 'lucide-react';

export default function Integrations() {
  const [isConnected, setIsConnected] = useState(false);

  const handleConnect = () => {
    // Simulate GitHub OAuth flow
    setTimeout(() => {
      setIsConnected(true);
    }, 1000);
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">Integrations</h1>
      
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex items-start gap-6">
        <div className="bg-secondary p-4 rounded-xl flex-shrink-0">
          <FiGithub size={40} />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xl font-bold">GitHub</h3>
              <p className="text-muted-foreground text-sm flex items-center gap-2 mt-1">
                {isConnected ? (
                  <span className="flex items-center gap-1 text-green-500 font-medium">
                    <CheckCircle2 size={16} /> Connected
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-muted-foreground font-medium">
                    <LinkIcon size={16} /> Not Connected
                  </span>
                )}
              </p>
            </div>
            {isConnected ? (
              <button 
                onClick={() => setIsConnected(false)}
                className="bg-secondary text-secondary-foreground border border-border px-4 py-2 rounded text-sm font-medium hover:bg-secondary/80"
              >
                Disconnect
              </button>
            ) : (
              <button 
                onClick={handleConnect}
                className="bg-primary text-primary-foreground px-4 py-2 rounded text-sm font-medium hover:opacity-90"
              >
                Connect GitHub
              </button>
            )}
          </div>
          <p className="text-muted-foreground text-sm mt-4">
            Connect your GitHub account to sync repositories, deploy applications directly to your branches, and allow AI agents to open pull requests.
          </p>
          
          {isConnected && (
            <div className="mt-6 pt-6 border-t border-border">
              <h4 className="font-semibold mb-3 text-sm">Synced Repositories (0)</h4>
              <div className="bg-background border border-dashed border-border rounded p-6 text-center text-sm text-muted-foreground">
                No repositories synced yet.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
