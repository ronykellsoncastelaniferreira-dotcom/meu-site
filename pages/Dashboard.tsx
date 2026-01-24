
import React from 'react';
import { User, UserRole, UserStatus, Poll } from '../types';

interface DashboardProps {
  user: User;
  users: User[];
  polls: Poll[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, users, polls }) => {
  const isTechSupport = user.role === UserRole.TECH_SUPPORT;
  const isFounder = user.role === UserRole.FOUNDER;
  const isBoard = user.role === UserRole.BOARD;
  
  const pendingUsersCount = users.filter(u => u.status === UserStatus.PENDING).length;
  const approvedUsersCount = users.filter(u => u.status === UserStatus.APPROVED).length;
  const activePollsCount = polls.filter(p => p.status === 'APPROVED').length;

  return (
    <div className="space-y-6">
      <div className={`bg-gradient-to-br ${isFounder ? 'from-orange-600 to-red-700' : isBoard ? 'from-blue-700 to-indigo-900' : isTechSupport ? 'from-slate-700 to-slate-900' : 'from-emerald-700 to-emerald-900'} rounded-[40px] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden transition-all duration-500`}>
        <div className="absolute top-0 right-0 p-8 opacity-10 text-[180px] rotate-12 -mr-10 -mt-10">
           <i className={`fa-solid ${isFounder ? 'fa-crown' : isBoard ? 'fa-building-columns' : isTechSupport ? 'fa-microchip' : 'fa-user'}`}></i>
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-4 mb-4">
             <span className="px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-xs font-black uppercase tracking-widest border border-white/30">
                {isFounder ? 'Fundador do Sistema' : isBoard ? 'Mesa Diretora' : isTechSupport ? 'Suporte Autorizado' : 'Associado Ativo'}
             </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Olá, {user.name.split(' ')[0]}!
          </h2>
          <p className="mt-4 text-white/80 font-medium text-lg md:text-xl">
            {isFounder ? 'Painel de supervisão global. Você pode alternar entre todas as áreas e testar as funcionalidades da plataforma.' : 
             isBoard ? 'Painel administrativo completo. Gerencie membros, finanças e o estatuto da associação.' :
             isTechSupport ? 'Interface de configuração técnica. Ajuste o comportamento visual e estrutural do PWA.' :
             'Sua área de associado. Participe de enquetes, acompanhe seu status e visualize a vitrine.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(isFounder || isBoard) && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-black text-slate-400 uppercase tracking-widest text-[10px]">Novas Admissões</h3>
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <i className="fa-solid fa-user-clock text-xl"></i>
              </div>
            </div>
            <p className="text-5xl font-black text-slate-800">{pendingUsersCount}</p>
          </div>
        )}

        {(isFounder || isBoard || !isTechSupport) && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-black text-slate-400 uppercase tracking-widest text-[10px]">Membros Registrados</h3>
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <i className="fa-solid fa-users text-xl"></i>
              </div>
            </div>
            <p className="text-5xl font-black text-slate-800">{approvedUsersCount}</p>
          </div>
        )}

        <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-black text-slate-400 uppercase tracking-widest text-[10px]">Enquetes Ativas</h3>
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-check-to-slot text-xl"></i>
            </div>
          </div>
          <p className="text-5xl font-black text-slate-800">{activePollsCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
          <h3 className="font-black text-xl mb-8 flex items-center gap-3 text-slate-800">
            <i className="fa-solid fa-bullhorn text-blue-600"></i> Mural de Notificações
          </h3>
          <div className="space-y-4">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 group cursor-pointer hover:bg-white hover:border-blue-200 hover:shadow-lg transition-all">
              <div className="flex justify-between items-center mb-2">
                <p className="font-black text-slate-800">Recesso de Fim de Ano</p>
                <span className="text-[9px] bg-blue-600 text-white px-2 py-0.5 rounded-full font-black">AVISO</span>
              </div>
              <p className="text-sm text-slate-500 font-medium">As atividades presenciais estarão suspensas de 20/12 a 05/01.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="font-black text-slate-800 mb-1">Taxas de Manutenção</p>
              <p className="text-sm text-slate-500 font-medium">Atualizamos os valores da contribuição para 2024.</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex flex-col">
          <h3 className="font-black text-xl mb-8 flex items-center gap-3 text-slate-800">
            <i className="fa-solid fa-shield-halved text-emerald-600"></i> Minha Identidade
          </h3>
          <div className="flex-1 space-y-4">
            <div className="flex items-center justify-between p-6 rounded-[24px] bg-slate-50 border border-slate-100">
               <div className="flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full ${user.status === UserStatus.APPROVED ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse' : 'bg-amber-500'}`}></div>
                  <p className="font-black text-lg text-slate-800 uppercase tracking-tight">{user.status === UserStatus.APPROVED ? 'Autorizado' : 'Pendente'}</p>
               </div>
               <i className="fa-solid fa-id-card text-slate-200 text-3xl"></i>
            </div>
            {!isTechSupport && (
              <div className="flex items-center justify-between p-6 rounded-[24px] bg-slate-50 border border-slate-100">
                 <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${user.paymentStatus === 'UP_TO_DATE' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                    <p className="font-black text-lg text-slate-800 uppercase tracking-tight">{user.paymentStatus === 'UP_TO_DATE' ? 'Em Dia' : 'Em Atraso'}</p>
                 </div>
                 <i className="fa-solid fa-wallet text-slate-200 text-3xl"></i>
              </div>
            )}
            {isFounder && (
              <div className="p-6 rounded-[24px] bg-orange-50 border border-orange-200">
                <p className="text-xs font-black text-orange-600 uppercase mb-2">Nota do Fundador</p>
                <p className="text-sm text-orange-800 font-bold italic leading-relaxed">As conversas privadas não são visíveis nesta interface para garantir a privacidade absoluta dos associados.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
