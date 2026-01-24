
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, UserRole, UserStatus, Association, Invitation } from '../types';

interface LoginProps {
  users: User[];
  associations: Association[];
  invitations: Invitation[];
  onLogin: (user: User) => void;
  onUpdateUsers: (users: User[]) => void;
  onUpdateAssociations: (associations: Association[]) => void;
}

const LoginPage: React.FC<LoginProps> = ({ users, associations, invitations, onLogin, onUpdateUsers, onUpdateAssociations }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const FOUNDER_EMAIL = 'ronyf4628@gmail.com';

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const loginEmail = email.toLowerCase().trim();

    // 1. Founder Logic
    if (loginEmail === FOUNDER_EMAIL) {
      let founder = users.find(u => u.email.toLowerCase() === FOUNDER_EMAIL);
      if (!founder) {
        founder = {
          id: 'founder-master',
          name: 'Rony (Founder)',
          email: FOUNDER_EMAIL,
          role: UserRole.FOUNDER,
          status: UserStatus.APPROVED,
          joinedAt: new Date().toISOString(),
          paymentStatus: 'UP_TO_DATE',
          associationId: 'platform_core'
        };
        onUpdateUsers([...users, founder]);
      }
      onLogin(founder);
      return;
    }

    // 2. Normal User Login
    const user = users.find(u => u.email.toLowerCase() === loginEmail);
    if (!user) {
      setError('E-mail não cadastrado. Se você foi convidado, use o e-mail do convite.');
      return;
    }

    // Check Tech Authorization
    if (user.role === UserRole.TECH_SUPPORT && !user.isTechAuthorized) {
      setError('Acesso negado: O Suporte Técnico precisa de autorização ativa da Mesa Diretora.');
      return;
    }

    onLogin(user);
  };

  const handleRoleButton = (role: UserRole) => {
    // Logic for demo/testing or filtered login
    const user = users.find(u => u.role === role && u.status === UserStatus.APPROVED);
    if (user) onLogin(user);
    else setError(`Nenhum usuário com papel ${role} disponível.`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-900 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800 to-black">
      <div className="w-full max-w-lg">
        <div className="bg-white p-10 md:p-14 rounded-[50px] shadow-2xl space-y-10">
          <div className="text-center">
             <div className="w-24 h-24 bg-blue-600 text-white rounded-[35px] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/20 transform rotate-3">
               <i className="fa-solid fa-handshake-angle text-5xl"></i>
             </div>
             <h1 className="text-4xl font-black text-slate-800 tracking-tight">GPA Pro Platform</h1>
             <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mt-3">Gestão Multiassociações</p>
          </div>

          {/* Mandatory Role Buttons */}
          <div className="grid grid-cols-1 gap-4">
            <button 
              onClick={() => handleRoleButton(UserRole.BOARD)}
              className="flex items-center justify-between p-6 bg-slate-50 hover:bg-blue-600 hover:text-white border-2 border-slate-100 rounded-[30px] transition-all group active:scale-95 shadow-sm"
            >
              <div className="flex items-center gap-5">
                 <div className="w-12 h-12 bg-blue-100 text-blue-600 group-hover:bg-white/20 group-hover:text-white rounded-2xl flex items-center justify-center">
                    <i className="fa-solid fa-building-columns text-xl"></i>
                 </div>
                 <span className="font-black text-lg">Mesa Diretora</span>
              </div>
              <i className="fa-solid fa-arrow-right opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"></i>
            </button>

            <button 
              onClick={() => handleRoleButton(UserRole.MEMBER)}
              className="flex items-center justify-between p-6 bg-slate-50 hover:bg-emerald-600 hover:text-white border-2 border-slate-100 rounded-[30px] transition-all group active:scale-95 shadow-sm"
            >
              <div className="flex items-center gap-5">
                 <div className="w-12 h-12 bg-emerald-100 text-emerald-600 group-hover:bg-white/20 group-hover:text-white rounded-2xl flex items-center justify-center">
                    <i className="fa-solid fa-user-group text-xl"></i>
                 </div>
                 <span className="font-black text-lg">Associado</span>
              </div>
              <i className="fa-solid fa-arrow-right opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"></i>
            </button>

            <button 
              onClick={() => handleRoleButton(UserRole.TECH_SUPPORT)}
              className="flex items-center justify-between p-6 bg-slate-50 hover:bg-slate-800 hover:text-white border-2 border-slate-100 rounded-[30px] transition-all group active:scale-95 shadow-sm"
            >
              <div className="flex items-center gap-5">
                 <div className="w-12 h-12 bg-slate-200 text-slate-700 group-hover:bg-white/20 group-hover:text-white rounded-2xl flex items-center justify-center">
                    <i className="fa-solid fa-microchip text-xl"></i>
                 </div>
                 <span className="font-black text-lg">Suporte Técnico</span>
              </div>
              <i className="fa-solid fa-arrow-right opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"></i>
            </button>
          </div>

          <form onSubmit={handleManualLogin} className="space-y-6 pt-6 border-t border-slate-100">
             <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Acesso por E-mail</label>
                <input 
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-8 py-5 bg-slate-50 border-2 border-slate-100 rounded-[25px] font-bold outline-none focus:border-blue-500 focus:bg-white transition-all text-slate-800"
                  placeholder="seu@email.com"
                />
             </div>
             {error && <div className="text-red-500 text-xs font-bold text-center px-4 animate-shake">{error}</div>}
             <button type="submit" className="w-full bg-slate-900 text-white py-6 rounded-[30px] font-black text-xl hover:bg-black transition-all shadow-xl shadow-slate-900/10 active:scale-95">
                Entrar no Painel
             </button>
          </form>

          <div className="text-center space-y-4">
             <Link to="/registrar" className="text-blue-600 font-black text-sm uppercase tracking-wider block hover:underline">
               Criar Nova Associação (Usuário Primário)
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
