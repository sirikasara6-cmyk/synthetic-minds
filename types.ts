
export enum AppTab {
  DASHBOARD = 'DASHBOARD',
  CHATS = 'CHATS',
  PEST_SCANNER = 'PEST_SCANNER',
  SCHEMES = 'SCHEMES',
  VOICE = 'VOICE'
}

export interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface Scheme {
  name: string;
  description: string;
  eligibility: string;
  link: string;
}
