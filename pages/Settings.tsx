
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

  const fontSizeOptions: { id: FontSizePreference, label: string, iconSize: string, desc: string }[] = [
    { id: 'SMALL', label: 'Pequena', iconSize: 'text-sm', desc: 'Densidade alta (Padrão)' },
    { id: 'MEDIUM', label: 'Média', iconSize: 'text-lg', desc: 'Conforto equilibrado' },
    { id: 'LARGE', label: 'Grande', iconSize: 'text-2xl', desc: 'Máxima legibilidade' }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      <div className="flex items-center gap-5">
        <div className="p-5 bg-slate-900 text-white rounded-[24px] shadow-xl">
          <i className="fa-solid fa-sliders text-3xl"></i>
        </div>
        <div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">Preferências</h2>
          <p className="text-slate-500 font-bold text-lg">Personalização e acessibilidade da conta.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          
          {/* Sessão de Acessibilidade */}
          <section className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm space-y-8" aria-labelledby="accessibility-title">
            <div className="flex items-center justify-between border-b border-slate-50 pb-6">
                <h3 id="accessibility-title" className="font-black text-2xl text-slate-800 flex items-center gap-3">
                  <i className="fa-solid fa-universal-access text-blue-600"></i> Acessibilidade Visual
                </h3>
                <span className="text-[10px] font-black bg-blue-50 text-blue-600 px-3 py-1 rounded-full uppercase tracking-tighter">Sincronizado</span>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-6">
                <p className="text-sm font-bold text-slate-600 leading-relaxed">
                  Selecione o tamanho de texto ideal para sua leitura. Esta configuração afeta menus, mensagens, enquetes e o assistente de IA.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" role="radiogroup" aria-label="Tamanho da fonte">
                  {fontSizeOptions.map((option) => {
                    const isActive = (currentUser.fontSizePreference || 'SMALL') === option.id;
                    return (
                      <button
                        key={option.id}
                        onClick={() => handleFontSizeChange(option.id)}
                        role="radio"
                        aria-checked={isActive}
                        className={`group relative py-8 px-4 rounded-[30px] border-2 transition-all flex flex-col items-center justify-center gap-3 ${
                          isActive
                            ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-md ring-4 ring-blue-50'
                            : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-300 hover:bg-white hover:text-slate-600'
                        }`}
                      >
                        <div className={`font-black flex items-center justify-center h-10 ${option.iconSize}`}>
                          Aa
                        </div>
                        <div className="text-center">
                            <span className="text-xs font-black uppercase tracking-widest block">
                            {option.label}
                            </span>
                            <span className="text-[10px] font-medium opacity-60 block mt-1">
                                {option.desc}
                            </span>
                        </div>
                        
                        {isActive && (
                            <div className="absolute top-4 right-4 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center border-2 border-white animate-in zoom-in duration-300">
                                <i className="fa-solid fa-check text-[10px] text-white"></i>
                            </div>
                        )}
                      </button>
                    );
                  })}
                </div>
                
                <div className="p-6 bg-slate-900 rounded-[30px] text-white/90 flex gap-5 items-start">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                        <i className="fa-solid fa-circle-info text-blue-400"></i>
                    </div>
                    <div className="space-y-1">
                        <p className="font-black text-sm uppercase tracking-wider">Como funciona?</p>
                        <p className="text-xs text-slate-400 font-medium leading-relaxed">
                            Nossa tecnologia de <strong>Root Scaling</strong> recalcula o layout inteiro em tempo real. Não é apenas o texto que cresce, mas todo o aplicativo se adapta para manter a proporção e usabilidade.
                        </p>
                    </div>
                </div>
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
        </div>

        <aside className="space-y-8">
          <div className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm flex flex-col gap-8">
             <div className="space-y-2">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Plataforma</p>
                <p className="text-3xl font-black text-slate-800">GPA Pro <span className="text-blue-600 text-sm">v3.3</span></p>
             </div>
             
             <div className="pt-8 border-t border-slate-100 text-slate-400 text-xs font-medium italic leading-relaxed">
                Suas preferências de acessibilidade visual são vinculadas ao seu login e serão aplicadas automaticamente em qualquer navegador.
             </div>
          </div>
        </aside>
      </div>

      {success && (
        <div className="fixed bottom-10 right-10 bg-slate-900 text-white px-10 py-5 rounded-full shadow-2xl font-black flex items-center gap-5 animate-in slide-in-from-bottom duration-300 z-50 border-2 border-emerald-500">
          <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
            <i className="fa-solid fa-check text-sm text-white"></i>
          </div>
          CONFIGURAÇÃO APLICADA!
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
