import useAuthStore from '../../store/authStore';

export default function DashboardOverview() {
  const { user } = useAuthStore();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Welcome, {user?.name || 'User'}!</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Placeholder cards */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-medium text-muted-foreground mb-2">Active Projects</h3>
          <p className="text-3xl font-bold">0</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-medium text-muted-foreground mb-2">Team Members</h3>
          <p className="text-3xl font-bold">1</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-medium text-muted-foreground mb-2">AI Usage</h3>
          <p className="text-3xl font-bold">0%</p>
        </div>
      </div>
    </div>
  );
}
