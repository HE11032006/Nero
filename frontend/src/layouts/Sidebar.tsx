import { Link, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import { 
  LayoutDashboard, FolderKanban, PlusSquare, Users, CreditCard, 
  MonitorSmartphone, Plug, BookOpen, Code, HelpCircle, LifeBuoy,
  Settings as SettingsIcon, LogOut
} from 'lucide-react';
import { motion } from 'framer-motion';

const mainNavItems = [
  { title: 'DASHBOARD', url: '/dashboard', icon: LayoutDashboard },
  { title: 'PROJECTS', url: '/projects', icon: FolderKanban },
  { title: 'NEW PROJECT', url: '/projects/new', icon: PlusSquare },
  { title: 'TEAMS', url: '/teams', icon: Users },
  { title: 'INTEGRATIONS', url: '/integrations', icon: Plug },
  { title: 'SETTINGS', url: '/settings', icon: SettingsIcon },
];

const helpNavItems = [
  { title: 'DOCS', url: 'https://docs.libra.dev', icon: BookOpen, external: true },
  { title: 'GITHUB', url: 'https://github.com/nextify-limited/libra', icon: Code, external: true },
];

export default function Sidebar() {
  const { user, logout } = useAuthStore();
  const location = useLocation();

  return (
    <aside className="w-full md:w-64 bg-background border-r-2 border-border flex flex-col h-full shrink-0 relative z-10">
      {/* Cubist Logo */}
      <div className="p-6 border-b-2 border-border flex items-center gap-3 bg-card relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rotate-45 translate-x-8 -translate-y-8 group-hover:bg-primary/20 transition-colors"></div>
        <div className="w-10 h-10 border-2 border-primary relative flex items-center justify-center font-black text-xl text-primary">
          <div className="absolute inset-0 bg-primary/20 -translate-x-1 -translate-y-1"></div>
          <span className="relative z-10">L</span>
        </div>
        <div className="flex flex-col">
          <span className="font-black text-xl tracking-tighter text-foreground italic">LIBRA</span>
          <span className="text-[10px] font-bold text-primary tracking-[0.2em] -mt-1">SYSTEM 1.0</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 scrollbar-hide">
        <nav className="space-y-2 px-4">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.url || (item.url !== '/dashboard' && location.pathname.startsWith(item.url));
            
            return (
              <Link 
                key={item.title} 
                to={item.url} 
                className="group relative block"
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeNav"
                    className="absolute inset-0 bg-primary border-2 border-black -rotate-1"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                <div className={`relative z-10 flex items-center gap-4 px-4 py-3 text-xs font-black tracking-widest transition-all ${
                  isActive 
                    ? 'text-black' 
                    : 'text-muted-foreground hover:text-foreground hover:translate-x-1'
                }`}>
                  <Icon size={18} strokeWidth={isActive ? 3 : 2} />
                  {item.title}
                </div>
              </Link>
            )
          })}
        </nav>

        <div className="mt-12 px-6 mb-4">
          <div className="h-[2px] bg-border w-12 mb-4"></div>
          <div className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Resources</div>
        </div>
        
        <nav className="space-y-2 px-4">
          {helpNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <a 
                key={item.title} 
                href={item.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 px-4 py-2 text-[10px] font-bold text-muted-foreground hover:text-primary transition-colors group uppercase tracking-wider"
              >
                <div className="w-8 h-8 border border-border group-hover:border-primary flex items-center justify-center transition-colors">
                  <Icon size={14} />
                </div>
                {item.title}
              </a>
            )
          })}
        </nav>
      </div>

      {/* User & Session */}
      <div className="mt-auto border-t-2 border-border p-4 bg-card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 border-2 border-accent bg-background p-0.5">
            <div className="w-full h-full bg-accent flex items-center justify-center text-white font-black">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-black text-foreground truncate uppercase">{user?.name || 'User'}</p>
            <p className="text-[10px] font-medium text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
        
        <button 
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 py-2 border-2 border-destructive/30 text-destructive text-[10px] font-black uppercase tracking-widest hover:bg-destructive hover:text-white transition-all"
        >
          <LogOut size={14} />
          LOG OUT SESSION
        </button>
      </div>
    </aside>
  );
}
