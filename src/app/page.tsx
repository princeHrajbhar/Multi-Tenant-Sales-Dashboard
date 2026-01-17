'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Card } from '@/components/ui/Card';
import type { TenantId, Role } from '@/types';

const tenantOptions = [
    { value: 'org-a', label: 'Organization A' },
    { value: 'org-b', label: 'Organization B' },
];

const roleOptions = [
    { value: 'admin', label: 'Admin' },
    { value: 'agent', label: 'Agent' },
];

/**
 * Login page - Mock authentication
 * 
 * Features:
 * - Modern design
 * - Tenant selection
 * - Role selection
 * - No backend required
 */
export default function LoginPage() {
    const [selectedTenant, setSelectedTenant] = useState<TenantId>('org-a');
    const [selectedRole, setSelectedRole] = useState<Role>('admin');
    const { login, isAuthenticated } = useAuthStore();
    const router = useRouter();

    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            router.push('/leads');
        }
    }, [isAuthenticated, router]);

    const handleLogin = () => {
        login(selectedTenant, selectedRole);
        // Navigation handled by useEffect
    };

    // Prevent flash of login screen if authenticated
    if (isAuthenticated) return null;

    return (
        <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/20 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-400/20 rounded-full blur-[100px]"></div>
            </div>

            <div className="w-full max-w-md z-10">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-3xl font-bold shadow-lg shadow-blue-500/30 mb-6">
                        SD
                    </div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">Welcome Back</h1>
                    <p className="text-slate-500 text-lg">Sign in to your dashboard</p>
                </div>

                <div className="bg-white/70 backdrop-blur-xl border border-white/50 shadow-2xl rounded-3xl p-8 space-y-6">
                    <div className="space-y-5">
                        <Select
                            label="Select Organization"
                            options={tenantOptions}
                            value={selectedTenant}
                            onChange={(e) => setSelectedTenant(e.target.value as TenantId)}
                            className="bg-white/50 focus:bg-white transition-colors"
                        />

                        <Select
                            label="Select Role"
                            options={roleOptions}
                            value={selectedRole}
                            onChange={(e) => setSelectedRole(e.target.value as Role)}
                            className="bg-white/50 focus:bg-white transition-colors"
                        />

                        <Button
                            onClick={handleLogin}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 py-3 text-lg rounded-xl"
                            size="lg"
                        >
                            Sign In
                        </Button>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                        <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100/50">
                            <p className="text-sm text-blue-800 text-center">
                                <span className="font-semibold block mb-1">Demo Mode Active</span>
                                Select your tenant and role to simulate login.
                            </p>
                        </div>
                    </div>
                </div>

                <p className="text-center text-slate-400 text-sm mt-8">
                    © 2026 Sales Dashboard. All rights reserved.
                </p>
            </div>
        </div>
    );
}
