
import React, { useState } from 'react';
import { User, UserRole, AssociationConfig, FontSizePreference } from '../types';

interface SettingsProps {
  currentUser: User;
  users: User[];
  config: AssociationConfig;
  onUpdateConfig: (config: AssociationConfig) => void;
  onUpdateUsers: (users: User[]) => void;
}

const SettingsPage: React.FC<SettingsProps> = ({ currentUser, users, config, onUpdateConfig, onUpdateUsers }) => {
  const [name, setName] = useState(config.name);
  const [success, setSuccess] = useState(false);
  const [theme, setTheme] = useState('Azul Profissional');

  const isFounder = currentUser.role === UserRole.FOUNDER;
  const isBoard = currentUser.role === UserRole.BOARD || isFounder;
  const isTech = currentUser.role === UserRole.TECH_SUPPORT || isFounder;

  const handleSaveName = () => {
    onUpdateConfig({ ...config, name });
    showSuccess();
  };

  const handleFontSizeChange = (size: FontSizePreference) => {
    const updatedUsers = users.map(u => 
      u.id === currentUser.id ? { ...u, fontSizePreference: size } : u
    );
    onUpdateUsers(updatedUsers);
    showSuccess();
  };

  const showSuccess = () => {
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
          
          {/* Sessão de Acessibilidade - Todos os usuários */}
          <section className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm space-y-8">
            <h3 className="font-black text-2xl text-slate-800 flex items-center gap-3">
              <i className="fa-solid fa-universal-access text-blue-600"></i> Acessibilidade Visual
            </h3>
            
            <div className="space-y-6">
              <div className="space-y-4">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Tamanho do Texto no App</label>
                <div className="grid grid-cols-3 gap-4">
                  {(['SMALL', 'MEDIUM', 'LARGE'] as FontSizePreference[]).map((size) => (
                    <button
                      key={size}
                      onClick={() => handleFontSizeChange(size)}
                      className={`py-6 rounded-[25px] border-2 font-black transition-all flex flex-col items-center gap-2 ${
                        (currentUser.fontSizePreference || 'SMALL') === size
                          ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-md'
                          : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200 hover:text-slate-600'
                      }`}
                    >
                      <span className={size === 'SMALL' ? 'text-xs' : size === 'MEDIUM' ? 'text-base' : 'text-xl'}>
                        Aa
                      </span>
                      <span className="text-[10px] uppercase tracking-widest">
                        {size === 'SMALL' ? 'Pequena' : size === 'MEDIUM' ? 'Média' : 'Grande'}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-400 font-medium italic mt-2">
                  * Esta configuração altera a escala de todos os textos, menus e mensagens do aplicativo.
                </p>
              </div>
            </div>
          </section>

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
            </section>
          )}
        </div>

        <aside className="space-y-8">
          <div className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm flex flex-col gap-8">
             <div className="space-y-2">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Plataforma</p>
                <p className="text-3xl font-black text-slate-800">GPA Pro <span className="text-blue-600 text-sm">v3.2</span></p>
             </div>
             
             <div className="pt-8 border-t border-slate-100 text-slate-400 text-xs font-medium italic">
                Preferências de acessibilidade são vinculadas à sua conta e serão sincronizadas em qualquer dispositivo.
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
