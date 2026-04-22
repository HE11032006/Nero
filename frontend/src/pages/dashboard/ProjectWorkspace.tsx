import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Play, Layout, Terminal, Code2, Bot } from 'lucide-react';
import useAuthStore from '../../store/authStore';

export default function ProjectWorkspace() {
  const { id } = useParams();
  const { token } = useAuthStore();
  const [project, setProject] = useState<any>(null);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeAgent, setActiveAgent] = useState<string | null>(null);

  useEffect(() => {
    fetchProject();
  }, [id]);

  const fetchProject = async () => {
    try {
      const res = await fetch(`http://localhost:3001/api/projects/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setProject(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    let step = 0;
    const stages = ['Planner Agent analyzing approach...', 'Backend Agent writing APIs...', 'Frontend Agent building UI...', 'Debugger Agent verifying code...'];
    
    setActiveAgent(stages[0]);
    
    const interval = setInterval(() => {
      step++;
      if (step < stages.length) {
        setActiveAgent(stages[step]);
      } else {
        clearInterval(interval);
        setIsGenerating(false);
        setActiveAgent(null);
        setPrompt('');
      }
    }, 2000); // Simulate agent work
  };

  if (!project) return <div className="p-8">Loading workspace...</div>;

  return (
    <div className="flex flex-col h-screen bg-background text-foreground fixed inset-0 z-50">
      {/* Workspace Header */}
      <header className="h-14 border-b border-border bg-card flex items-center px-4 justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Link to="/projects" className="text-muted-foreground hover:text-foreground">
            <ChevronLeft size={20} />
          </Link>
          <div className="font-semibold">{project.name}</div>
        </div>
        <div className="flex items-center gap-2">
          <button className="bg-secondary text-secondary-foreground px-3 py-1.5 rounded text-sm font-medium flex items-center gap-2 hover:opacity-90">
            <Play size={14} /> Preview Server
          </button>
        </div>
      </header>

      {/* Workspace Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Chat / Orchestrator */}
        <div className="w-80 border-r border-border bg-card flex flex-col">
          <div className="p-3 border-b border-border font-medium flex items-center gap-2 text-sm">
            <Bot size={16} /> AI Builder
          </div>
          <div className="flex-1 overflow-auto p-4 flex flex-col gap-4">
            <div className="bg-secondary/50 rounded-lg p-3 text-sm text-muted-foreground">
              Describe what you want to build. I will orchestrate the agents to generate the multi-file application.
            </div>

            {isGenerating && activeAgent && (
              <div className="bg-primary/10 border border-primary/30 rounded-lg p-3 text-sm flex items-start gap-3">
                <Loader />
                <div className="text-primary font-medium">{activeAgent}</div>
              </div>
            )}
          </div>
          <div className="p-4 border-t border-border">
            <textarea 
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder="e.g. Build a todo app with categories..."
              className="w-full bg-background border border-border rounded-lg p-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary"
              rows={3}
            />
            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full mt-2 bg-primary text-primary-foreground font-medium py-2 rounded flex items-center justify-center gap-2 disabled:opacity-50"
            >
              Generate
            </button>
          </div>
        </div>

        {/* Center: IDE */}
        <div className="flex-1 flex flex-col border-r border-border">
          <div className="h-10 border-b border-border flex items-center bg-card px-2 gap-1 overflow-x-auto">
            {/* Tabs */}
            <div className="px-3 py-1.5 bg-background border border-border border-b-0 rounded-t-md text-sm flex items-center gap-2">
              <Code2 size={14} className="text-blue-500"/> App.tsx
            </div>
            <div className="px-3 py-1.5 text-muted-foreground text-sm flex items-center gap-2 hover:bg-secondary rounded cursor-pointer">
              <Code2 size={14} className="text-yellow-500"/> index.js
            </div>
          </div>
          <div className="flex-1 bg-[#1e1e1e] p-4 text-gray-300 font-mono text-sm overflow-auto">
            {/* Monaco Editor Placeholder */}
            <div>// This is where Monaco Editor will be mounted</div>
            <div className="mt-4"><span className="text-purple-400">import</span> React <span className="text-purple-400">from</span> <span className="text-green-400">'react'</span>;</div>
            <div><span className="text-purple-400">export default function</span> App() {'{'}</div>
            <div className="ml-4"><span className="text-purple-400">return</span> (</div>
            <div className="ml-8 text-blue-400">&lt;div&gt;Hello World&lt;/div&gt;</div>
            <div className="ml-4">);</div>
            <div>{'}'}</div>
          </div>
        </div>

        {/* Right: Live Preview */}
        <div className="w-1/3 min-w-[300px] flex flex-col bg-background">
          <div className="h-10 border-b border-border bg-card flex items-center px-4 font-medium text-sm gap-2">
            <Layout size={16} /> Live Preview
          </div>
          <div className="flex-1 flex items-center justify-center bg-secondary/30 relative">
            {/* iframe placeholder */}
            <div className="bg-card w-full h-full border-0 m-4 rounded shadow-md flex items-center justify-center text-muted-foreground">
              Vite dev server preview
            </div>
          </div>
          <div className="h-48 border-t border-border flex flex-col">
            <div className="h-8 border-b border-border bg-card flex items-center px-2 text-xs font-medium gap-2 text-muted-foreground">
              <Terminal size={14} /> Output
            </div>
            <div className="flex-1 bg-black text-green-400 font-mono text-xs p-2 overflow-auto">
              &gt; vite v5.0.0 ready in 300ms<br/>
              &gt; Local: http://localhost:5173/
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Loader() {
  return (
    <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent mt-0.5"></div>
  )
}
