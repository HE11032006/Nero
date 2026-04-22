import { Link, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import { 
  LayoutDashboard, FolderKanban, PlusSquare, Users, CreditCard, 
  MonitorSmartphone, Plug, BookOpen, Code, HelpCircle, LifeBuoy
} from 'lucide-react';

const mainNavItems = [
  { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
  { title: 'Projects', url: '/projects', icon: FolderKanban },
  { title: 'Create Project', url: '/projects/new', icon: PlusSquare },
  { title: 'Teams', url: '/teams', icon: Users },
  { title: 'Billing', url: '/billing', icon: CreditCard },
  { title: 'Sessions', url: '/sessions', icon: MonitorSmartphone },
  { title: 'Integrations', url: '/integrations', icon: Plug },
];

const helpNavItems = [
  { title: 'Documentation', url: 'https://docs.libra.dev', icon: BookOpen, external: true },
  { title: 'GitHub', url: 'https://github.com/nextify-limited/libra', icon: Code, external: true },
  { title: 'Support', url: '/support', icon: LifeBuoy },
  { title: 'Help Center', url: '/help', icon: HelpCircle },
];

export default function Sidebar() {
  const { user } = useAuthStore();
  const location = useLocation();

  return (
    <aside className="w-full md:w-64 bg-card border-r border-border flex flex-col h-full shrink-0">
      <div className="p-4 border-b border-border flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground font-bold">L</div>
        <span className="font-bold text-xl text-foreground">Libra AI</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-2">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.startsWith(item.url) && item.url !== '/dashboard' || location.pathname === item.url;
            return (
              <Link 
                key={item.title} 
                to={item.url} 
                className={`flex items-center gap-3 px-3 py-2 rounded text-sm font-medium transition-colors ${
                  isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                <Icon size={18} />
                {item.title}
              </Link>
            )
          })}
        </nav>

        <div className="mt-8 px-4 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Resources
        </div>
        <nav className="space-y-1 px-2">
          {helpNavItems.map((item) => {
            const Icon = item.icon;
            if (item.external) {
              return (
                <a 
                  key={item.title} 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-3 py-2 rounded text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <Icon size={18} />
                  {item.title}
                </a>
              )
            }
            const isActive = location.pathname.startsWith(item.url);
            return (
              <Link 
                key={item.title} 
                to={item.url} 
                className={`flex items-center gap-3 px-3 py-2 rounded text-sm font-medium transition-colors ${
                  isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                <Icon size={18} />
                {item.title}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="mt-auto border-t border-border p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-semibold">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{user?.name || 'User'}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
