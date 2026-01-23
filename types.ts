
export enum UserRole {
  FOUNDER = 'FOUNDER',
  BOARD = 'BOARD',
  MEMBER = 'MEMBER',
  TECH_SUPPORT = 'TECH_SUPPORT'
}

export enum UserStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  status: UserStatus;
  joinedAt: string;
  paymentStatus: 'UP_TO_DATE' | 'OVERDUE';
}

export interface Poll {
  id: string;
  title: string;
  description: string;
  options: { id: string; text: string; votes: number }[];
  createdBy: string;
  status: 'PENDING' | 'APPROVED' | 'CLOSED';
  type: 'POLL' | 'IDEA';
  votes?: string[]; // user IDs who voted
}

export enum ShowcaseItemStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface ShowcaseItem {
  id: string;
  name: string;
  description: string;
  value: number;
  observations: string;
  status: ShowcaseItemStatus;
  suggestedBy: string;
  suggestedByName: string;
}

export interface AssociationConfig {
  name: string;
  statute: string;
}
