
import { User, Association, Poll, ShowcaseItem, Invitation, PrivateMessage } from './types';

const STORAGE_KEYS = {
  USERS: 'assoc_v4_users',
  ASSOCIATIONS: 'assoc_v4_list',
  POLLS: 'assoc_v4_polls',
  SHOWCASE: 'assoc_v4_showcase',
  INVITATIONS: 'assoc_v4_invites',
  MESSAGES: 'assoc_v4_messages',
  CURRENT_USER: 'assoc_v4_current'
};

export const getStore = () => {
  return {
    users: JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]') as User[],
    associations: JSON.parse(localStorage.getItem(STORAGE_KEYS.ASSOCIATIONS) || '[]') as Association[],
    polls: JSON.parse(localStorage.getItem(STORAGE_KEYS.POLLS) || '[]') as Poll[],
    showcase: JSON.parse(localStorage.getItem(STORAGE_KEYS.SHOWCASE) || '[]') as ShowcaseItem[],
    invitations: JSON.parse(localStorage.getItem(STORAGE_KEYS.INVITATIONS) || '[]') as Invitation[],
    messages: JSON.parse(localStorage.getItem(STORAGE_KEYS.MESSAGES) || '[]') as PrivateMessage[],
    currentUser: JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || 'null') as User | null
  };
};

export const saveUsers = (data: User[]) => localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(data));
export const saveAssociations = (data: Association[]) => localStorage.setItem(STORAGE_KEYS.ASSOCIATIONS, JSON.stringify(data));
export const savePolls = (data: Poll[]) => localStorage.setItem(STORAGE_KEYS.POLLS, JSON.stringify(data));
export const saveShowcase = (data: ShowcaseItem[]) => localStorage.setItem(STORAGE_KEYS.SHOWCASE, JSON.stringify(data));
export const saveInvitations = (data: Invitation[]) => localStorage.setItem(STORAGE_KEYS.INVITATIONS, JSON.stringify(data));
export const saveMessages = (data: PrivateMessage[]) => localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(data));
export const saveCurrentUser = (data: User | null) => localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(data));
