
import React from 'react';
import { User, UserRole } from '../types';

interface NavbarProps {
  assocName: string;
  user: User;
  onMenuClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ assocName, user, onMenuClick }) => {
  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case UserRole.FOUNDER: return 'Fundador';
      case UserRole.BOARD: return 'Mesa Diretora';
      case UserRole.TECH_SUPPORT: return 'Suporte Técnico';
      case UserRole.MEMBER: return 'Associado';
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 md:px-6 sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-slate-100 rounded-lg text-slate-600"
        >
          <i className="fa-solid fa-bars text-xl"></i>
        </button>
        <h1 className="text-lg font-bold text-slate-800 truncate max-w-[200px] md:max-w-md">
          {assocName || 'Sistema Associativo'}
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex flex-col items-end">
          <span className="text-sm font-semibold text-slate-700">{user.name}</span>
          <span className="text-xs text-slate-500 uppercase tracking-wider">{getRoleLabel(user.role)}</span>
        </div>
        <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold shadow-sm">
          {user.name.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
