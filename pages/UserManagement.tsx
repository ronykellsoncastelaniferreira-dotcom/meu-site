
import React from 'react';
import { User, UserRole, UserStatus } from '../types';

interface UserManagementProps {
  currentUser: User;
  users: User[];
  onUpdateUsers: (users: User[]) => void;
}

const UserManagement: React.FC<UserManagementProps> = ({ currentUser, users, onUpdateUsers }) => {
  const isFounder = currentUser.role === UserRole.FOUNDER;
  const isBoard = currentUser.role === UserRole.BOARD || isFounder;

  const handleApprove = (userId: string) => {
    const updated = users.map(u => u.id === userId ? { ...u, status: UserStatus.APPROVED } : u);
    onUpdateUsers(updated);
  };

  const handleReject = (userId: string) => {
    const updated = users.map(u => u.id === userId ? { ...u, status: UserStatus.REJECTED } : u);
    onUpdateUsers(updated);
  };

  const handleRoleChange = (userId: string, role: UserRole) => {
    // Only Board or Founder can change roles
    if (!isBoard) return;
    const updated = users.map(u => u.id === userId ? { ...u, role } : u);
    onUpdateUsers(updated);
  };

  const formatEmail = (email: string) => {
    if (!isFounder) return email;
    const [name, domain] = email.split('@');
    return `${name.substring(0, 2)}***@${domain}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Gestão de Membros</h2>
          <p className="text-slate-500 font-medium">Controle de admissão, autorização técnica e atribuição de papéis.</p>
        </div>
        {isBoard && (
           <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 border border-blue-100">
             <i className="fa-solid fa-shield-check"></i> ACESSO ADMINISTRATIVO
           </div>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Nome / Identidade</th>
                <th className="px-6 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Papel & Autoridade</th>
                <th className="px-6 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Situação</th>
                <th className="px-6 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-5">
                    <div className="font-bold text-slate-800 text-lg">{user.name}</div>
                    <div className="text-sm text-slate-500 font-mono tracking-tight">{formatEmail(user.email)}</div>
                  </td>
                  <td className="px-6 py-5">
                    {isBoard ? (
                      <select 
                        value={user.role}
                        disabled={user.role === UserRole.FOUNDER && user.email === 'ronyf4628@gmail.com'}
                        onChange={(e) => handleRoleChange(user.id, e.target.value as UserRole)}
                        className="bg-white border-2 border-slate-100 rounded-xl px-3 py-2 text-sm font-black text-slate-700 outline-none focus:border-blue-500 transition-all"
                      >
                        <option value={UserRole.BOARD}>Mesa Diretora</option>
                        <option value={UserRole.MEMBER}>Associado</option>
                        <option value={UserRole.TECH_SUPPORT}>Suporte Técnico</option>
                      </select>
                    ) : (
                      <span className="text-xs font-black bg-slate-100 px-3 py-1.5 rounded-lg text-slate-600 uppercase tracking-widest">
                        {user.role}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-4 py-2 rounded-2xl text-xs font-black tracking-widest ${
                      user.status === UserStatus.APPROVED ? 'bg-emerald-50 text-emerald-600' :
                      user.status === UserStatus.PENDING ? 'bg-amber-50 text-amber-600' :
                      'bg-red-50 text-red-600'
                    }`}>
                      {user.status === UserStatus.PENDING ? 'EM ANÁLISE' : 
                       user.status === UserStatus.APPROVED ? 'AUTORIZADO' : 'RECUSADO'}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex gap-2">
                      {user.status === UserStatus.PENDING && isBoard && (
                        <>
                          <button 
                            onClick={() => handleApprove(user.id)}
                            className="w-10 h-10 flex items-center justify-center bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-xl transition-all shadow-sm"
                            title="Autorizar"
                          >
                            <i className="fa-solid fa-check"></i>
                          </button>
                          <button 
                            onClick={() => handleReject(user.id)}
                            className="w-10 h-10 flex items-center justify-center bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-xl transition-all shadow-sm"
                            title="Recusar"
                          >
                            <i className="fa-solid fa-xmark"></i>
                          </button>
                        </>
                      )}
                      {user.role === UserRole.TECH_SUPPORT && user.status === UserStatus.APPROVED && isBoard && (
                        <span className="text-[10px] font-black text-blue-500 flex items-center gap-1 bg-blue-50 px-2 py-1 rounded-lg">
                           <i className="fa-solid fa-screwdriver-wrench"></i> Técnico Ativo
                        </span>
                      )}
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
