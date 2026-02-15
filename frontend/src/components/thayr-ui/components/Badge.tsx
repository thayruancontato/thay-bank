import React from 'react';

export type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'default';

export interface BadgeProps {
    children: React.ReactNode;
    variant?: BadgeVariant;
    style?: React.CSSProperties;
    className?: string;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
    success: { background: '#e8f5e9', color: '#2e7d32' },
    warning: { background: '#fff3e0', color: '#e65100' },
    error: { background: '#ffebee', color: '#c62828' },
    info: { background: '#e3f2fd', color: '#1565c0' },
    default: { background: '#f5f5f5', color: '#666' }
};

export function Badge({ children, variant = 'default', style, className }: BadgeProps) {
    return (
        <span
            className={className}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '4px 12px',
                fontSize: '0.8rem',
                fontWeight: 600,
                borderRadius: '20px',
                ...variantStyles[variant],
                ...style
            }}
        >
            {children}
        </span>
    );
}
