import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardOverview from './pages/dashboard/Overview';
import Projects from './pages/dashboard/Projects';
import ProjectWorkspace from './pages/dashboard/ProjectWorkspace';
import Teams from './pages/dashboard/Teams';
import Billing from './pages/dashboard/Billing';
import Integrations from './pages/dashboard/Integrations';
import Settings from './pages/dashboard/Settings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Protected Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="teams" element={<Teams />} />
          <Route path="billing" element={<Billing />} />
          <Route path="integrations" element={<Integrations />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        
        <Route path="/projects" element={<DashboardLayout />}>
          <Route index element={<Projects />} />
        </Route>

        <Route path="/teams" element={<Navigate to="/dashboard/teams" replace />} />
        <Route path="/billing" element={<Navigate to="/dashboard/billing" replace />} />
        <Route path="/integrations" element={<Navigate to="/dashboard/integrations" replace />} />
        <Route path="/settings" element={<Navigate to="/dashboard/settings" replace />} />

        <Route path="/projects/:id" element={<ProjectWorkspace />} />

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
