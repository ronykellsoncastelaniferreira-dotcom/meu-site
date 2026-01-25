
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

  const fontSizeOptions: { id: FontSizePreference, label: string, iconSize: string }[] = [
    { id: 'SMALL', label: 'Pequena (Padrão)', iconSize: 'text-sm' },
    { id: 'MEDIUM', label: 'Média', iconSize: 'text-lg' },
    { id: 'LARGE', label: 'Grande', iconSize: 'text-2xl' }
  ];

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
          
          {/* Sessão de Acessibilidade */}
          <section className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm space-y-8" aria-labelledby="accessibility-heading">
            <div className="flex items-center justify-between">
                <h3 id="accessibility-heading" className="font-black text-2xl text-slate-800 flex items-center gap-3">
                  <i className="fa-solid fa-universal-access text-blue-600" aria-hidden="true"></i> Acessibilidade Visual
                </h3>
                <span className="bg-blue-100 text-blue-700 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Sincronizado</span>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-bold text-slate-600">Ajuste o tamanho do texto para uma leitura mais confortável.</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" role="radiogroup" aria-label="Seleção de tamanho de fonte">
                  {fontSizeOptions.map((option) => {
                    const isActive = (currentUser.fontSizePreference || 'SMALL') === option.id;
                    return (
                      <button
                        key={option.id}
                        role="radio"
                        aria-checked={isActive}
                        onClick={() => handleFontSizeChange(option.id)}
                        className={`group relative py-8 px-4 rounded-[30px] border-2 transition-all flex flex-col items-center justify-center gap-4 ${
                          isActive
                            ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-md ring-4 ring-blue-100'
                            : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-300 hover:bg-white hover:text-slate-600'
                        }`}
                      >
                        <div className={`font-black flex items-center justify-center h-12 ${option.iconSize}`}>
                          Aa
                        </div>
                        <span className="text-xs font-black uppercase tracking-widest text-center">
                          {option.label}
                        </span>
                        {isActive && (
                            <div className="absolute top-4 right-4 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center border-2 border-white animate-in zoom-in">
                                <i className="fa-solid fa-check text-[8px] text-white"></i>
                            </div>
                        )}
                      </button>
                    );
                  })}
                </div>
                <div className="p-6 bg-slate-50 rounded-[25px] border border-slate-200 flex gap-4 items-start">
                    <i className="fa-solid fa-circle-info text-blue-500 mt-1"></i>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                        Ao alterar esta configuração, o sistema recalcula proporcionalmente todos os menus, botões, mensagens e o assistente de IA para garantir a melhor experiência de uso.
                    </p>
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

          {/* Sessão Técnica */}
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
                Preferências de acessibilidade são vinculadas à sua conta e serão sincronizadas em qualquer dispositivo através do seu perfil.
             </div>
          </div>
        </aside>
      </div>

      {success && (
        <div className="fixed bottom-10 right-10 bg-slate-900 text-white px-10 py-5 rounded-full shadow-2xl font-black flex items-center gap-5 animate-bounce z-50 border-2 border-emerald-500">
          <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
            <i className="fa-solid fa-check text-sm"></i>
          </div>
          PREFERÊNCIAS APLICADAS!
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
