import { Globe, LogOut } from 'lucide-react';
import useAuthStore from '../store/authStore';

export default function Topbar() {
  const { logout, user } = useAuthStore();

  return (
    <header className="h-14 border-b border-border flex items-center justify-between px-4 lg:px-6 bg-card shrink-0">
      <div className="font-semibold text-lg max-md:hidden">SaaS Platform</div>
      {/* Mobile toggle placeolder if needed */}
      <div className="md:hidden">Libra AI</div>

      <div className="flex gap-4 items-center ms-auto">
        {/* Language selector (mock) */}
        <div className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground cursor-pointer">
          <Globe size={16} />
          <span>EN</span>
        </div>

        {/* Region indicator */}
        <span className="text-xs font-medium bg-secondary text-secondary-foreground px-2 py-1 rounded border border-border">
          EU Region
        </span>

        {/* User Dropdown / Logout */}
        <div className="flex items-center gap-3 border-l border-border pl-4">
          <span className="text-sm font-medium hidden sm:block">{user?.email}</span>
          <button 
            onClick={logout}
            className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded transition-colors"
            title="Log out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
