
import React from 'react';
import { User, UserRole } from '../types';

interface FinanceProps {
  currentUser: User;
  users: User[];
}

const FinancePage: React.FC<FinanceProps> = ({ currentUser, users }) => {
  const isBoard = currentUser.role === UserRole.FOUNDER || currentUser.role === UserRole.BOARD;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Situação Financeira</h2>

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
            <h3 className="font-bold text-lg p-6 border-b">Histórico de Lançamentos</h3>
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <i className="fa-solid fa-list-check text-2xl"></i>
              </div>
              <p className="text-slate-500">Módulo financeiro em implantação estrutural.</p>
              <p className="text-xs text-slate-400 mt-1">Conforme Art. 12 do Estatuto</p>
            </div>
          </div>
        </div>

        {isBoard && (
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
