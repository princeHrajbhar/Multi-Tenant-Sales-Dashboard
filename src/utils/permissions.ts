import type { Role } from '@/types';

/**
 * Permission checks for role-based access control
 * 
 * Centralized permission logic to ensure consistency across the app
 */

export function canEditLeads(role: Role): boolean {
    return role === 'admin';
}

export function canAccessSettings(role: Role): boolean {
    return role === 'admin';
}

export function hasPermission(role: Role, permission: 'edit-leads' | 'access-settings'): boolean {
    switch (permission) {
        case 'edit-leads':
            return canEditLeads(role);
        case 'access-settings':
            return canAccessSettings(role);
        default:
            return false;
    }
}

export function getRoleLabel(role: Role): string {
    return role === 'admin' ? 'Admin' : 'Agent';
}
