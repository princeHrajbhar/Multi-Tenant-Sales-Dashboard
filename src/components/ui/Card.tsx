import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    description?: string;
}

/**
 * Modern Card component with glassmorphism support
 */
export function Card({ children, className = '', title, description }: CardProps) {
    return (
        <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md ${className}`}>
            {title && (
                <div className="px-6 py-5 border-b border-gray-50 bg-gradient-to-r from-gray-50/50 to-white">
                    <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                    {description && (
                        <p className="text-sm text-gray-500 mt-1">{description}</p>
                    )}
                </div>
            )}
            <div className="p-6">{children}</div>
        </div>
    );
}
