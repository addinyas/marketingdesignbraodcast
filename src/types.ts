/**
 * Broadcast & CRM Pro - Type Definitions
 */

export type NavigationMenu =
  | 'dashboard'
  | 'broadcast'
  | 'scheduled'
  | 'customer'
  | 'calculator'
  | 'history'
  | 'inbox'
  | 'ai_guide'
  | 'worker_monitor'
  | 'settings'
  | 'pengaturan';

export type DesignArchetype = 'slate-precision' | 'obsidian-fintech' | 'nordic-minimal';
export type ThemeMode = 'dark' | 'light';

export interface UserProfile {
  name: string;
  email: string;
  gender: 'Laki-laki' | 'Perempuan';
  role: string;
  npoId: string;
  nickname: string;
  phone: string;
  kios: string;
  avatarUrl: string;
}

export type CustomerType = 'NMC' | 'REFI';
export type CoriRating = 'HIGH' | 'MEDIUM' | 'LOW';

export interface Customer {
  id: string;
  contractNo: string;
  name: string;
  type: CustomerType;
  motorType: string;
  vCode: string;
  motorYear: number;
  otrPrice: number;
  plafon: number;
  cori: CoriRating;
  phone: string;
  remainingInstallments: number;
  monthlyInstallment: number;
  overdueDays: number;
  lastContactDate?: string;
  borrowedFrom?: string;
  isOwner?: boolean;
  notes?: string;
}

export interface BroadcastTemplate {
  id: string;
  name: string;
  content: string;
  category: 'promo' | 'reminder' | 'renewal' | 'followup';
  isDefault?: boolean;
  createdDate: string;
}

export type DeliveryStatus = 'DELIVERED' | 'FAILED' | 'PENDING' | 'QUEUED';

export interface BroadcastHistoryItem {
  id: string;
  contractNo: string;
  customerName: string;
  motorType: string;
  phone: string;
  message: string;
  status: DeliveryStatus;
  sentAt: string;
  failureReason?: string;
  retryCount?: number;
}

export interface ScheduledJob {
  id: string;
  title: string;
  time: string;
  repeat: 'Harian' | 'Hari Kerja' | 'Mingguan' | 'Khusus';
  status: 'ACTIVE' | 'PAUSED';
  templateIds: string[];
  totalTarget: number;
  completedCount: number;
  failedCount: number;
  category: string;
}

export interface AutoReplyRule {
  id: string;
  keyword: string;
  matchType: 'contains' | 'exact' | 'regex';
  replyMessage: string;
  isActive: boolean;
  triggerCount: number;
}

export interface ChatMessage {
  id: string;
  customerId: string;
  sender: 'customer' | 'agent' | 'ai';
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  aiSuggested?: boolean;
}

export interface WorkerStatus {
  id: string;
  name: string;
  status: 'IDLE' | 'ACTIVE' | 'ERROR' | 'PAUSED';
  queueWaiting: number;
  queueProcessing: number;
  sentToday: number;
  failedToday: number;
  ratePerMinute: number;
  uptime: string;
  lastActivity: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: string;
  read: boolean;
}
