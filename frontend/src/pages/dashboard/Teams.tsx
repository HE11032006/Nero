export default function Teams() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Team Management</h1>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded font-medium hover:opacity-90">
          Invite Member
        </button>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-secondary/50 text-muted-foreground text-sm border-b border-border">
              <tr>
                <th className="px-6 py-3 font-medium">User</th>
                <th className="px-6 py-3 font-medium">Role</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-6 py-4">
                  <div className="font-medium text-foreground">John Doe</div>
                  <div className="text-sm text-muted-foreground">john@example.com</div>
                </td>
                <td className="px-6 py-4">
                  <span className="bg-primary/10 text-primary text-xs font-medium px-2 py-1 rounded">Admin</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5 text-sm">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span> Active
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-muted-foreground hover:text-foreground text-sm font-medium">Edit</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
