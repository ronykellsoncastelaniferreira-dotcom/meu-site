
import React from 'react';
import { NavLink } from 'react-router-dom';
import { User, UserRole } from '../types';

interface SidebarProps {
  user: User; // This is the user with the effective (preview) role
  actualRole: UserRole; // This is the real role of the logged user
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, actualRole, isOpen, setIsOpen, onLogout }) => {
  const links = [
    { to: '/', icon: 'fa-chart-line', label: 'Painel', roles: [UserRole.FOUNDER, UserRole.BOARD, UserRole.MEMBER, UserRole.TECH_SUPPORT] },
    { to: '/assistente', icon: 'fa-robot', label: 'Assistente IA', roles: [UserRole.FOUNDER, UserRole.BOARD, UserRole.MEMBER, UserRole.TECH_SUPPORT] },
    { to: '/manual', icon: 'fa-book-open', label: 'Manual de Uso', roles: [UserRole.FOUNDER, UserRole.BOARD, UserRole.MEMBER, UserRole.TECH_SUPPORT] },
    { to: '/vitrine', icon: 'fa-store', label: 'Vitrine', roles: [UserRole.FOUNDER, UserRole.BOARD, UserRole.MEMBER] },
    { to: '/usuarios', icon: 'fa-users', label: 'Membros', roles: [UserRole.FOUNDER, UserRole.BOARD] },
    { to: '/estatuto', icon: 'fa-scroll', label: 'Estatuto', roles: [UserRole.FOUNDER, UserRole.BOARD, UserRole.MEMBER, UserRole.TECH_SUPPORT] },
    { to: '/enquetes', icon: 'fa-square-poll-vertical', label: 'Enquetes & Ideias', roles: [UserRole.FOUNDER, UserRole.BOARD, UserRole.MEMBER] },
    { to: '/financeiro', icon: 'fa-wallet', label: 'Financeiro', roles: [UserRole.FOUNDER, UserRole.BOARD, UserRole.MEMBER] },
    { to: '/configuracoes', icon: 'fa-gears', label: 'Ajustes', roles: [UserRole.FOUNDER, UserRole.BOARD, UserRole.TECH_SUPPORT] },
  ];

  // Logic: Use effective user.role to filter links
  const filteredLinks = links.filter(link => 
    user.role === UserRole.FOUNDER || link.roles.includes(user.role)
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-slate-900 text-white z-40 transform transition-transform duration-300 lg:translate-x-0 lg:static
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
              <i className="fa-solid fa-handshake"></i>
            </div>
            <span className="text-xl font-bold tracking-tight">GPA Pro</span>
          </div>

          <nav className="flex-1 px-4 py-4 space-y-1">
            {filteredLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                  ${isActive ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                `}
              >
                <i className={`fa-solid ${link.icon} w-5`}></i>
                <span className="font-medium">{link.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-800">
            <div className="px-4 py-2 mb-2">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Sessão Autêntica</p>
                <p className="text-xs font-bold text-blue-400">{actualRole}</p>
                {user.role !== actualRole && (
                  <p className="text-[10px] text-amber-500 font-bold mt-1 animate-pulse">
                    <i className="fa-solid fa-eye mr-1"></i> VISUALIZANDO COMO {user.role}
                  </p>
                )}
            </div>
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
            >
              <i className="fa-solid fa-right-from-bracket w-5"></i>
              <span className="font-medium">Sair do Sistema</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
