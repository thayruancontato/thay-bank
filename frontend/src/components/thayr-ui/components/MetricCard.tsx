import React from 'react';
import { Card } from './Card';

export type MetricVariant = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export interface MetricCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    icon?: React.ReactNode;
    variant?: MetricVariant;
    trend?: {
        value: string | number;
        isUp: boolean;
    };
    loading?: boolean;
    onClick?: () => void;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    backgroundImage?: string;
    glass?: boolean;
}

const variantColors: Record<MetricVariant, { main: string; light: string }> = {
    primary: { main: 'var(--tui-primary, #ff7322)', light: '#fff0f0' },
    success: { main: '#2e7d32', light: '#e8f5e9' },
    warning: { main: '#f59e0b', light: '#fffbeb' },
    danger: { main: '#d32f2f', light: '#ffebee' },
    info: { main: '#0288d1', light: '#e1f5fe' },
    neutral: { main: '#6b7280', light: '#f3f4f6' }
};

export function MetricCard({
    title,
    value,
    subtitle,
    icon,
    variant = 'neutral',
    trend,
    loading = false,
    onClick,
    size = 'md',
    backgroundImage,
    glass = false
}: MetricCardProps) {
    const colors = variantColors[variant];

    const getFontSize = () => {
        switch (size) {
            case 'sm': return '1.25rem';
            case 'lg': return '2rem';
            case 'xl': return '2.5rem';
            default: return '1.75rem';
        }
    };

    return (
        <Card
            onClick={onClick}
            hover={!!onClick}
            className="tui-animate-slideUp"
            style={{
                position: 'relative',
                overflow: 'hidden',
                minWidth: 'auto',
                flex: 1,
                background: backgroundImage ? `url(${backgroundImage}) center/cover no-repeat` : (glass ? 'rgba(255, 255, 255, 0.7)' : '#fff'),
                backdropFilter: glass ? 'blur(10px)' : 'none',
                border: glass ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid var(--tui-border, #eee)',
                color: backgroundImage ? '#fff' : '#1e293b'
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div style={{
                    fontSize: '0.75rem',
                    fontWeight: '800',
                    color: backgroundImage ? 'rgba(255,255,255,0.7)' : '#666',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                }}>
                    {title}
                </div>
                {icon && (
                    <div style={{
                        color: backgroundImage ? '#fff' : colors.main,
                        background: backgroundImage ? 'rgba(255,255,255,0.1)' : colors.light,
                        padding: '8px',
                        borderRadius: '0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: backgroundImage ? 'blur(4px)' : 'none'
                    }}>
                        {icon}
                    </div>
                )}
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <div style={{
                    fontSize: getFontSize(),
                    fontWeight: '900',
                    color: backgroundImage ? '#fff' : '#111',
                    fontFamily: 'var(--tui-font-primary)'
                }}>
                    {loading ? '...' : value}
                </div>
                {trend && (
                    <div style={{
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        color: trend.isUp ? '#2e7d32' : '#d32f2f',
                        display: 'flex',
                        alignItems: 'center'
                    }}>
                        {trend.isUp ? '↑' : '↓'} {trend.value}
                    </div>
                )}
            </div>

            {subtitle && (
                <div style={{
                    fontSize: '0.75rem',
                    color: backgroundImage ? 'rgba(255,255,255,0.6)' : '#888',
                    marginTop: '6px',
                    fontWeight: '500'
                }}>
                    {subtitle}
                </div>
            )}

            {/* Subtle accent border */}
            {!backgroundImage && (
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    bottom: 0,
                    width: '4px',
                    background: colors.main
                }} />
            )}
        </Card>
    );
}
