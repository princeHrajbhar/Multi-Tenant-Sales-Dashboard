import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
    className?: string;
}

/**
 * Modern Badge component
 */
export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
    const variantStyles = {
        default: 'bg-gray-100 text-gray-700 border-gray-200',
        success: 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-500/20',
        warning: 'bg-amber-50 text-amber-700 border-amber-200 ring-amber-500/20',
        danger: 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-500/20',
        info: 'bg-blue-50 text-blue-700 border-blue-200 ring-blue-500/20',
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border ${variantStyles[variant]} ring-1 ring-inset ${className}`}>
            {children}
        </span>
    );
}
