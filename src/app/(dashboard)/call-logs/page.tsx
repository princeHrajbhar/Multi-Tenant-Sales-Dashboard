'use client';

import { useMemo } from 'react';
import { useAuthStore } from '@/store/authStore';
import { getCallLogsByTenant } from '@/data/mockCallLogs';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import type { CallOutcome } from '@/types';

/**
 * Format duration in seconds to readable format
 */
function formatDuration(seconds: number): string {
    if (seconds === 0) return 'N/A';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
}

/**
 * Get badge variant for call outcome
 */
function getOutcomeBadgeVariant(outcome: CallOutcome): 'success' | 'warning' | 'danger' | 'default' {
    switch (outcome) {
        case 'answered':
            return 'success';
        case 'voicemail':
            return 'warning';
        case 'no-answer':
        case 'busy':
            return 'danger';
    }
}

/**
 * Format outcome label
 */
function formatOutcome(outcome: CallOutcome): string {
    return outcome.split('-').map(word =>
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

/**
 * Call Logs Module Page
 * 
 * Features:
 * - Display tenant-specific call logs
 * - Sorted by date (newest first)
 * - Empty state handling
 * 
 * Optimization: Uses useMemo to avoid recalculation of sorted logs
 */
export default function CallLogsPage() {
    const { user } = useAuthStore();

    // Get call logs for current tenant
    const callLogs = useMemo(() => {
        if (!user) return [];
        const logs = getCallLogsByTenant(user.tenantId);
        // Sort by date (newest first)
        return logs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [user?.tenantId]);

    if (!user) return null;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900">Call Logs</h1>
                <Badge variant="info">
                    {callLogs.length} {callLogs.length === 1 ? 'Call' : 'Calls'}
                </Badge>
            </div>

            {/* Empty State */}
            {callLogs.length === 0 && (
                <Card>
                    <div className="text-center py-12">
                        <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No call logs found</h3>
                        <p className="text-gray-600">No call history available for this tenant.</p>
                    </div>
                </Card>
            )}

            {/* Call Logs List */}
            {callLogs.length > 0 && (
                <div className="grid gap-4">
                    {callLogs.map((log) => (
                        <Card key={log.id}>
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center space-x-3 mb-3">
                                        <h3 className="text-lg font-semibold text-gray-900">{log.leadName}</h3>
                                        <Badge variant={getOutcomeBadgeVariant(log.outcome)}>
                                            {formatOutcome(log.outcome)}
                                        </Badge>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <p className="text-gray-500">Date & Time</p>
                                            <p className="text-gray-900 font-medium">
                                                {new Date(log.date).toLocaleString()}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-gray-500">Duration</p>
                                            <p className="text-gray-900 font-medium">
                                                {formatDuration(log.duration)}
                                            </p>
                                        </div>
                                    </div>

                                    {log.notes && (
                                        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                                            <p className="text-xs text-gray-500 mb-1">Notes</p>
                                            <p className="text-sm text-gray-700">{log.notes}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
