
import React from 'react';
import { User, UserRole, UserStatus, Poll } from '../types';

interface DashboardProps {
  user: User;
  users: User[];
  polls: Poll[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, users, polls }) => {
  const isTech = user.role === UserRole.TECH_SUPPORT;
  const isFounder = user.role === UserRole.FOUNDER;
  const isBoard = user.role === UserRole.BOARD || isFounder;
  
  const pendingUsers = users.filter(u => u.status === UserStatus.PENDING).length;
  const activeMembers = users.filter(u => u.status === UserStatus.APPROVED).length;

  return (
    <div className="space-y-8 pb-10">
      <div className={`relative overflow-hidden p-10 md:p-14 rounded-[50px] text-white shadow-2xl transition-all duration-700 bg-gradient-to-br ${
        isFounder ? 'from-orange-500 to-red-800' : 
        isBoard ? 'from-blue-600 to-indigo-900' :
        isTech ? 'from-slate-700 to-black' :
        'from-emerald-600 to-teal-900'
      }`}>
         <div className="absolute top-0 right-0 p-10 opacity-10 text-[200px] rotate-12 -mt-20 -mr-20">
            <i className={`fa-solid ${isFounder ? 'fa-crown' : isBoard ? 'fa-building-columns' : isTech ? 'fa-microchip' : 'fa-user-astronaut'}`}></i>
         </div>
         
         <div className="relative z-10 space-y-6">
            <span className="bg-white/20 backdrop-blur-xl px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-white/30">
               {isFounder ? 'Master Platform Founder' : `Associação: ${user.associationId.toUpperCase()}`}
            </span>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter leading-none">
               Bem-vindo, <br/>{user.name.split(' ')[0]}
            </h1>
            <p className="text-lg md:text-xl font-medium text-white/70 max-w-xl leading-relaxed">
               {isBoard ? 'Gestão completa da associação ativa. Todas as decisões passam pela Mesa Diretora.' : 
                isTech ? 'Ambiente de configuração estrutural. Você está autorizado a realizar ajustes técnicos.' :
                'Sua área exclusiva de associado. Participe ativamente das decisões da nossa comunidade.'}
            </p>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {isBoard && (
           <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Aguardando Admissão</h3>
              <p className="text-5xl font-black text-slate-800 group-hover:text-blue-600 transition-colors">{pendingUsers}</p>
           </div>
         )}
         <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Membros na Unidade</h3>
            <p className="text-5xl font-black text-slate-800 group-hover:text-emerald-600 transition-colors">{activeMembers}</p>
         </div>
         <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Propostas Ativas</h3>
            <p className="text-5xl font-black text-slate-800 group-hover:text-indigo-600 transition-colors">{polls.length}</p>
         </div>
         <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Status Financeiro</h3>
            <p className={`text-xl font-black px-4 py-2 rounded-2xl mt-4 inline-block ${user.paymentStatus === 'UP_TO_DATE' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
               {user.paymentStatus === 'UP_TO_DATE' ? 'REGULARIZADO' : 'PENDÊNCIA'}
            </p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-10 rounded-[45px] border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-10">
               <h3 className="text-2xl font-black text-slate-800 flex items-center gap-4">
                  <i className="fa-solid fa-comment-dots text-blue-600"></i> Mensagens Privadas
               </h3>
               <button className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all">
                  <i className="fa-solid fa-paper-plane"></i>
               </button>
            </div>
            <div className="p-10 text-center space-y-4 border-2 border-dashed border-slate-100 rounded-[35px]">
               <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto">
                  <i className="fa-solid fa-envelope-open-text text-2xl"></i>
               </div>
               <p className="text-slate-400 font-bold">Nenhuma conversa recente.</p>
               <p className="text-[10px] text-slate-300 font-black uppercase tracking-widest">Apenas você e o destinatário podem ver o conteúdo das mensagens.</p>
            </div>
         </div>

         <div className="bg-slate-900 p-10 rounded-[45px] text-white shadow-xl flex flex-col justify-between">
            <div>
               <h3 className="text-2xl font-black flex items-center gap-4 mb-2">
                  <i className="fa-solid fa-bullhorn text-amber-400"></i> Quadro de Avisos
               </h3>
               <p className="text-slate-500 font-bold mb-8">Informações diretas da Mesa Diretora.</p>
               
               <div className="space-y-4">
                  <div className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all cursor-pointer">
                     <p className="font-black text-lg mb-1">Assembleia Extraordinária</p>
                     <p className="text-sm text-slate-400">Pauta: Orçamento para o próximo semestre. 15/10 às 19h.</p>
                  </div>
               </div>
            </div>
            
            {isFounder && (
              <div className="mt-10 p-6 bg-orange-600/20 border border-orange-600/30 rounded-3xl">
                 <p className="text-xs font-black text-orange-400 uppercase mb-2">Acesso Plataforma (Founder)</p>
                 <p className="text-[10px] text-white/60 font-medium italic">Como fundador, você visualiza esta associação em modo de manutenção estrutural.</p>
              </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
