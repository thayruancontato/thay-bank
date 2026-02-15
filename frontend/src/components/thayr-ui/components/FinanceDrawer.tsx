import React, { useState } from 'react';
import { X, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import { PaymentCard, type PaymentData } from './PaymentCard';

export interface FinanceDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    subtitle?: string;
    planName?: string;
    paymentHistory: PaymentData[];
    loading?: boolean;
    onRefresh?: () => void;
    onDeleteAll?: () => void;
    onRefaturar?: () => void;
    readOnly?: boolean;
    primaryColor?: string;

    // Manual Charge Logic (optional features)
    actions?: React.ReactNode;

    // Extended Handlers for PaymentCard
    onDeletePayment?: (id: string) => void;
    onUpdateDueDate?: (id: string, date: string) => void;
    onRestoreDiscount?: (id: string) => void;
    onEditPayment?: (payment: PaymentData) => void;
    onReceiveInCash?: (payment: PaymentData) => void;
}

export function FinanceDrawer({
    isOpen,
    onClose,
    title,
    subtitle,
    planName,
    paymentHistory,
    loading = false,
    onRefresh,
    onDeleteAll,
    onRefaturar,
    readOnly = false,
    primaryColor = "var(--tui-primary, #ff7322)",
    actions,
    onDeletePayment,
    onUpdateDueDate,
    onRestoreDiscount,
    onEditPayment,
    onReceiveInCash
}: FinanceDrawerProps) {
    const [showFuture, setShowFuture] = useState(false);
    const [showPaid, setShowPaid] = useState(false);

    if (!isOpen) return null;

    const pending = paymentHistory
        .filter((p) => !['RECEIVED', 'CONFIRMED', 'RECEIVED_IN_CASH'].includes(p.status.toUpperCase()))
        .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

    const paid = paymentHistory
        .filter((p) => ['RECEIVED', 'CONFIRMED', 'RECEIVED_IN_CASH'].includes(p.status.toUpperCase()))
        .sort((a, b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime());

    const future = pending.slice(1);

    const renderPayment = (p: PaymentData, isCurrent: boolean) => (
        <PaymentCard
            key={p.id}
            payment={p}
            isAdmin={!readOnly}
            isCurrentPayment={isCurrent}
            showPaymentMethods={true}
            primaryColor={primaryColor}
            onDelete={onDeletePayment}
            onUpdateDueDate={onUpdateDueDate}
            onRestoreDiscount={onRestoreDiscount}
            onEdit={onEditPayment}
            onReceiveInCash={onReceiveInCash}
        />
    );

    return (
        <div style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', justifyContent: 'flex-end' }}>
            <div
                onClick={onClose}
                style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }}
            />
            <div style={{
                width: '100%', maxWidth: '800px',
                background: '#fff', height: '100%',
                position: 'relative', display: 'flex', flexDirection: 'column',
                boxShadow: '-5px 0 25px rgba(0,0,0,0.1)',
                animation: 'slideLeft 0.3s ease'
            }}>
                <style>{`
                    @keyframes slideLeft {
                        from { transform: translateX(100%); }
                        to { transform: translateX(0); }
                    }
                `}</style>

                {/* Header */}
                <div style={{ padding: '25px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: '800', margin: 0, color: '#111' }}>{title}</h2>
                        {subtitle && <div style={{ fontSize: '0.85rem', color: '#666', marginTop: '4px' }}>{subtitle}</div>}
                        {planName && (
                            <div style={{ marginTop: '12px' }}>
                                <span style={{
                                    background: primaryColor,
                                    color: '#fff',
                                    padding: '6px 14px',
                                    borderRadius: '8px',
                                    fontSize: '0.9rem',
                                    fontWeight: '800',
                                    textTransform: 'uppercase'
                                }}>
                                    {planName}
                                </span>
                            </div>
                        )}
                    </div>
                    <button onClick={onClose} style={{ background: '#f5f5f5', border: 'none', borderRadius: '50%', padding: '5px', cursor: 'pointer' }}>
                        <X size={24} color="#666" />
                    </button>
                </div>

                {/* Content */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '25px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                        {actions && <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>{actions}</div>}

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <h3 style={{ fontSize: '0.85rem', color: primaryColor, fontWeight: '900', margin: 0, textTransform: 'uppercase' }}>
                                        Histórico Financeiro
                                    </h3>
                                    {onRefresh && (
                                        <button onClick={onRefresh} disabled={loading} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
                                            <RefreshCw size={14} className={loading ? 'spin' : ''} color={primaryColor} />
                                        </button>
                                    )}
                                    {!readOnly && (
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            {onDeleteAll && <button onClick={onDeleteAll} style={{ fontSize: '0.65rem', padding: '4px 8px', borderRadius: '6px', background: '#fff0f0', color: primaryColor, border: '1px solid #fee2e2', fontWeight: '800', cursor: 'pointer' }}>APAGAR TUDO</button>}
                                            {onRefaturar && <button onClick={onRefaturar} style={{ fontSize: '0.65rem', padding: '4px 8px', borderRadius: '6px', background: '#fff', color: primaryColor, border: '1px solid', borderColor: primaryColor, fontWeight: '800', cursor: 'pointer' }}>REFATURAR</button>}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {loading ? (
                                <div style={{ textAlign: 'center', padding: '30px', color: '#888' }}>Carregando...</div>
                            ) : paymentHistory.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '30px', color: '#888', background: '#f9f9f9', borderRadius: '8px' }}>Nenhum pagamento encontrado</div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                    {pending.length > 0 && (
                                        <div>
                                            <div style={{ padding: '4px 0', fontSize: '0.75rem', color: primaryColor, textTransform: 'uppercase', fontWeight: 'bold', borderBottom: '1px solid #fee2e2' }}>
                                                Cobranças em Aberto
                                            </div>
                                            <div style={{ border: '1px solid #fee2e2', borderRadius: '12px', overflow: 'hidden', marginTop: '8px' }}>
                                                {pending.map((p, idx) => (
                                                    <div key={p.id} style={{ borderBottom: idx < pending.length - 1 ? '1px solid #fee2e2' : 'none' }}>
                                                        {renderPayment(p, idx === 0)}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    {future.length > 0 && (
                                        <div>
                                            <div onClick={() => setShowFuture(!showFuture)} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: '0.75rem', color: '#666', fontWeight: 'bold', textTransform: 'uppercase', cursor: 'pointer', borderBottom: '1px solid #eee' }}>
                                                Próximas Faturas ({future.length})
                                                {showFuture ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                            </div>
                                            {showFuture && <div style={{ marginTop: '8px', border: '1px solid #eee', borderRadius: '12px', overflow: 'hidden' }}>{future.map(p => renderPayment(p, false))}</div>}
                                        </div>
                                    )}
                                    {paid.length > 0 && (
                                        <div>
                                            <div onClick={() => setShowPaid(!showPaid)} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: '0.75rem', color: '#2e7d32', fontWeight: 'bold', textTransform: 'uppercase', cursor: 'pointer', borderBottom: '1px solid #eee' }}>
                                                Faturas Pagas ({paid.length})
                                                {showPaid ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                            </div>
                                            {showPaid && <div style={{ marginTop: '8px', border: '1px solid #eee', borderRadius: '12px', overflow: 'hidden' }}>{paid.map(p => renderPayment(p, false))}</div>}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div style={{ padding: '20px', borderTop: '1px solid #eee', background: '#fcfcfc' }}>
                    <button onClick={onClose} style={{ width: '100%', padding: '12px', background: '#fff', border: '1px solid #ddd', borderRadius: '8px', color: '#666', fontWeight: 'bold', cursor: 'pointer' }}>Fechar</button>
                </div>
            </div>
        </div>
    );
}

const style = document.createElement('style');
style.textContent = `
    .spin { animation: spin 1s linear infinite; }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
`;
document.head.appendChild(style);
