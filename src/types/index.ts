// Core type definitions for the Multi-Tenant Sales Dashboard

export type TenantId = 'org-a' | 'org-b';
export type Role = 'admin' | 'agent';
export type LeadStatus = 'new' | 'contacted' | 'converted';
export type CallOutcome = 'answered' | 'no-answer' | 'voicemail' | 'busy';

export interface Tenant {
  id: TenantId;
  name: string;
  displayName: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  tenantId: TenantId;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  status: LeadStatus;
  tenantId: TenantId;
  createdAt: string;
  updatedAt: string;
}

export interface CallLog {
  id: string;
  leadId: string;
  leadName: string;
  date: string;
  duration: number; // in seconds
  outcome: CallOutcome;
  notes?: string;
  tenantId: TenantId;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (tenantId: TenantId, role: Role) => void;
  logout: () => void;
  switchTenant: (tenantId: TenantId) => void;
}
