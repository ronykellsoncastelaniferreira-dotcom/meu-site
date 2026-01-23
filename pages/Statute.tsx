
import React, { useState } from 'react';
import { User, UserRole, AssociationConfig } from '../types';

interface StatuteProps {
  currentUser: User;
  config: AssociationConfig;
  onUpdateConfig: (config: AssociationConfig) => void;
}

const StatutePage: React.FC<StatuteProps> = ({ currentUser, config, onUpdateConfig }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(config.statute);

  const canEdit = currentUser.role === UserRole.FOUNDER || currentUser.role === UserRole.BOARD;

  const handleSave = () => {
    onUpdateConfig({ ...config, statute: content });
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Estatuto da Associação</h2>
        {canEdit && (
          <button 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className={`px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors ${
              isEditing ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
            }`}
          >
            <i className={`fa-solid ${isEditing ? 'fa-save' : 'fa-pen-to-square'}`}></i>
            {isEditing ? 'Salvar Estatuto' : 'Editar Estatuto'}
          </button>
        )}
      </div>

      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
        {isEditing ? (
          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-[60vh] p-4 font-mono text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        ) : (
          <div className="prose prose-slate max-w-none whitespace-pre-wrap font-serif text-lg leading-relaxed text-slate-800">
            {config.statute}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatutePage;
