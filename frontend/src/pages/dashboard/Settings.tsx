import React, { useState } from 'react';
import useAuthStore from '../../store/authStore';
import { User, Key, Moon, Sun } from 'lucide-react';

export default function Settings() {
  const { user } = useAuthStore();
  const [apiKey, setApiKey] = useState('');
  const [activeTab, setActiveTab] = useState('profile');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Profile saved (Mock)');
  };

  const handleSaveApi = (e: React.FormEvent) => {
    e.preventDefault();
    alert('API Key saved (Mock)');
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 flex flex-col gap-2 shrink-0 border-r border-border min-h-[400px] pr-4">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-3 px-3 py-2 rounded text-sm font-medium ${activeTab === 'profile' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-secondary'}`}
          >
            <User size={18} /> User Profile
          </button>
          <button 
            onClick={() => setActiveTab('api')}
            className={`flex items-center gap-3 px-3 py-2 rounded text-sm font-medium ${activeTab === 'api' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-secondary'}`}
          >
            <Key size={18} /> API Keys
          </button>
          <button 
            onClick={() => setActiveTab('preferences')}
            className={`flex items-center gap-3 px-3 py-2 rounded text-sm font-medium ${activeTab === 'preferences' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-secondary'}`}
          >
            <Moon size={18} /> Preferences
          </button>
        </div>

        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-bold mb-4 border-b border-border pb-4">User Profile</h3>
              <form onSubmit={handleSaveProfile} className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium mb-1 text-muted-foreground">Full Name</label>
                  <input type="text" defaultValue={user?.name} className="w-full p-2 border border-border rounded bg-background" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-muted-foreground">Email</label>
                  <input type="email" defaultValue={user?.email} disabled className="w-full p-2 border border-border rounded bg-secondary text-muted-foreground" />
                </div>
                <button type="submit" className="bg-primary text-primary-foreground px-4 py-2 rounded font-medium mt-4 hover:opacity-90">
                  Save Changes
                </button>
              </form>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-bold mb-4 border-b border-border pb-4">API Keys (BYOK)</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Provide your OpenAI compatible API key. If not provided, the platform will use the default models with usage limits.
              </p>
              <form onSubmit={handleSaveApi} className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium mb-1 text-muted-foreground">OpenAI API Key</label>
                  <input 
                    type="password" 
                    value={apiKey} 
                    onChange={e => setApiKey(e.target.value)} 
                    placeholder="sk-..." 
                    className="w-full p-2 border border-border rounded bg-background" 
                  />
                </div>
                <button type="submit" className="bg-primary text-primary-foreground px-4 py-2 rounded font-medium mt-4 hover:opacity-90">
                  Save API Key
                </button>
              </form>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-bold mb-4 border-b border-border pb-4">Preferences</h3>
              <div className="flex items-center justify-between py-4 border-b border-border">
                <div>
                  <h4 className="font-medium text-foreground">Theme</h4>
                  <p className="text-sm text-muted-foreground">Select your interface appearance.</p>
                </div>
                <div className="flex bg-secondary p-1 rounded-lg">
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium bg-background shadow-sm"><Sun size={14} /> Light</button>
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground"><Moon size={14} /> Dark</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
