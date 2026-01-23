
import { User, AssociationConfig, Poll, UserRole, UserStatus } from './types';
import { INITIAL_USERS, INITIAL_STATUTE, INITIAL_POLLS } from './constants';

const STORAGE_KEYS = {
  USERS: 'assoc_users',
  CONFIG: 'assoc_config',
  POLLS: 'assoc_polls',
  CURRENT_USER: 'assoc_current_user'
};

export const getStore = () => {
  const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || JSON.stringify(INITIAL_USERS));
  const config = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONFIG) || JSON.stringify({
    name: 'Minha Associação Comunitária',
    statute: INITIAL_STATUTE
  }));
  const polls = JSON.parse(localStorage.getItem(STORAGE_KEYS.POLLS) || JSON.stringify(INITIAL_POLLS));
  const currentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || 'null');

  return { users, config, polls, currentUser };
};

export const saveUsers = (users: User[]) => localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
export const saveConfig = (config: AssociationConfig) => localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config));
export const savePolls = (polls: Poll[]) => localStorage.setItem(STORAGE_KEYS.POLLS, JSON.stringify(polls));
export const saveCurrentUser = (user: User | null) => localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
