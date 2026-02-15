import React from 'react';
import { Card } from './Card';

export interface FinanceCardProps {
    title: string;
    description?: string;
    amount: number | string;
    date?: string;
    statusLabel?: string;
    statusVariant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
    icon?: React.ReactNode;
    actions?: React.ReactNode;
    isHighlighted?: boolean;
}

export function FinanceCard({
    title,
    description,
    amount,
    date,
    statusLabel,
    statusVariant = 'neutral',
    icon,
    actions,
    isHighlighted = false
}: FinanceCardProps) {
    const statusColors = {
        success: { bg: '#e8f5e9', text: '#2e7d32', border: '#c8e6c9' },
        warning: { bg: '#fffbeb', text: '#f59e0b', border: '#fef3c7' },
        danger: { bg: '#ffebee', text: '#d32f2f', border: '#ffcdd2' },
        info: { bg: '#e1f5fe', text: '#0288d1', border: '#b3e5fc' },
        neutral: { bg: '#f3f4f6', text: '#6b7280', border: '#e5e7eb' }
    };

    const colors = statusColors[statusVariant];

    return (
        <Card
            padding="16px"
            style={{
                border: isHighlighted ? '1px solid var(--tui-primary, #ff7322)' : '1px solid #f0f0f0',
                background: isHighlighted ? '#fffafa' : '#fff'
            }}
        >
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                {/* Icon Slot */}
                {icon && (
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: '#f8fafc',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#64748b'
                    }}>
                        {icon}
                    </div>
                )}

                {/* Main Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                        <h4 style={{
                            margin: 0,
                            fontSize: '0.95rem',
                            fontWeight: '700',
                            color: '#1e293b',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                        }}>
                            {title}
                        </h4>
                        <div style={{
                            fontSize: '1rem',
                            fontWeight: '800',
                            color: '#0f172a',
                            textAlign: 'right'
                        }}>
                            {amount}
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            {description && (
                                <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                                    {description}
                                </span>
                            )}
                            {date && (
                                <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '500' }}>
                                    {date}
                                </span>
                            )}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            {statusLabel && (
                                <span style={{
                                    padding: '4px 10px',
                                    borderRadius: '6px',
                                    fontSize: '0.65rem',
                                    fontWeight: '800',
                                    textTransform: 'uppercase',
                                    background: colors.bg,
                                    color: colors.text,
                                    border: `1px solid ${colors.border}`
                                }}>
                                    {statusLabel}
                                </span>
                            )}
                            {actions && (
                                <div style={{ display: 'flex', gap: '6px' }}>
                                    {actions}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
}
