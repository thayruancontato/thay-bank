import React from 'react';
import { CheckCircle, AlertCircle, Clock, XCircle, Info } from 'lucide-react';

export type StatusType = 'paid' | 'pending' | 'overdue' | 'canceled' | 'info';

export interface StatusTagProps {
    status: StatusType;
    label?: string;
    showIcon?: boolean;
    style?: React.CSSProperties;
}

const statusConfig: Record<StatusType, { bg: string; text: string; border: string; icon: any; defaultLabel: string }> = {
    paid: { bg: '#e8f5e9', text: '#2e7d32', border: '#c8e6c9', icon: CheckCircle, defaultLabel: 'Pago' },
    pending: { bg: '#fff7e6', text: '#d48806', border: '#ffe58f', icon: Clock, defaultLabel: 'Pendente' },
    overdue: { bg: '#fff1f0', text: '#cf1322', border: '#ffa39e', icon: AlertCircle, defaultLabel: 'Atrasado' },
    canceled: { bg: '#f5f5f5', text: '#595959', border: '#d9d9d9', icon: XCircle, defaultLabel: 'Cancelado' },
    info: { bg: '#e6f7ff', text: '#096dd9', border: '#91d5ff', icon: Info, defaultLabel: 'Info' }
};

export function StatusTag({
    status,
    label,
    showIcon = true,
    style
}: StatusTagProps) {
    const config = statusConfig[status];
    const Icon = config.icon;

    return (
        <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            borderRadius: '100px',
            fontSize: '0.7rem',
            fontWeight: '800',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            background: config.bg,
            color: config.text,
            border: `1px solid ${config.border}`,
            whiteSpace: 'nowrap',
            ...style
        }}>
            {showIcon && <Icon size={12} strokeWidth={3} />}
            {label || config.defaultLabel}
        </span>
    );
}
