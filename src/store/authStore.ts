import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthState, TenantId, Role, User } from '@/types';

/**
 * Zustand store for authentication and tenant management
 * 
 * Features:
 * - Persists to localStorage for session management
 * - Handles login/logout
 * - Supports tenant switching
 * - Globally accessible throughout the app
 * 
 * Optimization: Using Zustand instead of Context API to avoid unnecessary re-renders
 */
export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,

            login: (tenantId: TenantId, role: Role) => {
                // Mock user creation based on selected tenant and role
                const user: User = {
                    id: `user-${Date.now()}`,
                    name: role === 'admin' ? 'Admin User' : 'Agent User',
                    email: `${role}@${tenantId}.com`,
                    role,
                    tenantId,
                };

                set({ user, isAuthenticated: true });
            },

            logout: () => {
                set({ user: null, isAuthenticated: false });
            },

            switchTenant: (tenantId: TenantId) => {
                set((state) => {
                    if (!state.user) return state;

                    return {
                        user: {
                            ...state.user,
                            tenantId,
                        },
                    };
                });
            },
        }),
        {
            name: 'auth-storage', // localStorage key
        }
    )
);
