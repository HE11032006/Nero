import React, { useState } from 'react';
import { UserPlus, Mail, Shield, Trash2, CheckCircle2 } from 'lucide-react';

export default function Teams() {
  const [members, setMembers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Developer', status: 'Active' },
  ]);

  const [showInvite, setShowInvite] = useState(false);
  const [newEmail, setNewEmail] = useState('');

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail) return;
    
    const newMember = {
      id: Date.now(),
      name: newEmail.split('@')[0],
      email: newEmail,
      role: 'Developer',
      status: 'Pending'
    };
    
    setMembers([...members, newMember]);
    setNewEmail('');
    setShowInvite(false);
  };

  const removeMember = (id: number) => {
    setMembers(members.filter(m => m.id !== id));
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Team Management</h1>
          <p className="text-muted-foreground mt-1">Manage your team members and their access levels.</p>
        </div>
        <button 
          onClick={() => setShowInvite(true)}
          className="bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/20"
        >
          <UserPlus size={18} /> Invite Member
        </button>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-secondary/30 text-muted-foreground text-xs uppercase tracking-widest border-b border-border">
              <tr>
                <th className="px-8 py-4 font-bold">User</th>
                <th className="px-8 py-4 font-bold">Role</th>
                <th className="px-8 py-4 font-bold">Status</th>
                <th className="px-8 py-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {members.map(member => (
                <tr key={member.id} className="hover:bg-secondary/10 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-foreground">{member.name}</div>
                        <div className="text-xs text-muted-foreground">{member.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <Shield size={14} className={member.role === 'Admin' ? 'text-primary' : 'text-muted-foreground'} />
                      <span className={`text-sm font-medium ${member.role === 'Admin' ? 'text-primary' : 'text-foreground'}`}>
                        {member.role}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-1.5 text-sm">
                      <span className={`w-2 h-2 rounded-full ${member.status === 'Active' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-yellow-500 animate-pulse'}`}></span> 
                      <span className={member.status === 'Active' ? 'text-foreground' : 'text-muted-foreground'}>
                        {member.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button 
                      onClick={() => removeMember(member.id)}
                      className="text-muted-foreground hover:text-destructive p-2 rounded-lg hover:bg-destructive/10 transition-all"
                      title="Remove Member"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      {showInvite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <div className="bg-card w-full max-w-md border border-border rounded-2xl shadow-2xl p-6">
            <h2 className="text-xl font-bold mb-2">Invite New Member</h2>
            <p className="text-sm text-muted-foreground mb-6">They will receive an email to join your workspace.</p>
            
            <form onSubmit={handleInvite}>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                    <input 
                      type="email" 
                      required
                      autoFocus
                      value={newEmail}
                      onChange={e => setNewEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-border rounded-xl bg-background focus:border-primary outline-none"
                      placeholder="colleague@company.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">Role</label>
                  <select className="w-full p-2.5 border border-border rounded-xl bg-background outline-none">
                    <option>Developer</option>
                    <option>Viewer</option>
                    <option>Admin</option>
                  </select>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 mt-8">
                <button 
                  type="button" 
                  onClick={() => setShowInvite(false)}
                  className="px-4 py-2 rounded-xl border border-border hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-primary text-primary-foreground px-6 py-2 rounded-xl font-bold hover:opacity-90 shadow-lg shadow-primary/20"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

