
import React from 'react';
import { User, UserRole } from '../types';

interface NavbarProps {
  assocName: string;
  user: User;
  previewRole: UserRole | null;
  setPreviewRole: (role: UserRole | null) => void;
  onMenuClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ assocName, user, previewRole, setPreviewRole, onMenuClick }) => {
  const isActualFounder = user.role === UserRole.FOUNDER;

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

      <div className="flex items-center gap-6">
        {/* Founder View Switcher */}
        {isActualFounder && (
          <div className="hidden lg:flex items-center gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <span className="text-[10px] font-black text-slate-400 px-2 uppercase">Ver como:</span>
            {[UserRole.FOUNDER, UserRole.BOARD, UserRole.MEMBER, UserRole.TECH_SUPPORT].map((role) => (
              <button
                key={role}
                onClick={() => setPreviewRole(role === UserRole.FOUNDER ? null : role)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  (previewRole === role || (previewRole === null && role === UserRole.FOUNDER))
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {getRoleLabel(role)}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-sm font-semibold text-slate-700">{user.name}</span>
            <span className="text-xs text-slate-500 uppercase tracking-wider">
              {previewRole ? `Visualizando como ${getRoleLabel(previewRole)}` : getRoleLabel(user.role)}
            </span>
          </div>
          <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold shadow-sm border-2 border-white">
            {user.name.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
