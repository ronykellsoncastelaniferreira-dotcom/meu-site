
export enum UserRole {
  FOUNDER = 'FOUNDER',
  BOARD = 'BOARD',
  MEMBER = 'MEMBER',
  TECH_SUPPORT = 'TECH_SUPPORT'
}

export enum UserStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  INVITED = 'INVITED'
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
  associationId: string; // Multi-association isolation
  isPrimary?: boolean;   // The buyer/owner of the association
  isTechAuthorized?: boolean; // Specific for Tech Support role
}

export interface Association {
  id: string;
  name: string;
  ownerId: string;
  createdAt: string;
}

export interface Invitation {
  email: string;
  role: UserRole;
  associationId: string;
  invitedBy: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  sources?: { title: string; uri: string }[];
}

export interface PrivateMessage {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  associationId: string;
}

export interface Poll {
  id: string;
  title: string;
  description: string;
  options: { id: string; text: string; votes: number }[];
  createdBy: string;
  status: 'PENDING' | 'APPROVED' | 'CLOSED';
  type: 'POLL' | 'IDEA';
  votes?: string[];
  associationId: string;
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
  associationId: string;
  images?: string[]; // Up to 3 base64 images
}

export interface AssociationConfig {
  name: string;
  statute: string;
}
