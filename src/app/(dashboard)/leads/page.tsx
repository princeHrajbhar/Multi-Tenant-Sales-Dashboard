'use client';

import { useState, useMemo } from 'react';
import { useAuthStore } from '@/store/authStore';
import { getLeadsByTenant } from '@/data/mockLeads';
import { canEditLeads } from '@/utils/permissions';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Select } from '@/components/ui/Select';
import type { LeadStatus, Lead } from '@/types';

const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'new', label: 'New' },
    { value: 'contacted', label: 'Contacted' },
    { value: 'converted', label: 'Converted' },
];

/**
 * Get badge variant based on lead status
 */
function getStatusBadgeVariant(status: LeadStatus): 'default' | 'warning' | 'success' {
    switch (status) {
        case 'new':
            return 'default';
        case 'contacted':
            return 'warning';
        case 'converted':
            return 'success';
    }
}

/**
 * Leads Module Page
 * 
 * Features:
 * - Display tenant-specific leads
 * - Filter by status
 * - Edit status (Admin only)
 * - Loading and empty states
 * 
 * Optimization: Uses useMemo for filtered leads to avoid recalculation
 */
export default function LeadsPage() {
    const { user } = useAuthStore();
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [isLoading, setIsLoading] = useState(false);
    const [leads, setLeads] = useState<Lead[]>(() =>
        user ? getLeadsByTenant(user.tenantId) : []
    );

    // Watch for tenant changes and update leads
    const currentLeads = useMemo(() => {
        if (!user) return [];
        return getLeadsByTenant(user.tenantId);
    }, [user?.tenantId]);

    // Update leads when tenant changes
    if (user && leads[0]?.tenantId !== user.tenantId) {
        setLeads(currentLeads);
    }

    // Filter leads by status
    const filteredLeads = useMemo(() => {
        if (statusFilter === 'all') return leads;
        return leads.filter(lead => lead.status === statusFilter);
    }, [leads, statusFilter]);

    const handleStatusChange = (leadId: string, newStatus: LeadStatus) => {
        if (!user || !canEditLeads(user.role)) return;

        setLeads(prevLeads =>
            prevLeads.map(lead =>
                lead.id === leadId
                    ? { ...lead, status: newStatus, updatedAt: new Date().toISOString() }
                    : lead
            )
        );
    };

    if (!user) return null;

    const canEdit = canEditLeads(user.role);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900">Leads</h1>
                <Badge variant="info">
                    {filteredLeads.length} {filteredLeads.length === 1 ? 'Lead' : 'Leads'}
                </Badge>
            </div>

            {/* Filter */}
            <Card>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <label className="text-sm font-medium text-gray-700 whitespace-nowrap">Filter by Status:</label>
                    <Select
                        options={statusOptions}
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full sm:w-48"
                    />
                </div>
            </Card>

            {/* Loading State */}
            {isLoading && (
                <Card>
                    <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading leads...</p>
                    </div>
                </Card>
            )}

            {/* Empty State */}
            {!isLoading && filteredLeads.length === 0 && (
                <Card>
                    <div className="text-center py-12">
                        <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No leads found</h3>
                        <p className="text-gray-600">
                            {statusFilter === 'all'
                                ? 'No leads available for this tenant.'
                                : `No leads with status "${statusFilter}".`}
                        </p>
                    </div>
                </Card>
            )}

            {/* Leads List */}
            {!isLoading && filteredLeads.length > 0 && (
                <div className="grid gap-4">
                    {filteredLeads.map((lead) => (
                        <Card key={lead.id}>
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center space-x-3 mb-2">
                                        <h3 className="text-lg font-semibold text-gray-900">{lead.name}</h3>
                                        <Badge variant={getStatusBadgeVariant(lead.status)}>
                                            {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-gray-600">
                                        <strong>Phone:</strong> {lead.phone}
                                    </p>
                                    {lead.email && (
                                        <p className="text-sm text-gray-600">
                                            <strong>Email:</strong> {lead.email}
                                        </p>
                                    )}
                                    <p className="text-xs text-gray-500 mt-2">
                                        Last updated: {new Date(lead.updatedAt).toLocaleString()}
                                    </p>
                                </div>

                                {/* Status Selector - Admin Only */}
                                {canEdit && (
                                    <div className="ml-4">
                                        <Select
                                            label="Change Status"
                                            options={[
                                                { value: 'new', label: 'New' },
                                                { value: 'contacted', label: 'Contacted' },
                                                { value: 'converted', label: 'Converted' },
                                            ]}
                                            value={lead.status}
                                            onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                                            className="w-40"
                                        />
                                    </div>
                                )}

                                {/* Read-only status for Agent */}
                                {!canEdit && (
                                    <div className="ml-4 text-right">
                                        <p className="text-xs text-gray-500 mb-1">Status</p>
                                        <p className="text-sm font-medium text-gray-700">
                                            {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-1">(Read-only)</p>
                                    </div>
                                )}
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
