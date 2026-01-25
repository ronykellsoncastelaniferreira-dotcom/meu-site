
import { User, UserRole, Poll, ShowcaseItem, PrivateMessage, ShowcaseItemStatus } from '../types';

const API_BASE_URL = 'https://api.gpa-pro.com/v1';

// Auxiliar para headers de segurança
const getHeaders = () => {
  const currentUser = JSON.parse(localStorage.getItem('assoc_v4_current') || 'null');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
    'X-User-ID': currentUser?.id || '',
    'X-User-Role': currentUser?.role || '',
    'X-Association-ID': currentUser?.associationId || ''
  };
};

export const ApiService = {
  // --- MENSAGENS PRIVADAS ---
  // POST /api/messages -> { receiverId, content }
  async sendMessage(receiverId: string, content: string): Promise<PrivateMessage> {
    const response = await fetch(`${API_BASE_URL}/messages`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ receiverId, content })
    });
    if (!response.ok) throw new Error('Erro ao enviar mensagem');
    return response.json();
  },

  // --- ENQUETES E IDEIAS ---
  // POST /api/polls -> { title, description, type, options }
  async createPoll(pollData: Partial<Poll>): Promise<Poll> {
    const response = await fetch(`${API_BASE_URL}/polls`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(pollData)
    });
    return response.json();
  },

  // PUT /api/polls/:id/vote -> { optionId }
  async votePoll(pollId: string, optionId: string): Promise<Poll> {
    const response = await fetch(`${API_BASE_URL}/polls/${pollId}/vote`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ optionId })
    });
    return response.json();
  },

  // --- VITRINE (SHOWCASE) ---
  // POST /api/showcase -> { name, description, value, images }
  async suggestShowcaseItem(item: Partial<ShowcaseItem>): Promise<ShowcaseItem> {
    const response = await fetch(`${API_BASE_URL}/showcase`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(item)
    });
    return response.json();
  },

  // PATCH /api/showcase/:id/status -> { status: 'APPROVED' | 'REJECTED' }
  async updateShowcaseStatus(id: string, status: ShowcaseItemStatus): Promise<ShowcaseItem> {
    const response = await fetch(`${API_BASE_URL}/showcase/${id}/status`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    return response.json();
  },

  // --- MURAL / AVISOS ---
  // PUT /api/bulletins/:id -> { title, content }
  async updateBulletin(id: string, data: { title: string, content: string }) {
    const response = await fetch(`${API_BASE_URL}/bulletins/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    return response.json();
  }
};
