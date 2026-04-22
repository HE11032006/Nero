import React, { useState } from 'react';
import useAuthStore from '../../store/authStore';
import { User, Key, Moon, Sun, Save, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Settings() {
  const { user, token, login } = useAuthStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    openai: user?.apiKeys?.openai || '',
    anthropic: user?.apiKeys?.anthropic || '',
    gemini: user?.apiKeys?.gemini || ''
  });

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const res = await fetch('http://localhost:3001/api/auth/profile', {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: formData.name,
          apiKeys: {
            openai: formData.openai,
            anthropic: formData.anthropic,
            gemini: formData.gemini
          }
        })
      });
      
      const data = await res.json();
      if (res.ok) {
        login(data.user, token!);
        alert('Configuration sauvegardée avec succès !');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl">
      <div className="mb-12">
        <h1 className="text-5xl font-black italic tracking-tighter mb-2">SETTINGS</h1>
        <div className="h-1 bg-primary w-24"></div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-12">
        {/* Navigation Cubiste */}
        <div className="w-full md:w-64 flex flex-col gap-4 shrink-0">
          {[
            { id: 'profile', label: 'USER PROFILE', icon: User },
            { id: 'api', label: 'AI PROVIDERS', icon: Key },
            { id: 'security', label: 'SECURITY', icon: ShieldCheck },
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-4 px-6 py-4 border-2 transition-all font-black text-xs tracking-widest ${
                activeTab === tab.id 
                  ? 'bg-primary text-black border-black -translate-y-1 -translate-x-1 shadow-[4px_4px_0px_white]' 
                  : 'bg-card text-muted-foreground border-border hover:border-primary/50'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-card border-2 border-border p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 -rotate-45 translate-x-16 -translate-y-16"></div>
          
          <form onSubmit={handleUpdate} className="space-y-8 relative z-10">
            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h3 className="text-xl font-black mb-6 border-b-2 border-border pb-4 italic">IDENTITY</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black tracking-widest text-muted-foreground mb-2 uppercase">Full Name</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-background border-2 border-border p-3 focus:border-primary outline-none transition-colors font-bold" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black tracking-widest text-muted-foreground mb-2 uppercase">Email Address</label>
                    <input 
                      type="email" 
                      value={user?.email} 
                      disabled 
                      className="w-full bg-muted/50 border-2 border-border p-3 text-muted-foreground font-bold cursor-not-allowed" 
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'api' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h3 className="text-xl font-black mb-6 border-b-2 border-border pb-4 italic">BYOK CONFIGURATION</h3>
                <p className="text-xs text-muted-foreground mb-8 font-medium leading-relaxed">
                  Libra 1.0 utilizes your own API keys to guarantee privacy and unlimited scalability. 
                  Your keys are stored encrypted and never shared.
                </p>
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black tracking-widest text-primary mb-2 uppercase">OpenAI API Key</label>
                    <input 
                      type="password" 
                      placeholder="sk-..." 
                      value={formData.openai}
                      onChange={e => setFormData({...formData, openai: e.target.value})}
                      className="w-full bg-background border-2 border-primary/30 p-3 focus:border-primary outline-none transition-colors font-mono text-sm" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black tracking-widest text-secondary mb-2 uppercase">Anthropic API Key</label>
                    <input 
                      type="password" 
                      placeholder="sk-ant-..." 
                      value={formData.anthropic}
                      onChange={e => setFormData({...formData, anthropic: e.target.value})}
                      className="w-full bg-background border-2 border-secondary/30 p-3 focus:border-secondary outline-none transition-colors font-mono text-sm" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black tracking-widest text-accent mb-2 uppercase">Google Gemini Key</label>
                    <input 
                      type="password" 
                      placeholder="AIza..." 
                      value={formData.gemini}
                      onChange={e => setFormData({...formData, gemini: e.target.value})}
                      className="w-full bg-background border-2 border-accent/30 p-3 focus:border-accent outline-none transition-colors font-mono text-sm" 
                    />
                  </div>
                </div>
              </motion.div>
            )}

            <div className="pt-8 border-t-2 border-border flex justify-end">
              <button 
                type="submit" 
                disabled={isLoading}
                className="cubist-button flex items-center gap-2"
              >
                {isLoading ? 'SAVING...' : 'SAVE CONFIGURATION'}
                <Save size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
