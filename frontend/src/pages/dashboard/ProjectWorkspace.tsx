import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ChevronLeft, Play, Layout, Terminal, Bot, Sparkles, 
  Save, FolderPlus, FilePlus, Share2, Settings as SettingsIcon,
  X, Maximize2
} from 'lucide-react';
import useAuthStore from '../../store/authStore';
import FileTree from './components/FileTree';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectWorkspace() {
  const { id } = useParams();
  const { token, user } = useAuthStore();
  const [project, setProject] = useState<any>(null);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedFile, setSelectedFile] = useState<any>(null);
  const [openFiles, setOpenFiles] = useState<any[]>([]);
  const [terminalOutput, setTerminalOutput] = useState<string[]>(['> Initializing Libra Workspace...', '> Connecting to AI Orchestrator...']);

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
      if (data.files && data.files.length > 0) {
        setSelectedFile(data.files[0]);
        setOpenFiles([data.files[0]]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setTerminalOutput(prev => [...prev, `> Task: ${prompt}`, '> Analyzing project context...', '> Utilizing User API Key...']);
    
    try {
      const res = await fetch(`http://localhost:3001/api/projects/${id}/generate`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          prompt, 
          provider: 'openai' // Could be dynamic based on user keys
        })
      });
      
      const data = await res.json();
      if (data.success) {
        setTerminalOutput(prev => [...prev, '> Files generated successfully.', '> Syncing with workspace...']);
        // Add new files to project (mock)
        const newFiles = [...project.files, ...data.files.map((f: any, i: number) => ({ ...f, id: `gen-${Date.now()}-${i}`, type: 'file' }))];
        setProject({ ...project, files: newFiles });
      }
    } catch (err) {
      setTerminalOutput(prev => [...prev, '> ERROR: Generation failed.']);
    } finally {
      setIsGenerating(false);
      setPrompt('');
    }
  };

  const closeFile = (fileId: string) => {
    setOpenFiles(prev => prev.filter(f => f.id !== fileId));
    if (selectedFile?.id === fileId) {
      setSelectedFile(openFiles.find(f => f.id !== fileId) || null);
    }
  };

  const selectFile = (file: any) => {
    setSelectedFile(file);
    if (!openFiles.find(f => f.id === file.id)) {
      setOpenFiles([...openFiles, file]);
    }
  };

  if (!project) return (
    <div className="flex items-center justify-center h-screen bg-black">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent animate-spin"></div>
    </div>
  );

  return (
    <div className="flex flex-col h-screen bg-background text-foreground fixed inset-0 z-[100] selection:bg-primary selection:text-black">
      {/* Cubist Header */}
      <header className="h-16 border-b-2 border-border bg-card flex items-center px-6 justify-between shrink-0 relative z-20">
        <div className="flex items-center gap-6">
          <Link to="/projects" className="w-10 h-10 border-2 border-border flex items-center justify-center hover:bg-white/5 transition-colors">
            <ChevronLeft size={20} />
          </Link>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-primary tracking-[0.3em] uppercase">Project Instance</span>
            <span className="text-xl font-black italic tracking-tighter -mt-1">{project.name}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 border-2 border-border hover:border-primary text-xs font-black transition-all">
            <Share2 size={14} /> SHARE
          </button>
          <button className="bg-primary text-black px-6 py-2 border-2 border-black font-black text-xs flex items-center gap-2 hover:bg-secondary hover:text-white transition-all shadow-[4px_4px_0px_white]">
            <Play size={14} /> DEPLOY
          </button>
        </div>
      </header>

      {/* Main Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: File Tree (The "Main Folder" view) */}
        <div className="w-64 border-r-2 border-border bg-card flex flex-col shrink-0">
          <div className="p-4 border-b-2 border-border flex items-center justify-between">
            <span className="text-[10px] font-black tracking-widest text-muted-foreground uppercase">Explorer</span>
            <div className="flex gap-2">
              <button className="text-muted-foreground hover:text-primary"><FilePlus size={14} /></button>
              <button className="text-muted-foreground hover:text-primary"><FolderPlus size={14} /></button>
            </div>
          </div>
          <div className="flex-1 overflow-auto p-2 scrollbar-hide">
            <FileTree 
              files={project.files} 
              onFileSelect={selectFile} 
              selectedFileId={selectedFile?.id} 
            />
          </div>
          <div className="p-4 border-t-2 border-border bg-black/50">
            <div className="flex items-center gap-2 text-[10px] font-black text-muted-foreground mb-2 italic">
              <Sparkles size={10} className="text-primary" /> SYSTEM STATUS
            </div>
            <div className="h-1.5 bg-border overflow-hidden">
              <motion.div 
                animate={{ x: ['-100%', '100%'] }} 
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-1/2 h-full bg-primary" 
              />
            </div>
          </div>
        </div>

        {/* Center: Editor */}
        <div className="flex-1 flex flex-col border-r-2 border-border relative">
          <div className="h-12 border-b-2 border-border flex items-center bg-card px-4 gap-2 overflow-x-auto scrollbar-hide">
            {openFiles.map(file => (
              <div 
                key={file.id}
                onClick={() => setSelectedFile(file)}
                className={`h-full px-4 flex items-center gap-3 text-xs font-bold cursor-pointer transition-all border-b-2 ${
                  selectedFile?.id === file.id 
                    ? 'border-primary text-primary bg-primary/5' 
                    : 'border-transparent text-muted-foreground hover:bg-white/5'
                }`}
              >
                {file.name}
                <X 
                  size={12} 
                  className="hover:text-white" 
                  onClick={(e) => { e.stopPropagation(); closeFile(file.id); }} 
                />
              </div>
            ))}
          </div>
          
          <div className="flex-1 bg-black p-0 relative overflow-hidden">
            {selectedFile ? (
              <textarea
                value={selectedFile.content}
                onChange={(e) => {
                  const newFiles = project.files.map((f: any) => 
                    f.id === selectedFile.id ? { ...f, content: e.target.value } : f
                  );
                  setProject({ ...project, files: newFiles });
                  setSelectedFile({ ...selectedFile, content: e.target.value });
                }}
                className="w-full h-full p-8 bg-transparent text-white font-mono text-sm resize-none outline-none custom-scrollbar"
                spellCheck={false}
              />
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground font-black italic uppercase tracking-widest opacity-20">
                No File Selected
              </div>
            )}
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="p-2 border-2 border-border bg-card text-muted-foreground hover:text-white transition-colors">
                <Maximize2 size={16} />
              </button>
              <button className="p-2 border-2 border-border bg-card text-muted-foreground hover:text-primary transition-colors">
                <Save size={16} />
              </button>
            </div>
          </div>

          {/* Terminal / AI Input */}
          <div className="h-64 border-t-2 border-border flex flex-col bg-card">
            <div className="h-10 border-b-2 border-border flex items-center px-4 justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                  <Terminal size={14} /> TERMINAL_STDOUT
                </div>
                <div className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest bg-primary/10 px-2 py-0.5">
                  <Bot size={12} /> AI_AGENT_ACTIVE
                </div>
              </div>
              <button className="text-muted-foreground hover:text-white"><X size={14} /></button>
            </div>
            <div className="flex-1 flex overflow-hidden">
              <div className="flex-1 p-4 font-mono text-[11px] text-green-400 overflow-auto scrollbar-hide bg-black/50">
                {terminalOutput.map((line, i) => <div key={i}>{line}</div>)}
              </div>
              <div className="w-96 border-l-2 border-border p-4 bg-background/50 backdrop-blur-sm">
                <div className="text-[10px] font-black mb-2 text-muted-foreground uppercase">AI Command Center</div>
                <textarea 
                  value={prompt}
                  onChange={e => setPrompt(e.target.value)}
                  placeholder="Ask Libra to build something..."
                  className="w-full h-24 bg-background border-2 border-border p-3 text-xs font-bold resize-none outline-none focus:border-primary transition-colors"
                />
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full mt-3 bg-secondary text-white border-2 border-black font-black text-[10px] py-2 uppercase tracking-widest shadow-[3px_3px_0px_black] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all disabled:opacity-50"
                >
                  {isGenerating ? 'ORCHESTRATING...' : 'GENERATE COMPONENT'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Preview (Hidden for focus, or minimized) */}
        <div className="w-80 border-l-2 border-border bg-card flex flex-col shrink-0">
          <div className="p-4 border-b-2 border-border bg-primary/10">
            <div className="text-[10px] font-black text-primary tracking-widest uppercase mb-1">Live Preview</div>
            <div className="text-xs font-bold italic truncate">{project.name}_v1.0.local</div>
          </div>
          <div className="flex-1 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full h-full border-2 border-dashed border-border flex items-center justify-center text-center p-6">
              <div className="text-[10px] font-black text-muted-foreground uppercase leading-relaxed">
                <Layout size={32} className="mx-auto mb-4 opacity-30" />
                Preview Engine Initializing<br/>
                <span className="text-primary">Waiting for build...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
