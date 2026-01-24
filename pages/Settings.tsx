
import React, { useState } from 'react';
import { User, UserRole, AssociationConfig } from '../types';

interface SettingsProps {
  currentUser: User;
  config: AssociationConfig;
  onUpdateConfig: (config: AssociationConfig) => void;
}

const SettingsPage: React.FC<SettingsProps> = ({ currentUser, config, onUpdateConfig }) => {
  const [name, setName] = useState(config.name);
  const [success, setSuccess] = useState(false);
  const [theme, setTheme] = useState('Azul Profissional');

  const isFounder = currentUser.role === UserRole.FOUNDER;
  const isBoard = currentUser.role === UserRole.BOARD || isFounder;
  const isTech = currentUser.role === UserRole.TECH_SUPPORT || isFounder;

  const handleSaveName = () => {
    onUpdateConfig({ ...config, name });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      <div className="flex items-center gap-5">
        <div className="p-5 bg-slate-900 text-white rounded-[24px] shadow-xl">
          <i className="fa-solid fa-sliders text-3xl"></i>
        </div>
        <div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">Preferências</h2>
          <p className="text-slate-500 font-bold text-lg">Central de configuração estrutural e visual.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Sessão da Associação - Board Only */}
          <section className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm space-y-8">
            <h3 className="font-black text-2xl text-slate-800 flex items-center gap-3">
              <i className="fa-solid fa-building text-blue-600"></i> Identidade da Associação
            </h3>
            
            <div className="space-y-6">
              <div className="space-y-2">
                 <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Nome Oficial da Entidade</label>
                 <div className="flex flex-col sm:flex-row gap-4">
                  <input 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={!isBoard}
                    className="flex-1 px-6 py-5 border-2 border-slate-100 rounded-[20px] focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none disabled:bg-slate-50 disabled:text-slate-300 font-black text-xl transition-all"
                  />
                  {isBoard && (
                    <button 
                      onClick={handleSaveName}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-[20px] font-black shadow-lg transition-all active:scale-95 whitespace-nowrap"
                    >
                      Atualizar
                    </button>
                  )}
                </div>
              </div>
              {!isBoard && (
                <div className="bg-amber-50 p-4 rounded-2xl flex items-center gap-3 text-amber-700 font-bold text-sm border border-amber-100">
                  <i className="fa-solid fa-lock text-lg"></i> Edição restrita à Mesa Diretora.
                </div>
              )}
            </div>
          </section>

          {/* Sessão Técnica - Tech and Founder */}
          {isTech && (
            <section className="bg-slate-900 p-10 rounded-[40px] text-white shadow-2xl space-y-8">
              <div className="flex justify-between items-center">
                 <h3 className="font-black text-2xl flex items-center gap-3">
                   <i className="fa-solid fa-gears text-emerald-400"></i> Ferramentas Técnicas
                 </h3>
                 <span className="text-[10px] font-black bg-emerald-400/20 text-emerald-400 px-3 py-1 rounded-full uppercase tracking-tighter">Acesso PWA</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Estilo Visual do App</label>
                  <select 
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    className="w-full px-6 py-5 bg-slate-800 border-2 border-slate-700 rounded-[20px] font-black outline-none focus:border-emerald-400 transition-all text-emerald-100"
                  >
                    <option>Padrão GPA Pro (Azul)</option>
                    <option>Clean Modern (Verde)</option>
                    <option>Corporate Dark</option>
                    <option>High Contrast</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Gerenciamento Local</label>
                  <button className="w-full px-6 py-5 bg-white/5 hover:bg-white/10 text-slate-300 border-2 border-white/10 rounded-[20px] font-black flex items-center justify-center gap-3 transition-all">
                    <i className="fa-solid fa-database"></i> Revalidar Cache
                  </button>
                </div>
              </div>

              <div className="p-8 bg-black/40 rounded-[30px] border border-white/5 font-mono text-sm leading-relaxed text-emerald-400/80">
                <p className="text-white/40 mb-2">// Configuração de deploiamento sem código</p>
                <p>SERVICE_WORKER_STATUS: <span className="text-emerald-400">ACTIVE</span></p>
                <p>OFFLINE_MODE: <span className="text-emerald-400">ENABLED</span></p>
                <p>PRIMARY_PRIMARY_SHADE: <span className="text-emerald-400">#2563EB</span></p>
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-8">
          <div className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm flex flex-col gap-8">
             <div className="space-y-2">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Plataforma</p>
                <p className="text-3xl font-black text-slate-800">GPA Pro <span className="text-blue-600 text-sm">v3.2</span></p>
             </div>
             
             <div className="space-y-6">
                <div className="flex items-center gap-4">
                   <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                   <div>
                      <p className="font-black text-slate-800 uppercase text-xs tracking-tighter">Status Global</p>
                      <p className="text-emerald-600 font-bold text-sm">Núcleo Operacional</p>
                   </div>
                </div>
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500">
                      <i className="fa-solid fa-microchip"></i>
                   </div>
                   <div>
                      <p className="font-black text-slate-800 uppercase text-xs tracking-tighter">Permissões de Câmera</p>
                      <p className="text-slate-500 font-bold text-sm">Habilitado</p>
                   </div>
                </div>
             </div>

             <div className="pt-8 border-t border-slate-100">
                <p className="text-xs text-slate-400 font-medium italic">As alterações de código são bloqueadas para segurança dos dados associativos. Apenas o Fundador (ronyf4628@gmail.com) possui chaves de desenvolvedor.</p>
             </div>
          </div>
        </aside>
      </div>

      {success && (
        <div className="fixed bottom-10 right-10 bg-slate-900 text-white px-10 py-5 rounded-full shadow-2xl font-black flex items-center gap-5 animate-bounce z-50">
          <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
            <i className="fa-solid fa-check text-sm"></i>
          </div>
          PREFERÊNCIAS APLICADAS COM SUCESSO!
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
