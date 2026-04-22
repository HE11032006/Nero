import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import useAuthStore from '../../store/authStore';
import { FolderKanban, Plus, ExternalLink, Loader2, Wand2, Bot, ChevronRight, Check, X, Sparkles } from 'lucide-react';

export default function Projects() {
  const { token } = useAuthStore();
  const [projects, setProjects] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState(1);
  const [newProjectName, setNewProjectName] = useState('');
  const [requirements, setRequirements] = useState('');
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
      'PLANNER_AGENT: ANALYZING_SCOPE',
      'ARCHITECT_AGENT: DESIGNING_STRUCTURE',
      'BACKEND_AGENT: GENERATING_ENDPOINTS',
      'FRONTEND_AGENT: BUILDING_CUBIST_UI',
      'DEBUGGER_AGENT: VERIFYING_INTEGRITY'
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
      
      setActiveAgent('NEXO_SYSTEM: READY');
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      closeModal();
    } catch (err) {
      console.error('Failed to create project', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const closeModal = () => {
    if (isGenerating) return;
    setShowModal(false);
    setStep(1);
    setNewProjectName('');
    setRequirements('');
    setIsGenerating(false);
    setActiveAgent('');
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-black text-primary tracking-[0.4em] uppercase mb-2">
            <Sparkles size={12} /> Workspace Intelligence
          </div>
          <h1 className="text-6xl font-black italic tracking-tighter uppercase leading-none">
            PROJECTS
          </h1>
          <div className="h-1 bg-primary w-32 mt-2"></div>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="cubist-button flex items-center gap-3 group"
        >
          <Plus size={20} strokeWidth={3} className="group-hover:rotate-90 transition-transform" />
          NEW PROJECT
        </button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-32 gap-6">
          <div className="size-16 border-4 border-primary border-t-transparent animate-spin"></div>
          <p className="text-[10px] font-black tracking-[0.5em] text-muted-foreground uppercase animate-pulse">Syncing_Data...</p>
        </div>
      ) : projects.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border-2 border-border p-20 flex flex-col items-center justify-center text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 -rotate-45 -translate-x-16 -translate-y-16"></div>
          <div className="w-20 h-20 border-2 border-border flex items-center justify-center mb-8 bg-background">
            <Bot size={40} className="text-muted-foreground" />
          </div>
          <h3 className="text-3xl font-black italic mb-4 uppercase tracking-tighter">No Active Projects</h3>
          <p className="text-muted-foreground max-w-md mb-10 font-medium text-sm leading-relaxed">
            Your workspace is currently empty. Initialize the Nexo Orchestrator to begin your next digital masterpiece.
          </p>
          <button 
            onClick={() => setShowModal(true)}
            className="cubist-button"
          >
            INITIALIZE FIRST PROJECT
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="cubist-card p-8 group flex flex-col min-h-[300px]"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-primary/10 border border-primary/20">
                  <FolderKanban className="text-primary size-6" />
                </div>
                <div className="text-[10px] font-black tracking-widest text-muted-foreground uppercase border-b border-border pb-1">
                  {new Date(project.updatedAt).toLocaleDateString()}
                </div>
              </div>
              
              <h3 className="font-black text-2xl mb-4 italic uppercase tracking-tighter group-hover:text-primary transition-colors">
                {project.name}
              </h3>
              
              <p className="text-xs font-medium text-muted-foreground mb-8 line-clamp-3 leading-relaxed">
                {project.templateType === 'react' ? 'Nexo Cubist Frontend architecture with Vite integration and multi-agent code generation.' : 'Full-stack Nexo solution orchestrating both backend and frontend layers.'}
              </p>
              
              <div className="mt-auto pt-6 border-t-2 border-border flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="size-2 bg-green-500 animate-pulse"></div>
                  <span className="text-[10px] font-black tracking-widest text-muted-foreground uppercase">SYNC_OK</span>
                </div>
                <Link 
                  to={`/projects/${project.id}`}
                  className="w-10 h-10 border-2 border-border flex items-center justify-center hover:bg-primary hover:text-black hover:border-black transition-all"
                >
                  <ExternalLink size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Cubist Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-background/90 backdrop-blur-xl"
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card w-full max-w-2xl border-4 border-black shadow-[16px_16px_0px_white] relative overflow-hidden"
            >
              <div className="h-3 w-full bg-border relative">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(step / 3) * 100}%` }}
                  className="h-full bg-primary"
                />
              </div>

              <div className="p-10 relative z-10">
                {!isGenerating && (
                  <button 
                    onClick={closeModal}
                    className="absolute top-6 right-6 text-muted-foreground hover:text-white transition-colors"
                  >
                    <X size={24} />
                  </button>
                )}

                {step === 1 && (
                  <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                    <div className="mb-8">
                      <div className="text-[10px] font-black text-primary tracking-[0.5em] uppercase mb-1">Step_01</div>
                      <h2 className="text-4xl font-black italic uppercase tracking-tighter">PROJECT_NAME</h2>
                      <div className="h-1 bg-primary w-16 mt-2"></div>
                    </div>
                    
                    <form onSubmit={handleNextStep}>
                      <div className="space-y-4">
                        <input 
                          type="text" 
                          autoFocus
                          required
                          value={newProjectName}
                          onChange={e => setNewProjectName(e.target.value)}
                          className="w-full text-2xl p-6 border-2 border-border rounded-none bg-background focus:border-primary outline-none transition-colors font-black uppercase tracking-widest placeholder:text-muted-foreground/30"
                          placeholder="e.g. CYBER_CORE_X"
                        />
                      </div>
                      <div className="flex justify-end mt-12">
                        <button 
                          type="submit"
                          className="cubist-button flex items-center gap-3"
                        >
                          NEXT_CONFIG <ChevronRight size={20} />
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                    <div className="mb-8">
                      <div className="text-[10px] font-black text-primary tracking-[0.5em] uppercase mb-1">Step_02</div>
                      <h2 className="text-4xl font-black italic uppercase tracking-tighter">ORCHESTRATION_INPUT</h2>
                      <div className="h-1 bg-primary w-16 mt-2"></div>
                    </div>
                    
                    <div className="space-y-4">
                      <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest leading-relaxed">
                        Define the behavioral matrix for the AI agents. Describe architecture, state management, and aesthetic requirements.
                      </p>
                      <textarea 
                        autoFocus
                        required
                        value={requirements}
                        onChange={e => setRequirements(e.target.value)}
                        className="w-full min-h-48 p-6 border-2 border-border rounded-none bg-background focus:border-primary outline-none transition-colors resize-none font-bold text-sm leading-relaxed"
                        placeholder="e.g. Build a decentralized dashboard with real-time analytics using Cubist UI principles..."
                      />
                    </div>
                    
                    <div className="flex justify-between mt-12">
                      <button 
                        onClick={() => setStep(1)}
                        className="px-8 py-3 border-2 border-border font-black text-xs tracking-widest hover:bg-secondary hover:text-white transition-all uppercase"
                      >
                        BACK
                      </button>
                      <button 
                        onClick={startOrchestration}
                        disabled={!requirements.trim() || isGenerating}
                        className="cubist-button flex items-center gap-3 disabled:opacity-50"
                      >
                        START_GENESIS <Wand2 size={20} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center py-10"
                  >
                    <div className="relative mb-12">
                      <div className="size-32 border-8 border-primary/10 border-t-primary animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Bot size={48} className="text-primary animate-pulse" />
                      </div>
                    </div>
                    
                    <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-2">SYSTEM_SYNC</h2>
                    <p className="text-[10px] font-black tracking-widest text-primary h-6 uppercase">{activeAgent}</p>
                    
                    <div className="w-full space-y-3 max-w-sm mx-auto mt-10">
                      {['PLANNER', 'ARCHITECT', 'BACKEND', 'FRONTEND'].map((agent, i) => {
                        const isDone = activeAgent === 'NEXO_SYSTEM: READY' || activeAgent.includes(agent) || (i === 0 && (activeAgent.includes('ARCHITECT') || activeAgent.includes('BACKEND') || activeAgent.includes('FRONTEND')));
                        return (
                          <div key={agent} className={`flex items-center justify-between p-4 border-2 transition-all ${isDone ? 'border-primary bg-primary/5' : 'border-border opacity-50'}`}>
                            <span className="text-[10px] font-black tracking-widest uppercase">{agent}_AGENT</span>
                            {activeAgent.includes(agent) ? (
                              <Loader2 size={16} className="animate-spin text-primary" />
                            ) : isDone ? (
                              <Check size={16} className="text-primary" strokeWidth={4} />
                            ) : (
                              <div className="size-4 border-2 border-border" />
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
