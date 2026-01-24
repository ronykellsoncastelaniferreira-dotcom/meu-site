
import React, { useState } from 'react';
import { User, UserRole, UserStatus, Invitation } from '../types';

interface Props {
  currentUser: User;
  users: User[];
  invitations: Invitation[];
  onUpdateUsers: (u: User[]) => void;
  onUpdateInvitations: (i: Invitation[]) => void;
}

const UserManagement: React.FC<Props> = ({ currentUser, users, invitations, onUpdateUsers, onUpdateInvitations }) => {
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<UserRole>(UserRole.MEMBER);
  
  const isBoard = currentUser.role === UserRole.BOARD || currentUser.role === UserRole.FOUNDER;
  const isPrimary = currentUser.isPrimary || currentUser.role === UserRole.FOUNDER;

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;
    
    const newInvite: Invitation = {
      email: inviteEmail.toLowerCase().trim(),
      role: inviteRole,
      associationId: currentUser.associationId,
      invitedBy: currentUser.id
    };
    
    onUpdateInvitations([...invitations, newInvite]);
    setInviteEmail('');
    alert('Convite enviado! O usuário deve se cadastrar com este e-mail.');
  };

  const handleToggleTech = (userId: string, current: boolean) => {
    onUpdateUsers(users.map(u => u.id === userId ? { ...u, isTechAuthorized: !current } : u));
  };

  const handleApprove = (userId: string) => {
    onUpdateUsers(users.map(u => u.id === userId ? { ...u, status: UserStatus.APPROVED } : u));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
           <h2 className="text-4xl font-black text-slate-800 tracking-tighter">Gestão de Pessoas</h2>
           <p className="text-slate-500 font-bold mt-2">Convide membros e gerencie permissões da sua associação.</p>
        </div>
        
        {isPrimary && (
          <form onSubmit={handleInvite} className="bg-white p-4 rounded-[30px] border border-slate-200 flex gap-3 shadow-sm w-full md:w-auto">
             <input 
               type="email" 
               placeholder="E-mail do convidado" 
               value={inviteEmail}
               onChange={e => setInviteEmail(e.target.value)}
               className="px-6 py-3 bg-slate-50 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-500 w-full"
             />
             <select 
               value={inviteRole} 
               onChange={e => setInviteRole(e.target.value as UserRole)}
               className="px-4 py-3 bg-slate-50 rounded-2xl font-black text-sm"
             >
                <option value={UserRole.MEMBER}>MEMBER</option>
                <option value={UserRole.BOARD}>BOARD</option>
                <option value={UserRole.TECH_SUPPORT}>TECH</option>
             </select>
             <button type="submit" className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-black shadow-lg hover:bg-blue-700 active:scale-95 transition-all">
                CONVIDAR
             </button>
          </form>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden">
           <table className="w-full text-left">
              <thead className="bg-slate-50 border-b">
                 <tr>
                    <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Membro</th>
                    <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Papel</th>
                    <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Ações</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                 {users.map(u => (
                   <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-6">
                         <p className="font-black text-slate-800">{u.name}</p>
                         <p className="text-xs text-slate-400 font-bold">{u.email}</p>
                      </td>
                      <td className="px-8 py-6">
                         <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-tighter ${
                           u.role === UserRole.BOARD ? 'bg-blue-100 text-blue-700' :
                           u.role === UserRole.TECH_SUPPORT ? 'bg-slate-200 text-slate-700' :
                           'bg-emerald-100 text-emerald-700'
                         }`}>
                           {u.role}
                         </span>
                      </td>
                      <td className="px-8 py-6 flex gap-2">
                         {u.status === UserStatus.PENDING && isBoard && (
                           <button onClick={() => handleApprove(u.id)} className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-xl hover:bg-emerald-600 hover:text-white transition-all shadow-sm">
                             <i className="fa-solid fa-check"></i>
                           </button>
                         )}
                         {u.role === UserRole.TECH_SUPPORT && isBoard && (
                           <button 
                             onClick={() => handleToggleTech(u.id, !!u.isTechAuthorized)}
                             className={`px-4 py-2 rounded-xl text-[10px] font-black transition-all ${
                               u.isTechAuthorized ? 'bg-emerald-600 text-white shadow-lg' : 'bg-slate-100 text-slate-400'
                             }`}
                           >
                             {u.isTechAuthorized ? 'AUTORIZADO' : 'LIBERAR TÉCNICO'}
                           </button>
                         )}
                      </td>
                   </tr>
                 ))}
              </tbody>
           </table>
        </div>

        <div className="space-y-6">
           <div className="bg-slate-900 text-white p-8 rounded-[40px] shadow-xl">
              <h3 className="font-black text-xl mb-4">Convites Pendentes</h3>
              <div className="space-y-4">
                 {invitations.filter(i => i.associationId === currentUser.associationId).map((inv, idx) => (
                   <div key={idx} className="p-4 bg-white/5 rounded-2xl border border-white/10 flex justify-between items-center">
                      <div>
                         <p className="font-bold text-sm">{inv.email}</p>
                         <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{inv.role}</p>
                      </div>
                      <i className="fa-solid fa-clock-rotate-left text-slate-600"></i>
                   </div>
                 ))}
                 {invitations.length === 0 && <p className="text-slate-500 text-xs italic">Nenhum convite ativo.</p>}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
