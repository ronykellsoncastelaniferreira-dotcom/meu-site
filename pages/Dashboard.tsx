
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
      <div className={`bg-gradient-to-br ${isFounder ? 'from-orange-600 to-orange-800' : 'from-slate-800 to-slate-900'} rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden`}>
        <div className="absolute top-0 right-0 p-8 opacity-10 text-8xl rotate-12">
           <i className={`fa-solid ${isFounder ? 'fa-crown' : 'fa-handshake'}`}></i>
        </div>
        <div className="relative z-10">
          <h2 className="text-4xl font-black tracking-tight">
            {isFounder ? 'Fundador, ' : 'Bem-vindo, '}{user.name.split(' ')[0]}!
          </h2>
          <p className="mt-2 text-slate-100 font-medium text-lg">
            {isFounder ? 'Você tem acesso total de supervisão e manutenção.' : 
             isTechSupport ? 'Painel Técnico de Estrutura e Layout' : 'Acompanhe as novidades da sua associação.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {!isTechSupport && (isFounder || isBoard) && (
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-500 uppercase tracking-widest text-xs">Aprovações Pendentes</h3>
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center shadow-inner">
                <i className="fa-solid fa-user-clock text-xl"></i>
              </div>
            </div>
            <p className="text-5xl font-black text-slate-800">{pendingUsersCount}</p>
          </div>
        )}

        {!isTechSupport && (
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-500 uppercase tracking-widest text-xs">Membros Ativos</h3>
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner">
                <i className="fa-solid fa-users text-xl"></i>
              </div>
            </div>
            <p className="text-5xl font-black text-slate-800">{approvedUsersCount}</p>
          </div>
        )}

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-500 uppercase tracking-widest text-xs">Votações em Curso</h3>
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shadow-inner">
              <i className="fa-solid fa-check-to-slot text-xl"></i>
            </div>
          </div>
          <p className="text-5xl font-black text-slate-800">{activePollsCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm h-full">
          <h3 className="font-black text-xl mb-6 flex items-center gap-3">
            <i className="fa-solid fa-bullhorn text-blue-600"></i> Comunicados Oficiais
          </h3>
          <ul className="space-y-4">
            <li className="p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-blue-200 transition-colors">
              <div className="flex justify-between">
                <p className="font-bold text-slate-800 group-hover:text-blue-700">Edital de Convocação 02/2024</p>
                <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-black">NOVO</span>
              </div>
              <p className="text-sm text-slate-600 mt-2">Disponível a pauta para a próxima reunião de conselho deliberativo.</p>
            </li>
            <li className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="font-bold text-slate-800">Manutenção do Sistema</p>
              <p className="text-sm text-slate-600 mt-2">O app passará por atualizações hoje às 23h.</p>
            </li>
          </ul>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm h-full flex flex-col">
          <h3 className="font-black text-xl mb-6 flex items-center gap-3">
            <i className="fa-solid fa-shield-halved text-emerald-600"></i> Status de Cadastro
          </h3>
          <div className="flex-1 flex flex-col justify-center gap-6">
            <div className="flex items-center gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-100">
               <div className={`w-4 h-4 rounded-full shadow-lg ${user.status === UserStatus.APPROVED ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></div>
               <div>
                  <p className="font-black text-xl text-slate-800">{user.status === UserStatus.APPROVED ? 'CADASTRO ATIVO' : 'EM ANÁLISE'}</p>
                  <p className="text-sm text-slate-500 font-medium">Sua conta está plenamente funcional no GPA Pro.</p>
               </div>
            </div>
            {!isTechSupport && (
              <div className="flex items-center gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-100">
                 <div className={`w-4 h-4 rounded-full shadow-lg ${user.paymentStatus === 'UP_TO_DATE' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                 <div>
                    <p className="font-black text-xl text-slate-800">{user.paymentStatus === 'UP_TO_DATE' ? 'EM DIA' : 'PENDENTE'}</p>
                    <p className="text-sm text-slate-500 font-medium">Situação financeira e contribuições.</p>
                 </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
