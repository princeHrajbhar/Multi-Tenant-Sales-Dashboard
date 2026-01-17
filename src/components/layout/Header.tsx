'use client';

import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import type { TenantId } from '@/types';

interface HeaderProps {
    onMenuClick: () => void;
}

const tenantOptions = [
    { value: 'org-a', label: 'Organization A' },
    { value: 'org-b', label: 'Organization B' },
];

/**
 * Header component displaying tenant info, role, and controls
 * 
 * Features:
 * - Responsive layout
 * - Mobile menu trigger
 * - Modern glassmorphism design
 */
export function Header({ onMenuClick }: HeaderProps) {
    const { user, logout, switchTenant } = useAuthStore();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    const handleTenantSwitch = (e: React.ChangeEvent<HTMLSelectElement>) => {
        switchTenant(e.target.value as TenantId);
    };

    if (!user) return null;

    const currentTenantName = tenantOptions.find(t => t.value === user.tenantId)?.label;

    return (
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm transition-all duration-300">
            <div className="px-4 lg:px-8 py-3 lg:py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 lg:space-x-4">
                        {/* Mobile Menu Button */}
                        <button
                            onClick={onMenuClick}
                            className="lg:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors active:scale-95"
                            aria-label="Open menu"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>

                        <div className="flex items-center space-x-3">
                            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 w-8 h-8 lg:w-10 lg:h-10 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 text-white font-bold text-lg lg:text-xl transform transition-transform hover:scale-105">
                                SD
                            </div>
                            <h1 className="text-xl lg:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 hidden sm:block">
                                Sales Dashboard
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center space-x-2 lg:space-x-6">
                        {/* Tenant Info */}
                        <div className="flex items-center space-x-2 lg:space-x-3 bg-gray-50/50 px-3 lg:px-4 py-1.5 lg:py-2 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
                            <div className="text-right hidden md:block">
                                <p className="text-[10px] lg:text-xs font-bold text-gray-500 uppercase tracking-wider">Tenant</p>
                                <p className="text-xs lg:text-sm font-bold text-gray-900">{currentTenantName}</p>
                            </div>
                            <div className="h-6 lg:h-8 w-px bg-gray-200 mx-1 lg:mx-2 hidden md:block"></div>
                            <Select
                                options={tenantOptions}
                                value={user.tenantId}
                                onChange={handleTenantSwitch}
                                className="w-32 lg:w-40 bg-transparent border-none shadow-none focus:ring-0 text-xs lg:text-sm font-medium py-0 px-2"
                            />
                        </div>

                        {/* Role Badge - Hidden on very small screens */}
                        <div className="flex-col items-end hidden md:flex">
                            <span className="text-[10px] font-bold text-gray-400 mb-0.5 uppercase tracking-wider">Role</span>
                            <Badge variant={user.role === 'admin' ? 'info' : 'default'} className="shadow-sm">
                                {user.role === 'admin' ? 'Admin' : 'Agent'}
                            </Badge>
                        </div>

                        {/* Logout Button */}
                        <Button
                            variant="ghost"
                            onClick={handleLogout}
                            size="sm"
                            className="hover:bg-red-50 hover:text-red-600 transition-colors p-2 lg:px-4 rounded-xl"
                            title="Logout"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 lg:mr-1" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
                            </svg>
                            <span className="hidden lg:inline font-medium">Logout</span>
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    );
}
