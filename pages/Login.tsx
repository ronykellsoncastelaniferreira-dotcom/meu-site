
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
    const user = users.find(u => u.role === role && u.status === UserStatus.APPROVED);
    if (user) {
      onLogin(user);
      navigate('/');
    } else {
      setError(`Acesso restrito: Nenhum usuário ativo com o papel ${getRoleLabel(role)} foi encontrado.`);
    }
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case UserRole.BOARD: return 'Mesa Diretora';
      case UserRole.MEMBER: return 'Associado';
      case UserRole.TECH_SUPPORT: return 'Suporte Técnico';
      default: return 'Usuário';
    }
  };

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (email.toLowerCase() === FOUNDER_EMAIL) {
      let founderUser = users.find(u => u.email.toLowerCase() === FOUNDER_EMAIL);
      if (!founderUser) {
        founderUser = {
          id: 'founder-primary',
          name: 'Fundador (Rony)',
          email: FOUNDER_EMAIL,
          role: UserRole.FOUNDER,
          status: UserStatus.APPROVED,
          joinedAt: new Date().toISOString(),
          paymentStatus: 'UP_TO_DATE'
        };
        onUpdateUsers([...users, founderUser]);
      }
      onLogin(founderUser);
      navigate('/');
      return;
    }

    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      setError('E-mail não cadastrado.');
      return;
    }
    if (user.status !== UserStatus.APPROVED && user.role !== UserRole.FOUNDER) {
      setError('Aguarde a aprovação da Mesa Diretora para acessar o sistema.');
      return;
    }
    onLogin(user);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-100">
      <div className="w-full max-w-lg">
        <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-slate-200">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-600 text-white rounded-[32px] shadow-xl mb-6 transform hover:rotate-6 transition-all duration-300">
              <i className="fa-solid fa-handshake text-5xl"></i>
            </div>
            <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-tight">{config.name}</h1>
            <p className="text-slate-500 mt-3 font-semibold text-lg uppercase tracking-widest">Painel de Acesso</p>
          </div>

          {/* Role Buttons - Mandatory Requirement */}
          <div className="grid grid-cols-1 gap-4 mb-10">
            <button 
              onClick={() => handleRoleLogin(UserRole.BOARD)}
              className="group flex items-center justify-between bg-white hover:bg-blue-600 border-2 border-blue-600 p-5 rounded-3xl transition-all duration-300 active:scale-95 shadow-md hover:shadow-blue-200"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 group-hover:bg-blue-500 group-hover:text-white rounded-2xl flex items-center justify-center transition-colors">
                  <i className="fa-solid fa-building-columns text-xl"></i>
                </div>
                <span className="font-black text-blue-600 group-hover:text-white text-lg">Mesa Diretora</span>
              </div>
              <i className="fa-solid fa-chevron-right text-blue-300 group-hover:text-white group-hover:translate-x-1 transition-all"></i>
            </button>

            <button 
              onClick={() => handleRoleLogin(UserRole.MEMBER)}
              className="group flex items-center justify-between bg-white hover:bg-emerald-600 border-2 border-emerald-600 p-5 rounded-3xl transition-all duration-300 active:scale-95 shadow-md hover:shadow-emerald-200"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white rounded-2xl flex items-center justify-center transition-colors">
                  <i className="fa-solid fa-user text-xl"></i>
                </div>
                <span className="font-black text-emerald-600 group-hover:text-white text-lg">Associado</span>
              </div>
              <i className="fa-solid fa-chevron-right text-emerald-300 group-hover:text-white group-hover:translate-x-1 transition-all"></i>
            </button>

            <button 
              onClick={() => handleRoleLogin(UserRole.TECH_SUPPORT)}
              className="group flex items-center justify-between bg-white hover:bg-slate-800 border-2 border-slate-800 p-5 rounded-3xl transition-all duration-300 active:scale-95 shadow-md hover:shadow-slate-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 text-slate-800 group-hover:bg-slate-700 group-hover:text-white rounded-2xl flex items-center justify-center transition-colors">
                  <i className="fa-solid fa-microchip text-xl"></i>
                </div>
                <span className="font-black text-slate-800 group-hover:text-white text-lg">Suporte Técnico</span>
              </div>
              <i className="fa-solid fa-chevron-right text-slate-300 group-hover:text-white group-hover:translate-x-1 transition-all"></i>
            </button>
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-200"></span></div>
            <div className="relative flex justify-center text-xs uppercase font-black"><span className="bg-white px-6 text-slate-400">Ou use credenciais diretas</span></div>
          </div>

          <form onSubmit={handleManualLogin} className="space-y-4">
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-6 py-4 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-bold text-slate-700 placeholder:text-slate-300"
              placeholder="Digite seu e-mail"
              required
            />
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm font-black flex items-center gap-3 animate-shake">
                <i className="fa-solid fa-circle-exclamation"></i> {error}
              </div>
            )}
            <button 
              type="submit"
              className="w-full bg-slate-900 text-white py-5 rounded-[24px] font-black text-lg hover:bg-black hover:shadow-xl transition-all active:scale-95"
            >
              Entrar no Sistema
            </button>
          </form>

          <div className="text-center mt-10">
            <Link to="/registrar" className="text-blue-600 font-black text-sm uppercase tracking-wider hover:underline hover:text-blue-800">
              Não tem cadastro? Solicitar Admissão
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
