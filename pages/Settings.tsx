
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

  const canEditName = currentUser.role === UserRole.FOUNDER || currentUser.role === UserRole.BOARD;
  const isTech = currentUser.role === UserRole.TECH_SUPPORT || currentUser.role === UserRole.FOUNDER;

  const handleSaveName = () => {
    onUpdateConfig({ ...config, name });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-slate-800 text-white rounded-2xl">
          <i className="fa-solid fa-gears text-2xl"></i>
        </div>
        <div>
          <h2 className="text-3xl font-black text-slate-800">Ajustes do Sistema</h2>
          <p className="text-slate-500 font-medium">Configurações globais e preferências técnicas.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          {/* Sessão da Associação */}
          <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="font-black text-lg text-slate-800 flex items-center gap-2">
              <i className="fa-solid fa-building text-blue-600"></i> Identidade da Associação
            </h3>
            
            <div className="space-y-4">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">Nome Oficial</label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={!canEditName}
                  className="flex-1 px-5 py-4 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none disabled:bg-slate-50 disabled:text-slate-400 font-bold text-lg"
                />
                {canEditName && (
                  <button 
                    onClick={handleSaveName}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-black shadow-lg transition-all active:scale-95 whitespace-nowrap"
                  >
                    Salvar Nome
                  </button>
                )}
              </div>
              {!canEditName && (
                <p className="text-xs text-amber-600 font-bold flex items-center gap-2 italic">
                  <i className="fa-solid fa-lock"></i> Acesso restrito à Mesa Diretora ou Fundador.
                </p>
              )}
            </div>
          </section>

          {/* Sessão Técnica - Layout e Estrutura */}
          {isTech && (
            <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <h3 className="font-black text-lg text-slate-800 flex items-center gap-2">
                <i className="fa-solid fa-palette text-emerald-600"></i> Layout & Estrutura (PWA)
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">Tema Visual</label>
                  <select 
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    className="w-full px-5 py-4 border border-slate-200 rounded-2xl bg-slate-50 font-bold outline-none"
                  >
                    <option>Azul Profissional</option>
                    <option>Verde Moderno</option>
                    <option>Dark Mode (Beta)</option>
                    <option>Alto Contraste</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">Cache do Navegador</label>
                  <button className="w-full px-5 py-4 border border-slate-200 rounded-2xl bg-white hover:bg-slate-50 text-slate-600 font-bold flex items-center justify-center gap-2 transition-colors">
                    <i className="fa-solid fa-broom"></i> Limpar Cache PWA
                  </button>
                </div>
              </div>

              <div className="p-6 bg-slate-900 rounded-2xl text-emerald-400 font-mono text-sm overflow-hidden">
                <p>// Manifest.json structure</p>
                <p>"display": "standalone",</p>
                <p>"theme_color": "#2563eb",</p>
                <p>"background_color": "#f8fafc"</p>
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <div className="bg-slate-800 p-8 rounded-3xl text-white shadow-xl">
             <h3 className="font-black text-lg mb-6 tracking-tight">Status do Servidor</h3>
             <div className="space-y-6">
                <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Versão do Core</p>
                   <p className="font-bold text-2xl">3.1.0-pro</p>
                </div>
                <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Status API</p>
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                      <p className="font-black text-emerald-400">OPERACIONAL</p>
                   </div>
                </div>
                <div className="pt-4 border-t border-slate-700">
                   <p className="text-[10px] font-medium text-slate-400">GPA Pro © 2024 - Todos os direitos reservados para a {config.name}.</p>
                </div>
             </div>
          </div>
        </aside>
      </div>

      {success && (
        <div className="fixed bottom-8 right-8 bg-emerald-600 text-white px-8 py-4 rounded-2xl shadow-2xl font-black flex items-center gap-4 animate-bounce z-50">
          <i className="fa-solid fa-circle-check text-xl"></i> CONFIGURAÇÕES ATUALIZADAS!
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
