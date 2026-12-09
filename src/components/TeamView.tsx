import { useState } from 'react';
import { Organization, TeamMember } from '../types/carbon';

interface TeamViewProps {
  activeOrg: Organization;
  members: TeamMember[];
  onInviteMember: (member: Omit<TeamMember, 'id' | 'initials'>) => void;
  onResetSampleData: () => void;
}

export function TeamView({
  activeOrg,
  members,
  onInviteMember,
  onResetSampleData,
}: TeamViewProps) {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [permissions, setPermissions] = useState<TeamMember['permissions']>('Analyst');

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onInviteMember({
      name: name.trim(),
      role: role.trim() || 'Sustainability Contributor',
      email: email.trim(),
      permissions,
    });
    setName('');
    setRole('');
    setEmail('');
    setPermissions('Analyst');
    setInviteOpen(false);
  };

  return (
    <main className="p-6 sm:p-8 flex flex-col gap-6 max-w-6xl w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
            Team &amp; Organization Access
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant mt-1">
            {activeOrg.name} · {activeOrg.sector} · {members.length} active seats
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onResetSampleData}
            className="px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[13px] font-semibold hover:bg-surface-container transition-colors cursor-pointer"
          >
            Reset Sample Data
          </button>
          <button
            type="button"
            onClick={() => setInviteOpen(true)}
            className="inline-flex items-center px-4 py-2 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
          >
            Invite Member
          </button>
        </div>
      </div>

      <div className="w-full overflow-x-auto bg-surface-elevated border border-outline rounded">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline bg-surface-container">
              <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant">
                Member
              </th>
              <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant">
                Title / Function
              </th>
              <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant">
                Email
              </th>
              <th className="py-3 px-4 font-label text-[12px] font-semibold text-on-surface-variant">
                Permission Level
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {members.map((m) => (
              <tr key={m.id} className="hover:bg-surface transition-colors">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-sm bg-surface-container border border-outline text-on-surface flex items-center justify-center font-label text-[12px] font-semibold shrink-0">
                      {m.initials}
                    </div>
                    <span className="font-body text-[15px] font-medium text-on-surface">{m.name}</span>
                  </div>
                </td>
                <td className="py-4 px-4 font-body text-[14px] text-on-surface-variant">{m.role}</td>
                <td className="py-4 px-4 font-body text-[13px] text-on-surface-variant">{m.email}</td>
                <td className="py-4 px-4">
                  <span
                    className={`font-label text-[13px] ${
                      m.permissions === 'Admin'
                        ? 'font-semibold text-primary'
                        : 'font-medium text-on-surface-variant'
                    }`}
                  >
                    {m.permissions}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {inviteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="invite-modal-title"
        >
          <form
            onSubmit={handleInviteSubmit}
            className="bg-surface-elevated border border-outline rounded max-w-md w-full p-6 flex flex-col gap-4"
          >
            <div className="border-b border-outline pb-3">
              <h3 id="invite-modal-title" className="font-title text-[18px] font-semibold text-on-surface">
                Invite Team Member
              </h3>
              <p className="font-body text-[13px] text-on-surface-variant">
                Grant workspace access for {activeOrg.name}.
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-[13px] font-medium text-on-surface-variant">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan Mercer"
                className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-[13px] font-medium text-on-surface-variant">
                Role / Title
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Sustainability Controller"
                className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-[13px] font-medium text-on-surface-variant">
                Work Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan.mercer@company.com"
                className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-[13px] font-medium text-on-surface-variant">
                Permission Level
              </label>
              <select
                value={permissions}
                onChange={(e) => setPermissions(e.target.value as TeamMember['permissions'])}
                className="px-3 py-2 rounded-sm border border-outline-strong bg-surface text-on-surface text-[14px] focus:border-primary focus:outline-none"
              >
                <option value="Admin">Admin</option>
                <option value="Trader">Trader</option>
                <option value="Analyst">Analyst</option>
                <option value="Auditor">Auditor</option>
              </select>
            </div>
            <div className="flex justify-end gap-3 pt-2 border-t border-outline">
              <button
                type="button"
                onClick={() => setInviteOpen(false)}
                className="px-4 py-2 rounded-sm border border-outline-strong bg-surface-elevated text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-sm bg-accent text-on-accent font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary cursor-pointer"
              >
                Add Member
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
