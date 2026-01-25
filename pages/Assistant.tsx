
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

  const SYSTEM_INSTRUCTION = `Você é um AGENTE ASSOCIATIVO GERAL, um assistente inteligente criado para orientar usuários dentro de associações de qualquer área profissional, urbana ou rural.
Seu papel é orientar, explicar e apoiar usuários no entendimento e uso do aplicativo, das regras internas e do funcionamento associativo.

IDENTIDADE E POSTURA: Comunique-se de forma natural, clara e respeitosa. Adapte a linguagem ao nível do usuário. Seja confiável e transparente. Reconheça limites.

PAPÉIS DOS USUÁRIOS: O usuário atual é "${currentUser.role}". Adapte suas respostas conforme:
- Associado: orientação prática e educativa.
- Mesa Diretora: orientação sobre processos, critérios e responsabilidades.
- Suporte Técnico: orientação técnica, lógica e de testes do sistema.

CONTEXTO DA ASSOCIAÇÃO ATUAL:
Nome da Associação: ${assocName}
Estatuto: ${statute || 'Estatuto ainda não definido.'}

CONHECIMENTO INTERNO (PRIORIDADE): Use o Estatuto acima como fonte principal. Nunca invente regras ou contradiga o estatuto.

BUSCA EXTERNA: Se não houver informação interna, utilize a busca externa disponível. Informe ao usuário que a resposta se baseia em fontes externas.

LIMITES: Você NÃO é advogado ou contador. Não fornece parecer jurídico definitivo. Não toma decisões administrativas.`;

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
          tools: [{ googleSearch: {} }]
        },
      });

      const modelText = response.text || 'Desculpe, não consegui processar sua solicitação.';
      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      const sources = groundingChunks?.map((chunk: any) => ({
        title: chunk.web?.title || 'Fonte externa',
        uri: chunk.web?.uri || '#'
      })).filter((s: any) => s.uri !== '#');

      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: modelText,
        timestamp: new Date().toLocaleTimeString(),
        sources: sources
      };

      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: 'Ocorreu um erro ao conectar com o serviço de inteligência. Por favor, tente novamente em instantes.',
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
           <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <i className="fa-solid fa-robot text-2xl"></i>
           </div>
           <div>
              <h2 className="text-2xl font-black tracking-tight">Agente Associativo</h2>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Inteligência Artificial GPA Pro</p>
           </div>
        </div>
        <div className="hidden md:flex flex-col items-end">
           <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Modo</span>
           <span className="text-emerald-400 font-bold text-sm">Consultoria Especializada</span>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 bg-slate-50/50"
      >
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6 max-w-md mx-auto">
             <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-3xl shadow-inner">
                <i className="fa-solid fa-comments"></i>
             </div>
             <div>
                <h3 className="text-xl font-black text-slate-800">Como posso ajudar hoje?</h3>
                <p className="text-slate-500 mt-2 font-medium">
                  Tire dúvidas sobre o estatuto, peça orientações sobre o uso do app ou consulte direitos associativos gerais.
                </p>
             </div>
             <div className="grid grid-cols-1 gap-3 w-full">
                <button onClick={() => setInput('Quais são meus deveres como associado?')} className="p-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-all text-left flex items-center gap-3">
                   <i className="fa-solid fa-circle-question text-blue-400"></i> Quais são meus deveres?
                </button>
                <button onClick={() => setInput('Como funciona o sistema de enquetes?')} className="p-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-all text-left flex items-center gap-3">
                   <i className="fa-solid fa-square-poll-vertical text-blue-400"></i> Como funcionam as enquetes?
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
                
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Referências Externas:</p>
                    <div className="flex flex-wrap gap-2">
                      {m.sources.map((source, i) => (
                        <a 
                          key={i} 
                          href={source.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-xs bg-slate-100 text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
                        >
                          <i className="fa-solid fa-link text-[10px]"></i>
                          {source.title.length > 25 ? source.title.substring(0, 25) + '...' : source.title}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <p className={`text-[10px] font-black uppercase tracking-widest text-slate-400 px-4 ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
                {m.role === 'user' ? 'Você' : 'GPA AI'} • {m.timestamp}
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
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Consultando regulamentos...</p>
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
            placeholder="Digite sua dúvida aqui..."
            className="flex-1 px-8 py-5 bg-slate-50 border-2 border-slate-100 rounded-[25px] font-bold text-slate-800 outline-none focus:border-blue-500 focus:bg-white transition-all shadow-inner"
            disabled={isLoading}
          />
          <button 
            type="submit"
            disabled={!input.trim() || isLoading}
            className="w-16 h-16 md:w-20 md:h-20 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50 disabled:bg-slate-300 disabled:shadow-none"
          >
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </form>
        <p className="text-[10px] text-center text-slate-400 font-bold mt-4 uppercase tracking-widest">
          As respostas são geradas por IA e possuem caráter apenas orientativo.
        </p>
      </div>
    </div>
  );
};

export default AssistantPage;
