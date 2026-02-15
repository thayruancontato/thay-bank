import React from 'react';
import { Inbox } from 'lucide-react';

export interface EmptyStateProps {
    title?: string;
    description?: string;
    icon?: React.ReactNode;
    action?: React.ReactNode;
    style?: React.CSSProperties;
    className?: string;
}

export function EmptyState({
    title = 'Nenhum item encontrado',
    description,
    icon,
    action,
    style,
    className
}: EmptyStateProps) {
    return (
        <div
            className={className}
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 20px',
                textAlign: 'center',
                ...style
            }}
        >
            <div style={{
                marginBottom: '16px',
                opacity: 0.5,
                color: '#999'
            }}>
                {icon || <Inbox size={64} />}
            </div>
            <h3 style={{
                fontSize: '1.2rem',
                fontWeight: 600,
                color: '#374151',
                margin: '0 0 8px 0'
            }}>
                {title}
            </h3>
            {description && (
                <p style={{
                    fontSize: '0.95rem',
                    color: '#6b7280',
                    maxWidth: '300px',
                    margin: '0 0 20px 0'
                }}>
                    {description}
                </p>
            )}
            {action}
        </div>
    );
}
