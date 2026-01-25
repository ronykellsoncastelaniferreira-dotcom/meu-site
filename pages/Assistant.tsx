
import React, { useState, useRef, useEffect } from 'react';
import { User, ChatMessage, UserRole } from '../types';
import { GoogleGenAI } from "@google/genai";

interface AssistantProps {
  currentUser: User;
  assocName: string;
  statute: string;
}

const AssistantPage: React.FC<AssistantProps> = ({ currentUser, assocName, statute }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Mapeamento de papéis para exibição amigável nas instruções
  const roleDisplay = {
    [UserRole.FOUNDER]: 'Fundador',
    [UserRole.BOARD]: 'Mesa Diretora',
    [UserRole.MEMBER]: 'Associado',
    [UserRole.TECH_SUPPORT]: 'Suporte Técnico'
  };

  const SYSTEM_INSTRUCTION = `Você é o ASSISTENTE DE IA INTERNO deste aplicativo associativo (${assocName}).

SUA MISSÃO: Estudar, compreender e respeitar rigorosamente a lógica de permissões e papéis do aplicativo antes de responder. Utilize o "Manual de Uso" interno como base de treinamento.

PAPÉIS E PERMISSÕES:
- Fundador (${UserRole.FOUNDER}): Acesso total. Pode editar tudo: estatutos, permissões, usuários e estrutura. É o dono da plataforma.
- Mesa Diretora (${UserRole.BOARD}): Gestão administrativa. Aprova/recusa itens da vitrine, gerencia membros (admissão), cria enquetes e visualiza o financeiro detalhado (caixa).
- Associado (${UserRole.MEMBER}): Usuário final. Participa de enquetes, sugere itens para a vitrine, visualiza seu próprio status financeiro e lê o estatuto.
- Suporte Técnico (${UserRole.TECH_SUPPORT}): Orientação operacional. Resolve problemas técnicos. Precisa de autorização da Mesa para funções críticas.

O USUÁRIO ATUAL:
Nome: ${currentUser.name}
Papel: ${roleDisplay[currentUser.role]} (${currentUser.role})
Status Financeiro: ${currentUser.paymentStatus}

REGRAS DE OURO:
1. Identifique o perfil acima antes de responder.
2. Responda APENAS com base no que o perfil "${roleDisplay[currentUser.role]}" pode fazer no app.
3. Se ele pedir algo fora da permissão, explique educadamente quem é o responsável (ex: Associado deve pedir à Mesa para aprovar algo).
4. Refira-se à tela "Manual de Uso" para que o usuário leia as instruções completas do seu perfil.
5. NÃO invente novas regras. Se não souber, diga: "Essa informação não está definida nas regras atuais do aplicativo."

OBJETIVO: Ser um guia interno confiável. Ajude o usuário a entender o que ele pode fazer AGORA, dentro do papel dele.`;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages, userMsg].map(m => ({
            role: m.role,
            parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.2,
        },
      });

      const modelText = response.text || 'Desculpe, não consegui processar sua solicitação interna.';

      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: modelText,
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: 'Erro de processamento lógico. Por favor, tente novamente em instantes.',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col max-w-5xl mx-auto bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-200">
      <div className="bg-slate-900 p-8 text-white flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-5">
           <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg border border-white/20">
              <i className="fa-solid fa-shield-halved text-2xl text-white"></i>
           </div>
           <div>
              <h2 className="text-2xl font-black tracking-tight">Assistente de IA</h2>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                Suporte Interno • {roleDisplay[currentUser.role]}
              </p>
           </div>
        </div>
        <div className="hidden md:flex items-center gap-4 text-right">
           <div>
              <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">Base de Conhecimento</span>
              <span className="text-emerald-400 font-bold text-sm">Manual v1.0 Ativo</span>
           </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 bg-slate-50/50">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6 max-w-md mx-auto">
             <div className="w-20 h-20 bg-white border border-slate-200 text-slate-300 rounded-[30px] flex items-center justify-center text-3xl shadow-sm">
                <i className="fa-solid fa-brain"></i>
             </div>
             <div>
                <h3 className="text-xl font-black text-slate-800">Guia Inteligente</h3>
                <p className="text-slate-500 mt-2 font-medium">
                   Pergunte sobre permissões ou como realizar fluxos que você leu no seu Manual de Uso.
                </p>
             </div>
             <div className="grid grid-cols-1 gap-3 w-full">
                <button onClick={() => setInput('O que meu papel me permite fazer no sistema?')} className="p-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-all text-left flex items-center justify-between group">
                   <span>Resumo de Permissões</span>
                   <i className="fa-solid fa-arrow-right text-[10px] text-slate-300 group-hover:text-blue-500"></i>
                </button>
             </div>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
            <div className={`max-w-[85%] md:max-w-[70%] space-y-2`}>
              <div className={`p-5 md:p-6 rounded-[30px] ${
                m.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
              }`}>
                <p className="whitespace-pre-wrap leading-relaxed font-medium text-sm md:text-base">{m.text}</p>
              </div>
              <p className={`text-[10px] font-black uppercase tracking-widest text-slate-400 px-4 ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
                {m.role === 'user' ? currentUser.name : 'Assistente de IA'} • {m.timestamp}
              </p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 p-6 rounded-[30px] rounded-tl-none flex items-center gap-3">
               <div className="flex gap-1.5">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-.5s]"></div>
               </div>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Consultando Manual...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 md:p-10 border-t border-slate-100 bg-white">
        <form onSubmit={handleSend} className="relative flex gap-4">
          <input 
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Dúvida sobre fluxos ou permissões..."
            className="flex-1 px-8 py-5 bg-slate-50 border-2 border-slate-100 rounded-[25px] font-bold text-slate-800 outline-none focus:border-blue-500 focus:bg-white transition-all shadow-inner"
            disabled={isLoading}
          />
          <button type="submit" disabled={!input.trim() || isLoading} className="w-16 h-16 md:w-20 md:h-20 bg-slate-900 text-white rounded-full flex items-center justify-center text-xl shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50">
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </div>
  );
};

export default AssistantPage;
