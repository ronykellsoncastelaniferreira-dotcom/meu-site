
import { UserRole, UserStatus, User, Poll } from './types';

export const INITIAL_USERS: User[] = [
  {
    id: 'founder-1',
    name: 'Fundador do Sistema',
    email: 'fundador@associacao.com',
    role: UserRole.FOUNDER,
    status: UserStatus.APPROVED,
    joinedAt: new Date().toISOString(),
    paymentStatus: 'UP_TO_DATE',
    // Added missing associationId
    associationId: 'platform_core'
  },
  {
    id: 'board-1',
    name: 'Presidente da Mesa',
    email: 'mesa@associacao.com',
    role: UserRole.BOARD,
    status: UserStatus.APPROVED,
    joinedAt: new Date().toISOString(),
    paymentStatus: 'UP_TO_DATE',
    // Added missing associationId
    associationId: 'platform_core'
  },
  {
    id: 'tech-1',
    name: 'Suporte Técnico',
    email: 'tech@associacao.com',
    role: UserRole.TECH_SUPPORT,
    status: UserStatus.APPROVED,
    joinedAt: new Date().toISOString(),
    paymentStatus: 'UP_TO_DATE',
    // Added missing associationId
    associationId: 'platform_core'
  }
];

export const INITIAL_STATUTE = `
# ESTATUTO SOCIAL DA ASSOCIAÇÃO

## Artigo 1º - Da Denominação e Sede
A associação reger-se-á por este estatuto e pelas disposições legais aplicáveis.

## Artigo 2º - Dos Objetivos
Promover o bem-estar dos associados e a gestão eficiente dos recursos.

## Artigo 3º - Da Admissão
Qualquer interessado poderá solicitar ingresso, sujeito à aprovação da Mesa Diretora.
`;

export const INITIAL_POLLS: Poll[] = [
  {
    id: '1',
    title: 'Nova Sede Social',
    description: 'Devemos alugar um novo espaço para reuniões presenciais?',
    options: [
      { id: 'opt1', text: 'Sim, precisamos de espaço físico', votes: 12 },
      { id: 'opt2', text: 'Não, o modelo digital é suficiente', votes: 5 }
    ],
    createdBy: 'board-1',
    status: 'APPROVED',
    type: 'POLL',
    votes: [],
    // Added missing associationId
    associationId: 'platform_core'
  }
];
