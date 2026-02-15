import { Card, Badge } from './thayr-ui';
import { Calendar, CreditCard, MoreHorizontal } from 'lucide-react';

export interface ChargeCardProps {
    transaction: any;
    onClick?: () => void;
}

export function ChargeCard({ transaction, onClick }: ChargeCardProps) {
    const isCredit = (transaction.value || 0) >= 0;
    const statusColor = isCredit ? '#10b981' : '#ef4444';

    const formatDate = (dateString: string) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Math.abs(val));
    };

    return (
        <Card
            hover
            onClick={onClick}
            style={{
                marginBottom: '16px',
                borderLeft: `4px solid ${statusColor}`,
                position: 'relative'
            }}
            padding="16px"
        >
            {/* Top Row: Description and Value */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={{ flex: 1, paddingRight: '10px' }}>
                    <h3 style={{
                        margin: 0,
                        fontSize: '0.95rem',
                        fontWeight: '700',
                        color: '#1e293b',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    }}>
                        {transaction.description || 'Sem descrição'}
                    </h3>
                    <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                        ID: {transaction.id ? transaction.id.substring(0, 8) : '...'}
                    </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <span style={{
                        display: 'block',
                        fontSize: '1rem',
                        fontWeight: '800',
                        color: statusColor
                    }}>
                        {isCredit ? '+' : '-'} {formatCurrency(transaction.value || 0)}
                    </span>
                    <Badge variant={isCredit ? 'success' : 'error'} style={{ fontSize: '0.65rem', marginTop: '4px' }}>
                        {isCredit ? 'RECEBIDO' : 'PAGO'}
                    </Badge>
                </div>
            </div>

            <div style={{ height: '1px', background: '#f1f5f9', margin: '0 0 12px 0' }} />

            {/* Bottom Row: Details */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#64748b' }}>
                        <Calendar size={14} />
                        {formatDate(transaction.date)}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#64748b' }}>
                        <CreditCard size={14} />
                        {transaction.paymentMethod || transaction.billingType || 'PIX'}
                    </div>
                </div>

                {/* Status/Action Placeholder */}
                <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: '#f8fafc',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#94a3b8'
                }}>
                    <MoreHorizontal size={16} />
                </div>
            </div>
        </Card>
    );
}
