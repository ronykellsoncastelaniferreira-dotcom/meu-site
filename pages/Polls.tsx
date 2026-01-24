
import React, { useState } from 'react';
import { User, UserRole, Poll } from '../types';

interface PollsProps {
  currentUser: User;
  polls: Poll[];
  onUpdatePolls: (polls: Poll[]) => void;
}

const PollsPage: React.FC<PollsProps> = ({ currentUser, polls, onUpdatePolls }) => {
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const isBoard = currentUser.role === UserRole.FOUNDER || currentUser.role === UserRole.BOARD;

  const handleCreate = () => {
    const newPoll: Poll = {
      id: Math.random().toString(36).substring(7),
      title: newTitle,
      description: newDesc,
      type: 'POLL',
      status: isBoard ? 'APPROVED' : 'PENDING',
      createdBy: currentUser.id,
      options: [
        { id: '1', text: 'Sim / Concordo', votes: 0 },
        { id: '2', text: 'Não / Discordo', votes: 0 }
      ],
      votes: [],
      // Added missing associationId from current user context
      associationId: currentUser.associationId
    };
    onUpdatePolls([...polls, newPoll]);
    setShowCreate(false);
    setNewTitle('');
    setNewDesc('');
  };

  const handleVote = (pollId: string, optionId: string) => {
    const updated = polls.map(poll => {
      if (poll.id === pollId) {
        if (poll.votes?.includes(currentUser.id)) return poll;
        return {
          ...poll,
          votes: [...(poll.votes || []), currentUser.id],
          options: poll.options.map(opt => 
            opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
          )
        };
      }
      return poll;
    });
    onUpdatePolls(updated);
  };

  const handleApprove = (pollId: string) => {
    onUpdatePolls(polls.map(p => p.id === pollId ? { ...p, status: 'APPROVED' } : p));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Enquetes & Decisões</h2>
        <button 
          onClick={() => setShowCreate(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-md transition-all"
        >
          <i className="fa-solid fa-plus"></i> Criar Nova
        </button>
      </div>

      {showCreate && (
        <div className="bg-white p-6 rounded-xl border-2 border-blue-500 shadow-lg">
          <h3 className="text-lg font-bold mb-4">Nova Enquete / Ideia</h3>
          <div className="space-y-4">
            <input 
              placeholder="Título"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
            />
            <textarea 
              placeholder="Descrição ou proposta detalhada"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg h-24"
            />
            <div className="flex gap-2 justify-end">
              <button onClick={() => setShowCreate(false)} className="px-4 py-2 text-slate-600 font-bold">Cancelar</button>
              <button onClick={handleCreate} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold">Enviar</button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {polls.map(poll => {
          const hasVoted = poll.votes?.includes(currentUser.id);
          const totalVotes = poll.options.reduce((acc, o) => acc + o.votes, 0);

          return (
            <div key={poll.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                  poll.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {poll.status === 'PENDING' ? 'Aguardando Aprovação' : 'Ativa'}
                </span>
                <span className="text-xs text-slate-400">{totalVotes} votos</span>
              </div>
              <h3 className="font-bold text-lg text-slate-800">{poll.title}</h3>
              <p className="text-sm text-slate-600 mt-2 mb-4 flex-1">{poll.description}</p>

              {poll.status === 'PENDING' && isBoard ? (
                <button 
                  onClick={() => handleApprove(poll.id)}
                  className="w-full py-2 bg-emerald-100 text-emerald-700 font-bold rounded-lg hover:bg-emerald-200 transition-colors"
                >
                  Aprovar Enquete
                </button>
              ) : poll.status === 'APPROVED' ? (
                <div className="space-y-3">
                  {poll.options.map(opt => {
                    const pct = totalVotes > 0 ? (opt.votes / totalVotes) * 100 : 0;
                    return (
                      <button 
                        key={opt.id}
                        disabled={hasVoted}
                        onClick={() => handleVote(poll.id, opt.id)}
                        className={`w-full relative group transition-all overflow-hidden rounded-lg border ${
                          hasVoted ? 'cursor-default border-slate-200' : 'hover:border-blue-500 border-slate-300'
                        }`}
                      >
                        <div 
                          className={`absolute inset-y-0 left-0 ${hasVoted ? 'bg-blue-50' : 'bg-transparent'} transition-all`}
                          style={{ width: `${pct}%` }}
                        />
                        <div className="relative px-4 py-3 flex justify-between items-center z-10">
                          <span className={`font-medium ${hasVoted ? 'text-slate-800' : 'text-slate-600 group-hover:text-blue-600'}`}>
                            {opt.text}
                          </span>
                          <span className="text-xs font-bold text-slate-400">{Math.round(pct)}%</span>
                        </div>
                      </button>
                    );
                  })}
                  {hasVoted && <p className="text-center text-xs text-emerald-600 font-bold mt-2">✓ Seu voto foi registrado</p>}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PollsPage;
