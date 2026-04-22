import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import useAuthStore from '../../store/authStore';
import { FolderKanban, Plus, ExternalLink, Loader2, Wand2, Bot, ChevronRight, Check } from 'lucide-react';

export default function Projects() {
  const { token } = useAuthStore();
  const [projects, setProjects] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState(1);
  const [newProjectName, setNewProjectName] = useState('');
  const [requirements, setRequirements] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeAgent, setActiveAgent] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/projects', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error('Failed to fetch projects', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1 && newProjectName.trim()) {
      setStep(2);
    }
  };

  const startOrchestration = async () => {
    if (!requirements.trim()) return;
    
    setStep(3);
    setIsGenerating(true);
    
    const agents = [
      'Planner Agent analyzing requirements...',
      'Architect Agent designing structure...',
      'Backend Agent generating API endpoints...',
      'Frontend Agent building user interface...',
      'Debugger Agent verifying code integrity...'
    ];

    for (let i = 0; i < agents.length; i++) {
      setActiveAgent(agents[i]);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    // Finalize creation
    try {
      const res = await fetch('http://localhost:3001/api/projects', {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          name: newProjectName,
          initialMessage: requirements 
        })
      });
      const data = await res.json();
      setProjects([...projects, data]);
      
      setActiveAgent('Project ready!');
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      closeModal();
    } catch (err) {
      console.error('Failed to create project', err);
      setIsGenerating(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setStep(1);
    setNewProjectName('');
    setRequirements('');
    setIsGenerating(false);
    setActiveAgent('');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <FolderKanban className="text-primary size-8" /> 
            Projects
          </h1>
          <p className="text-muted-foreground mt-1">Manage and build your AI-powered applications.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl flex items-center gap-2 hover:opacity-90 font-semibold shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5"
        >
          <Plus size={20} /> New Project
        </button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center p-20 gap-4">
          <Loader2 className="animate-spin text-primary" size={40} />
          <p className="text-muted-foreground animate-pulse">Loading your workspace...</p>
        </div>
      ) : projects.length === 0 ? (
        <div className="bg-card border-2 border-dashed border-border rounded-2xl p-16 flex flex-col items-center justify-center text-center">
          <div className="bg-secondary p-6 rounded-full mb-6">
            <Bot size={48} className="text-muted-foreground" />
          </div>
          <h3 className="text-2xl font-bold mb-2">No projects yet</h3>
          <p className="text-muted-foreground max-w-md mb-8">
            Tell our AI agents what you want to build, and they'll handle the rest.
          </p>
          <button 
            onClick={() => setShowModal(true)}
            className="bg-primary text-primary-foreground px-8 py-3 rounded-xl hover:opacity-90 font-bold shadow-xl shadow-primary/10"
          >
            Create your first project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <div key={project.id} className="group bg-card border border-border rounded-2xl p-6 hover:border-primary transition-all hover:shadow-xl flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Active</span>
              </div>
              <h3 className="font-bold text-xl mb-2 truncate group-hover:text-primary transition-colors">{project.name}</h3>
              <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
                {project.templateType === 'react' ? 'Modern React + Vite frontend application' : 'Fullstack Node.js & React solution'}
              </p>
              
              <div className="mt-auto flex justify-between items-center pt-5 border-t border-border">
                <div className="flex flex-col">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Updated</span>
                  <span className="text-xs font-medium">{new Date(project.updatedAt).toLocaleDateString()}</span>
                </div>
                <Link 
                  to={`/projects/${project.id}`}
                  className="bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground p-2 rounded-lg transition-all"
                  title="Open Workspace"
                >
                  <ExternalLink size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Multi-step Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-card w-full max-w-xl border border-border rounded-3xl shadow-2xl overflow-hidden relative"
            >
              <div className="h-1.5 w-full bg-secondary">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(step / 3) * 100}%` }}
                  className="h-full bg-primary"
                />
              </div>

              <div className="p-8">
                {step === 1 && (
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                  >
                    <h2 className="text-2xl font-bold mb-2">Give it a name</h2>
                    <p className="text-muted-foreground mb-8">Choose a clear name for your new AI masterpiece.</p>
                    
                    <form onSubmit={handleNextStep}>
                      <div className="space-y-4">
                        <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Project Name</label>
                        <input 
                          type="text" 
                          autoFocus
                          required
                          value={newProjectName}
                          onChange={e => setNewProjectName(e.target.value)}
                          className="w-full text-xl p-4 border-2 border-border rounded-2xl bg-background focus:border-primary outline-none transition-colors"
                          placeholder="My Awesome App"
                        />
                      </div>
                      <div className="flex justify-end mt-10">
                        <button 
                          type="submit"
                          className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 shadow-lg shadow-primary/20"
                        >
                          Next Step <ChevronRight size={20} />
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <Wand2 className="text-primary" />
                      <h2 className="text-2xl font-bold">What are we building?</h2>
                    </div>
                    <p className="text-muted-foreground mb-8">Describe your project requirements in detail for the AI agents.</p>
                    
                    <div className="space-y-4">
                      <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Requirements & Features</label>
                      <textarea 
                        autoFocus
                        required
                        value={requirements}
                        onChange={e => setRequirements(e.target.value)}
                        className="w-full min-h-40 p-4 border-2 border-border rounded-2xl bg-background focus:border-primary outline-none transition-colors resize-none text-sm"
                        placeholder="e.g. A marketplace for digital assets with user profiles, search filters, and Stripe integration..."
                      />
                    </div>
                    
                    <div className="flex justify-between mt-10">
                      <button 
                        onClick={() => setStep(1)}
                        className="px-6 py-3 rounded-xl border-2 border-border font-bold hover:bg-secondary transition-colors"
                      >
                        Back
                      </button>
                      <button 
                        onClick={startOrchestration}
                        disabled={!requirements.trim()}
                        className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 shadow-lg shadow-primary/20 disabled:opacity-50"
                      >
                        Start Generation <Wand2 size={20} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center py-10 text-center"
                  >
                    <div className="relative mb-8">
                      <div className="size-24 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Bot size={32} className="text-primary animate-pulse" />
                      </div>
                    </div>
                    
                    <h2 className="text-2xl font-bold mb-2">Agent Orchestration</h2>
                    <p className="text-muted-foreground mb-8 h-6">{activeAgent}</p>
                    
                    <div className="w-full space-y-3 max-w-xs mx-auto">
                      {['Planner', 'Backend', 'Frontend', 'Debugger'].map((agent, i) => {
                        const isDone = i < Math.floor((step === 3 && activeAgent === 'Project ready!') ? 4 : (activeAgent.toLowerCase().includes(agent.toLowerCase()) ? i : (i < 2 ? i + 1 : i)));
                        // Simple logic to show checkmarks as we progress
                        return (
                          <div key={agent} className="flex items-center justify-between p-3 bg-secondary/50 rounded-xl">
                            <span className="font-medium text-sm">{agent} Agent</span>
                            {activeAgent.includes(agent) ? (
                              <Loader2 size={16} className="animate-spin text-primary" />
                            ) : activeAgent === 'Project ready!' || activeAgent.includes('generating') || (i === 0 && activeAgent.includes('Architect')) ? (
                              <Check size={16} className="text-green-500" />
                            ) : (
                              <div className="size-4 rounded-full border-2 border-border" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

