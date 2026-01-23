
import React from 'react';
import { User, UserRole } from '../types';

interface FinanceProps {
  currentUser: User;
  users: User[];
}

const FinancePage: React.FC<FinanceProps> = ({ currentUser, users }) => {
  const isFounder = currentUser.role === UserRole.FOUNDER;
  const isBoard = currentUser.role === UserRole.BOARD;
  
  // Rule: Founder sees admin list, but detailed cash box is BOARD only
  const canSeeMemberStatus = isFounder || isBoard;
  const canSeeDetailedFinances = isBoard;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Situação Financeira</h2>
        {isFounder && (
            <div className="bg-orange-100 text-orange-800 px-4 py-1 rounded-full text-xs font-black flex items-center gap-2">
                <i className="fa-solid fa-crown"></i> VISÃO DE FUNDADOR
            </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-lg mb-4">Sua Conta</h3>
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className={`flex-1 w-full p-6 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 ${
                currentUser.paymentStatus === 'UP_TO_DATE' ? 'border-emerald-500 bg-emerald-50' : 'border-red-500 bg-red-50'
              }`}>
                <span className={`text-5xl font-black ${currentUser.paymentStatus === 'UP_TO_DATE' ? 'text-emerald-600' : 'text-red-600'}`}>
                   {currentUser.paymentStatus === 'UP_TO_DATE' ? 'EM DIA' : 'ATRASADO'}
                </span>
                <p className="text-sm font-medium text-slate-500 uppercase">Status Global</p>
              </div>
              <div className="flex-1 w-full space-y-4">
                 <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 font-bold uppercase">Mensalidade Atual</p>
                    <p className="text-2xl font-bold text-slate-800">R$ 50,00</p>
                 </div>
                 <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-shadow shadow-md">
                   Pagar Próximo Mês
                 </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b flex justify-between items-center">
                <h3 className="font-bold text-lg">Caixa da Associação</h3>
                {!canSeeDetailedFinances && (
                    <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded uppercase font-bold">Acesso Restrito</span>
                )}
            </div>
            
            <div className="p-12 text-center">
              {canSeeDetailedFinances ? (
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                            <p className="text-xs font-bold text-emerald-600 uppercase">Total em Caixa</p>
                            <p className="text-3xl font-black text-slate-800 tracking-tight">R$ 12.450,00</p>
                        </div>
                        <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                            <p className="text-xs font-bold text-red-600 uppercase">Previsão de Saída</p>
                            <p className="text-3xl font-black text-slate-800 tracking-tight">R$ 3.200,00</p>
                        </div>
                    </div>
                    <p className="text-sm text-slate-500 italic">Valores detalhados visíveis apenas para a Mesa Diretora.</p>
                </div>
              ) : (
                <div className="space-y-4">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                        <i className="fa-solid fa-lock text-2xl"></i>
                    </div>
                    <p className="text-slate-500 font-medium">Os valores financeiros detalhados e o fluxo de caixa são visíveis apenas para a <strong>Mesa Diretora</strong>.</p>
                    {isFounder && (
                        <p className="text-xs text-orange-600 font-bold">O papel FUNDADOR tem visão administrativa, mas não acesso ao caixa direto.</p>
                    )}
                </div>
              )}
            </div>
          </div>
        </div>

        {canSeeMemberStatus && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col h-full">
            <h3 className="font-bold text-lg mb-4">Inadimplência (Admin)</h3>
            <div className="space-y-3">
              {users.filter(u => u.status === 'APPROVED').map(u => (
                <div key={u.id} className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-200">
                  <div>
                    <p className="font-semibold text-sm text-slate-800">{u.name}</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">{u.role}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                    u.paymentStatus === 'UP_TO_DATE' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {u.paymentStatus === 'UP_TO_DATE' ? 'OK' : 'PENDENTE'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FinancePage;
