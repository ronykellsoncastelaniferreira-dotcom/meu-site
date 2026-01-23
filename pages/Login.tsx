
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, UserRole, UserStatus, AssociationConfig } from '../types';

interface LoginProps {
  config: AssociationConfig;
  onLogin: (user: User) => void;
  users: User[];
  onUpdateUsers: (users: User[]) => void;
}

const LoginPage: React.FC<LoginProps> = ({ config, onLogin, users, onUpdateUsers }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const FOUNDER_EMAIL = 'ronyf4628@gmail.com';

  const handleRoleLogin = (role: UserRole) => {
    // For testing existing mock users
    const user = users.find(u => u.role === role && u.status === UserStatus.APPROVED);
    if (user) {
      onLogin(user);
      navigate('/');
    } else {
      setError(`Nenhum usuário com papel ${role} disponível no sistema.`);
    }
  };

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Especial Logic for Founder Email
    if (email === FOUNDER_EMAIL) {
      let founderUser = users.find(u => u.email === FOUNDER_EMAIL);
      
      if (!founderUser) {
        // Auto-create founder if doesn't exist
        founderUser = {
          id: 'founder-primary',
          name: 'Fundador Principal',
          email: FOUNDER_EMAIL,
          role: UserRole.FOUNDER,
          status: UserStatus.APPROVED,
          joinedAt: new Date().toISOString(),
          paymentStatus: 'UP_TO_DATE'
        };
        onUpdateUsers([...users, founderUser]);
      } else {
        // Ensure role and status are correct even if modified manually in store
        if (founderUser.role !== UserRole.FOUNDER || founderUser.status !== UserStatus.APPROVED) {
          founderUser = { ...founderUser, role: UserRole.FOUNDER, status: UserStatus.APPROVED };
          onUpdateUsers(users.map(u => u.email === FOUNDER_EMAIL ? founderUser! : u));
        }
      }

      onLogin(founderUser);
      navigate('/');
      return;
    }

    const user = users.find(u => u.email === email);
    if (!user) {
      setError('E-mail não cadastrado em nossa base.');
      return;
    }
    if (user.status !== UserStatus.APPROVED && user.role !== UserRole.FOUNDER) {
      setError('Seu cadastro está em análise. Aguarde a aprovação da Mesa Diretora.');
      return;
    }
    onLogin(user);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-100">
      <div className="w-full max-w-md">
        <div className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-200">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 text-white rounded-3xl shadow-xl mb-6 transform hover:rotate-6 transition-transform">
              <i className="fa-solid fa-handshake text-4xl"></i>
            </div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">{config.name}</h1>
            <p className="text-slate-500 mt-2 font-medium">Gestão Associativa Profissional</p>
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-200"></span></div>
            <div className="relative flex justify-center text-xs uppercase font-bold"><span className="bg-white px-4 text-slate-400">Entre com sua conta</span></div>
          </div>

          <form onSubmit={handleManualLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">E-mail</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-3 border border-slate-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium"
                placeholder="seu@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Senha</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-3 border border-slate-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-bold flex items-center gap-2 animate-shake">
                <i className="fa-solid fa-circle-exclamation"></i> {error}
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-slate-800 text-white py-4 rounded-2xl font-bold hover:bg-slate-900 transition-all shadow-lg active:scale-95"
            >
              Acessar Painel
            </button>
          </form>

          <div className="mt-10 grid grid-cols-3 gap-3">
            <button 
              onClick={() => handleRoleLogin(UserRole.BOARD)}
              className="bg-blue-50 text-blue-700 p-3 rounded-xl text-[10px] font-black hover:bg-blue-100 transition-colors flex flex-col items-center gap-1 uppercase tracking-tighter"
            >
              <i className="fa-solid fa-building-columns text-lg"></i> Mesa
            </button>
            <button 
              onClick={() => handleRoleLogin(UserRole.MEMBER)}
              className="bg-emerald-50 text-emerald-700 p-3 rounded-xl text-[10px] font-black hover:bg-emerald-100 transition-colors flex flex-col items-center gap-1 uppercase tracking-tighter"
            >
              <i className="fa-solid fa-user text-lg"></i> Associado
            </button>
            <button 
              onClick={() => handleRoleLogin(UserRole.TECH_SUPPORT)}
              className="bg-slate-50 text-slate-700 p-3 rounded-xl text-[10px] font-black hover:bg-slate-100 transition-colors flex flex-col items-center gap-1 uppercase tracking-tighter"
            >
              <i className="fa-solid fa-microchip text-lg"></i> Suporte
            </button>
          </div>

          <div className="text-center mt-8">
            <Link to="/registrar" className="text-blue-600 font-bold hover:underline">
              Não é membro? Solicite seu cadastro
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
