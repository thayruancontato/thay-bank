import React from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

export interface AlertProps {
    children: React.ReactNode;
    variant?: AlertVariant;
    title?: string;
    onClose?: () => void;
    icon?: React.ReactNode;
    style?: React.CSSProperties;
    className?: string;
}

const variantConfig: Record<AlertVariant, { bg: string; border: string; color: string; icon: React.ReactNode }> = {
    info: { bg: '#e3f2fd', border: '#1565c0', color: '#1565c0', icon: <Info size={20} /> },
    success: { bg: '#e8f5e9', border: '#2e7d32', color: '#2e7d32', icon: <CheckCircle size={20} /> },
    warning: { bg: '#fff3e0', border: '#e65100', color: '#e65100', icon: <AlertTriangle size={20} /> },
    error: { bg: '#ffebee', border: '#c62828', color: '#c62828', icon: <AlertCircle size={20} /> }
};

export function Alert({
    children,
    variant = 'info',
    title,
    onClose,
    icon,
    style,
    className
}: AlertProps) {
    const config = variantConfig[variant];

    return (
        <div
            className={className}
            style={{
                display: 'flex',
                gap: '12px',
                padding: '16px',
                borderRadius: '8px',
                background: config.bg,
                borderLeft: `4px solid ${config.border}`,
                ...style
            }}
        >
            <div style={{ color: config.color, flexShrink: 0 }}>
                {icon || config.icon}
            </div>
            <div style={{ flex: 1 }}>
                {title && (
                    <div style={{
                        fontWeight: 700,
                        color: config.color,
                        marginBottom: '4px'
                    }}>
                        {title}
                    </div>
                )}
                <div style={{ color: '#374151', fontSize: '0.95rem' }}>
                    {children}
                </div>
            </div>
            {onClose && (
                <button
                    onClick={onClose}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '2px',
                        color: '#666',
                        flexShrink: 0
                    }}
                >
                    <X size={18} />
                </button>
            )}
        </div>
    );
}
