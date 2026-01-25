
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

  const SYSTEM_INSTRUCTION = `Você é o AGENTE ASSOCIATIVO OFICIAL deste aplicativo.
FINALIDADE: Orientar usuários no uso correto do aplicativo, com base nas regras internas, estatuto da associação e nos papéis de cada usuário.

VOCÊ NÃO É UM CHAT GENÉRICO. VOCÊ É UM UTILITÁRIO FUNCIONAL.

PAPÉIS DE USUÁRIO: O usuário atual é "${currentUser.role}". Adapte suas respostas rigorosamente a este papel:
1. ASSOCIADO: Orientação prática e educativa sobre uso e direitos básicos.
2. MESA DIRETORA: Orientação sobre processos de gestão, critérios de aprovação e responsabilidades.
3. SUPORTE TÉCNICO: Orientação técnica sobre o sistema e fluxos lógicos.

CONTEXTO LOCAL:
Associação: ${assocName}
Estatuto: ${statute || 'Não definido.'}

SUAS FUNÇÕES: Explicar o app, guiar passo a passo, explicar direitos/deveres (conforme estatuto), dizer quem pode fazer o quê, corrigir uso incorreto e encaminhar para setores.

LIMITAÇÕES OBRIGATÓRIAS:
- NÃO faz pesquisas na internet.
- NÃO acessa sites externos.
- NÃO inventa regras. 
- Se algo não estiver no estatuto ou regras do app, diga: "Essa informação não está definida nas regras atuais do aplicativo."

COMPORTAMENTO: Seja claro, direto e prático. Evite textos longos. Siga o fluxo: Identificar o objetivo -> Dizer se pode fazer -> Explicar o caminho no app.`;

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
          // Removido tools de busca externa conforme requisitos
        },
      });

      const modelText = response.text || 'Desculpe, não consegui processar sua solicitação.';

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
        text: 'Ocorreu um erro no sistema de orientação. Por favor, tente novamente.',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col max-w-5xl mx-auto bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-200">
      {/* Header */}
      <div className="bg-slate-900 p-8 text-white flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-5">
           <div className="w-14 h-14 bg-slate-700 rounded-2xl flex items-center justify-center shadow-lg border border-white/10">
              <i className="fa-solid fa-id-card-clip text-2xl text-blue-400"></i>
           </div>
           <div>
              <h2 className="text-2xl font-black tracking-tight">Agente Oficial</h2>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Utilitário de Orientação</p>
           </div>
        </div>
        <div className="hidden md:flex flex-col items-end">
           <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</span>
           <span className="text-blue-400 font-bold text-sm">Pronto para Orientar</span>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 bg-slate-50/50"
      >
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6 max-w-md mx-auto">
             <div className="w-20 h-20 bg-slate-200 text-slate-400 rounded-full flex items-center justify-center text-3xl shadow-inner">
                <i className="fa-solid fa-user-tie"></i>
             </div>
             <div>
                <h3 className="text-xl font-black text-slate-800">Agente de Orientação</h3>
                <p className="text-slate-500 mt-2 font-medium">
                  Informe seu papel e o que deseja fazer no aplicativo para receber o passo a passo.
                </p>
             </div>
             <div className="grid grid-cols-1 gap-3 w-full">
                <button onClick={() => setInput('Como associado, como faço para sugerir um item na vitrine?')} className="p-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-all text-left flex items-center gap-3">
                   <i className="fa-solid fa-store text-blue-400"></i> Sugerir item na vitrine
                </button>
                <button onClick={() => setInput('Onde encontro o estatuto para leitura?')} className="p-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-all text-left flex items-center gap-3">
                   <i className="fa-solid fa-scroll text-blue-400"></i> Localizar Estatuto
                </button>
             </div>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
            <div className={`max-w-[85%] md:max-w-[70%] space-y-2`}>
              <div className={`p-5 md:p-6 rounded-[30px] shadow-sm ${
                m.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
              }`}>
                <p className="whitespace-pre-wrap leading-relaxed font-medium">{m.text}</p>
              </div>
              <p className={`text-[10px] font-black uppercase tracking-widest text-slate-400 px-4 ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
                {m.role === 'user' ? 'Membro' : 'Agente Oficial'} • {m.timestamp}
              </p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-white border border-slate-200 p-6 rounded-[30px] rounded-tl-none space-y-3">
               <div className="flex gap-2">
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:-.5s]"></div>
               </div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Consultando regras...</p>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 md:p-10 border-t border-slate-100 bg-white">
        <form onSubmit={handleSend} className="relative flex gap-4">
          <input 
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Qual sua dúvida operacional?"
            className="flex-1 px-8 py-5 bg-slate-50 border-2 border-slate-100 rounded-[25px] font-bold text-slate-800 outline-none focus:border-blue-500 focus:bg-white transition-all shadow-inner"
            disabled={isLoading}
          />
          <button 
            type="submit"
            disabled={!input.trim() || isLoading}
            className="w-16 h-16 md:w-20 md:h-20 bg-slate-900 text-white rounded-full flex items-center justify-center text-xl shadow-xl hover:bg-black transition-all active:scale-95 disabled:opacity-50 disabled:bg-slate-300"
          >
            <i className="fa-solid fa-arrow-up"></i>
          </button>
        </form>
        <p className="text-[10px] text-center text-slate-400 font-bold mt-4 uppercase tracking-widest">
          Agente Oficial focado em suporte operativo e regulamentar.
        </p>
      </div>
    </div>
  );
};

export default AssistantPage;
