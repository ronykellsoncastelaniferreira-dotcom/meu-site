
import React from 'react';
import { User, UserRole } from '../types';

interface ManualProps {
  user: User;
}

const ManualPage: React.FC<ManualProps> = ({ user }) => {
  const role = user.role;

  const getManualContent = () => {
    // Shared accessibility section for all roles
    const accessibilityNote = "Ajuste de Acessibilidade: Você pode personalizar o tamanho da fonte em 'Ajustes' para melhor legibilidade.";

    switch (role) {
      case UserRole.FOUNDER:
        return {
          title: "Manual do Fundador (Master)",
          intro: "Você detém o controle total da infraestrutura da plataforma GPA Pro. Sua função é supervisionar múltiplas associações e garantir a integridade do sistema.",
          can: [
            "Editar estatutos e configurações de qualquer associação.",
            "Visualizar todos os usuários e convites do sistema.",
            "Alternar entre visões de outros perfis para testes (Modo Preview).",
            "Personalizar o tamanho da fonte para apresentações.",
            "Acessar ferramentas técnicas avançadas e logs."
          ],
          cannot: [
            "Realizar movimentações financeiras diretas sem registro em ata (regra de conformidade).",
            "Excluir dados críticos sem backup prévio."
          ],
          screens: [
            { name: "Painel", desc: "Visão geral da saúde de todas as unidades." },
            { name: "Membros", desc: "Gestão completa de admissões e privilégios." },
            { name: "Ajustes", desc: "Configuração de acessibilidade, temas e estrutura PWA." }
          ],
          flows: [
            { task: "Criar Nova Associação", step: "Acesse o registro ou use o painel de administração para gerar um novo ID de associação." },
            { task: "Mudar Papel", step: "Use o seletor no topo da tela (Navbar) para ver o app como Associado ou Mesa." }
          ]
        };
      case UserRole.BOARD:
        return {
          title: "Manual da Mesa Diretora",
          intro: "Você é responsável pela gestão administrativa e institucional da associação. Suas ações refletem as decisões da diretoria.",
          can: [
            "Aprovar ou recusar membros pendentes.",
            "Gerenciar a Vitrine (Aprovar/Recusar produtos e serviços).",
            "Visualizar o Fluxo de Caixa e situação financeira detalhada.",
            "Configurar o tamanho da fonte do aplicativo para facilitar a gestão.",
            "Criar e gerenciar enquetes de votação."
          ],
          cannot: [
            "Alterar o e-mail de outros membros sem autorização.",
            "Acessar configurações técnicas de cache (restrito ao Suporte/Fundador)."
          ],
          screens: [
            { name: "Membros", desc: "Local onde você libera o acesso de novos interessados." },
            { name: "Financeiro", desc: "Visão do caixa e lista de inadimplência para cobrança." },
            { name: "Ajustes", desc: "Controle de acessibilidade e nome da associação." }
          ],
          flows: [
            { task: "Aprovar Item da Vitrine", step: "Vá em Vitrine > Sugestões Pendentes > Clique em Aprovar." },
            { task: "Configurar Acessibilidade", step: "Vá em Ajustes > Selecione o tamanho desejado (Pequeno, Médio ou Grande)." }
          ]
        };
      case UserRole.TECH_SUPPORT:
        return {
          title: "Manual do Suporte Técnico",
          intro: "Sua função é garantir que o aplicativo funcione corretamente para todos e orientar os usuários em dificuldades operacionais.",
          can: [
            "Revalidar cache do sistema e verificar status do Service Worker.",
            "Orientar usuários sobre como usar o ajuste de fonte.",
            "Verificar se as preferências de acessibilidade estão sendo aplicadas.",
            "Visualizar o estatuto para tirar dúvidas de fluxos."
          ],
          cannot: [
            "Aprovar membros ou movimentar financeiro.",
            "Editar o nome da associação (restrito à Mesa/Fundador)."
          ],
          screens: [
            { name: "Assistente IA", desc: "Canal principal para suporte direto aos membros." },
            { name: "Ajustes", desc: "Painel de manutenção técnica, estilos e acessibilidade." },
            { name: "Painel", desc: "Verificação de métricas básicas de uso." }
          ],
          flows: [
            { task: "Limpar Cache", step: "Vá em Ajustes > Ferramentas Técnicas > Revalidar Cache." },
            { task: "Auxílio em Acessibilidade", step: "Instrua o usuário a ir em Ajustes para mudar o tamanho da fonte conforme necessidade visual." }
          ]
        };
      default: // Associado
        return {
          title: "Manual do Associado",
          intro: "Bem-vindo à sua comunidade digital. Use este app para participar ativamente da sua associação e aproveitar benefícios exclusivos.",
          can: [
            "Votar em enquetes e propor novas ideias.",
            "Sugerir itens para a Vitrine Associativa.",
            "Personalizar o tamanho do texto (Ajustes) para uma leitura confortável.",
            "Consultar sua própria situação financeira.",
            "Ler o estatuto social atualizado."
          ],
          cannot: [
            "Ver o caixa detalhado da associação (apenas seu status pessoal).",
            "Aprovar novos membros ou excluir conteúdo de terceiros."
          ],
          screens: [
            { name: "Vitrine", desc: "Veja o que a comunidade recomenda ou sugira algo novo." },
            { name: "Enquetes", desc: "Dê sua opinião nas decisões importantes." },
            { name: "Ajustes", desc: "Configure o tamanho da fonte para sua conta." }
          ],
          flows: [
            { task: "Sugerir Produto", step: "Vitrine > Botão 'Sugerir Item' > Preencha os dados e anexe fotos." },
            { task: "Ajustar Fonte", step: "Vá em Ajustes > Acessibilidade Visual > Escolha entre Pequena, Média ou Grande." }
          ]
        };
    }
  };

  const content = getManualContent();

  return (
    <div className="max-w-4xl mx-auto pb-20 animate-in fade-in duration-500">
      {/* Header */}
      <div className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm mb-8">
        <div className="flex items-center gap-6 mb-6">
           <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-3xl">
              <i className="fa-solid fa-book-open"></i>
           </div>
           <div>
              <h1 className="text-3xl font-black text-slate-800 tracking-tight">{content.title}</h1>
              <p className="text-blue-600 font-bold uppercase text-xs tracking-widest">Documentação Oficial GPA Pro</p>
           </div>
        </div>
        <p className="text-slate-600 text-lg leading-relaxed">{content.intro}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Permissões */}
        <div className="space-y-6">
          <section className="bg-emerald-50 border-2 border-emerald-100 p-8 rounded-[35px]">
            <h3 className="text-emerald-800 font-black text-xl mb-4 flex items-center gap-3">
               <i className="fa-solid fa-circle-check"></i> O que você pode fazer
            </h3>
            <ul className="space-y-3">
              {content.can.map((item, i) => (
                <li key={i} className="flex gap-3 text-emerald-700 text-sm font-medium">
                   <span className="text-emerald-400">•</span> {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-red-50 border-2 border-red-100 p-8 rounded-[35px]">
            <h3 className="text-red-800 font-black text-xl mb-4 flex items-center gap-3">
               <i className="fa-solid fa-circle-xmark"></i> O que você NÃO pode fazer
            </h3>
            <ul className="space-y-3">
              {content.cannot.map((item, i) => (
                <li key={i} className="flex gap-3 text-red-700 text-sm font-medium">
                   <span className="text-red-400">•</span> {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Telas e Fluxos */}
        <div className="space-y-8">
          <section className="bg-white border border-slate-200 p-8 rounded-[35px] shadow-sm">
            <h3 className="text-slate-800 font-black text-xl mb-6 flex items-center gap-3">
               <i className="fa-solid fa-layer-group text-blue-600"></i> Guia de Telas
            </h3>
            <div className="space-y-4">
              {content.screens.map((screen, i) => (
                <div key={i} className="flex items-start gap-4 p-3 hover:bg-slate-50 rounded-2xl transition-colors">
                   <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                   <div>
                      <p className="font-black text-slate-800">{screen.name}</p>
                      <p className="text-xs text-slate-500 font-medium">{screen.desc}</p>
                   </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-slate-900 text-white p-8 rounded-[35px] shadow-xl">
            <h3 className="text-white font-black text-xl mb-6 flex items-center gap-3">
               <i className="fa-solid fa-route text-blue-400"></i> Fluxos Comuns
            </h3>
            <div className="space-y-6">
              {content.flows.map((flow, i) => (
                <div key={i} className="space-y-1">
                   <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{flow.task}</p>
                   <p className="text-sm text-slate-300 leading-relaxed">{flow.step}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Ajuda */}
      <div className="mt-12 p-8 bg-blue-600 rounded-[40px] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
         <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl">
               <i className="fa-solid fa-headset"></i>
            </div>
            <div>
               <h3 className="text-xl font-black">Precisa de ajuda extra?</h3>
               <p className="text-blue-100 text-sm">Escalone suas dúvidas para o Suporte Técnico ou Mesa Diretora.</p>
            </div>
         </div>
         <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-black hover:bg-slate-100 transition-all active:scale-95">
            ABRIR CHAMADO
         </button>
      </div>
    </div>
  );
};

export default ManualPage;
