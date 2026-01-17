'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { canAccessSettings } from '@/utils/permissions';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

/**
 * Settings Page - Admin Only
 * 
 * Features:
 * - Access control (Admin only)
 * - Redirects Agent to leads page
 * - Settings placeholder UI
 */
export default function SettingsPage() {
    const { user } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        // Redirect if not admin
        if (user && !canAccessSettings(user.role)) {
            router.push('/leads');
        }
    }, [user, router]);

    if (!user || !canAccessSettings(user.role)) {
        return null;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
                <Badge variant="info">Admin Only</Badge>
            </div>

            <Card title="Application Settings">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Organization Name
                        </label>
                        <input
                            type="text"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter organization name"
                            defaultValue={user.tenantId === 'org-a' ? 'Organization A' : 'Organization B'}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Timezone
                        </label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <option>UTC</option>
                            <option>America/New_York</option>
                            <option>America/Los_Angeles</option>
                            <option>Europe/London</option>
                        </select>
                    </div>

                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            id="notifications"
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            defaultChecked
                        />
                        <label htmlFor="notifications" className="text-sm text-gray-700">
                            Enable email notifications
                        </label>
                    </div>
                </div>
            </Card>

            <Card title="User Management">
                <p className="text-gray-600">
                    User management features coming soon. This is a placeholder for admin-level settings.
                </p>
            </Card>

            <Card title="Data & Privacy">
                <p className="text-gray-600">
                    Configure data retention policies and privacy settings here.
                </p>
            </Card>
        </div>
    );
}
