
import React from 'react';
import { User, UserRole, UserStatus } from '../types';

interface UserManagementProps {
  currentUser: User;
  users: User[];
  onUpdateUsers: (users: User[]) => void;
}

const UserManagement: React.FC<UserManagementProps> = ({ currentUser, users, onUpdateUsers }) => {
  const isFounder = currentUser.role === UserRole.FOUNDER;

  const handleApprove = (userId: string) => {
    const updated = users.map(u => u.id === userId ? { ...u, status: UserStatus.APPROVED } : u);
    onUpdateUsers(updated);
  };

  const handleReject = (userId: string) => {
    const updated = users.map(u => u.id === userId ? { ...u, status: UserStatus.REJECTED } : u);
    onUpdateUsers(updated);
  };

  const handleRoleChange = (userId: string, role: UserRole) => {
    const updated = users.map(u => u.id === userId ? { ...u, role } : u);
    onUpdateUsers(updated);
  };

  // Helper to obscure sensitive email data if founder is viewing (PII Protection)
  const formatEmail = (email: string) => {
    if (!isFounder) return email;
    const [name, domain] = email.split('@');
    return `${name.substring(0, 2)}***@${domain}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Gestão de Membros</h2>
          {isFounder && (
            <p className="text-xs text-orange-600 font-bold flex items-center gap-1 mt-1">
              <i className="fa-solid fa-shield-halved"></i> MODO FUNDADOR: Dados sensíveis protegidos (LGPD)
            </p>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">Nome / E-mail</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">Papel</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-800">{user.name}</div>
                    <div className="text-sm text-slate-500 font-mono">{formatEmail(user.email)}</div>
                  </td>
                  <td className="px-6 py-4">
                    {(currentUser.role === UserRole.FOUNDER || currentUser.role === UserRole.BOARD) ? (
                      <select 
                        value={user.role}
                        disabled={user.role === UserRole.FOUNDER && user.id === 'founder-1'}
                        onChange={(e) => handleRoleChange(user.id, e.target.value as UserRole)}
                        className="bg-white border border-slate-300 rounded px-2 py-1 text-sm outline-none focus:ring-1 focus:ring-blue-500 font-bold text-slate-700"
                      >
                        <option value={UserRole.FOUNDER}>Fundador</option>
                        <option value={UserRole.BOARD}>Mesa Diretora</option>
                        <option value={UserRole.MEMBER}>Associado</option>
                        <option value={UserRole.TECH_SUPPORT}>Suporte Técnico</option>
                      </select>
                    ) : (
                      <span className="text-sm bg-slate-100 px-2 py-1 rounded text-slate-600 font-medium">
                        {user.role}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      user.status === UserStatus.APPROVED ? 'bg-emerald-100 text-emerald-700' :
                      user.status === UserStatus.PENDING ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {user.status === UserStatus.PENDING ? 'PENDENTE' : 
                       user.status === UserStatus.APPROVED ? 'APROVADO' : 'RECUSADO'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {user.status === UserStatus.PENDING && (
                        <>
                          <button 
                            onClick={() => handleApprove(user.id)}
                            className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Aprovar"
                          >
                            <i className="fa-solid fa-check"></i>
                          </button>
                          <button 
                            onClick={() => handleReject(user.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Recusar"
                          >
                            <i className="fa-solid fa-xmark"></i>
                          </button>
                        </>
                      )}
                      <button className="p-2 text-slate-400 hover:text-slate-600">
                        <i className="fa-solid fa-ellipsis-vertical"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
