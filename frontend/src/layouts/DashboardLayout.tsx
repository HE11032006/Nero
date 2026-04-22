import { Outlet, Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { motion } from 'framer-motion';

export default function DashboardLayout() {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden text-foreground selection:bg-primary selection:text-black">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div 
          animate={{ 
            rotate: [0, 90, 180, 270, 360],
            x: [0, 100, 0, -100, 0],
            y: [0, -50, 50, -50, 0]
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 border-[1px] border-primary/10 rotate-12"
        />
        <motion.div 
          animate={{ 
            rotate: [360, 270, 180, 90, 0],
            x: [0, -80, 0, 80, 0],
            y: [0, 40, -40, 40, 0]
          }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -left-1/4 w-2/3 h-2/3 border-[1px] border-secondary/10 -rotate-12"
        />
      </div>

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative z-10 bg-background/50 backdrop-blur-[2px]">
        <Topbar />

        {/* Dynamic Content Area */}
        <div className="flex-1 overflow-auto custom-scrollbar">
          <div className="p-6 md:p-10 lg:p-12 mx-auto max-w-7xl w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Outlet />
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
