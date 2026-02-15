import { ExternalLink, Trash2, Calendar, Barcode, CreditCard, Pencil, Wallet } from 'lucide-react';

export interface PaymentData {
    id: string;
    description?: string;
    value: number;
    dueDate: string;
    status: string;
    billingType?: 'BOLETO' | 'PIX' | 'CREDIT_CARD' | 'UNDEFINED';
    discount?: {
        value: number;
        type?: 'FIXED' | 'PERCENTAGE';
    };
    invoiceUrl?: string;
    pixQrCode?: string;
    pixQrCodeUrl?: string;
    externalReference?: string;
}

export interface PaymentCardProps {
    payment: PaymentData;
    isCurrentPayment?: boolean;
    isAdmin?: boolean;
    responsibleName?: string;
    responsiblePhone?: string;
    showPaymentMethods?: boolean;
    onDelete?: (id: string) => void;
    onUpdateDueDate?: (id: string, currentDueDate: string) => void;
    onRestoreDiscount?: (id: string) => void;
    onEdit?: (payment: PaymentData) => void;
    onReceiveInCash?: (payment: PaymentData) => void;
    statusLabelOverride?: string;
    hidePayButton?: boolean;
    primaryColor?: string;
}

export function PaymentCard({
    payment: p,
    isCurrentPayment = false,
    isAdmin = false,
    showPaymentMethods = false,
    onDelete,
    onUpdateDueDate,
    onRestoreDiscount,
    onEdit,
    onReceiveInCash,
    statusLabelOverride,
    hidePayButton = false,
    primaryColor = "var(--tui-primary, #ff7322)"
}: PaymentCardProps) {
    const isPending = !['RECEIVED', 'CONFIRMED', 'RECEIVED_IN_CASH'].includes(p.status.toUpperCase());
    const hasDiscount = (p.discount?.value ?? 0) > 0;
    const isManual = p.externalReference?.includes('MANUAL_');
    const dueDate = new Date(p.dueDate + 'T12:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const notDueYet = dueDate >= today;
    const dueDateFormatted = dueDate.toLocaleDateString('pt-BR');
    const shortDueDate = `${dueDate.getDate().toString().padStart(2, '0')}/${(dueDate.getMonth() + 1).toString().padStart(2, '0')}`;

    // Calculate days until due

    const getStatusColor = (s: string) => {
        const n = s?.toLowerCase() || 'pendente';
        if (['received', 'confirmed', 'received_in_cash'].includes(n)) return '#2e7d32';
        if (['overdue'].includes(n)) return '#c62828';
        return '#f57c00';
    };

    const getStatusLabel = (s: string) => {
        if (statusLabelOverride) return statusLabelOverride.toUpperCase();
        const n = s?.toLowerCase() || 'pendente';
        if (['received', 'confirmed', 'received_in_cash'].includes(n)) return 'PAGO';
        if (['overdue'].includes(n)) return 'ATRASADO';
        return 'PENDENTE';
    };

    // status color

    return (
        <div
            style={{
                height: '100%',
                boxSizing: 'border-box',
                maxWidth: '100%',
                display: 'flex',
                flexDirection: 'column',
                padding: '16px 20px',
                borderBottom: '1px solid #f0f0f0',
                borderRadius: '12px',
                margin: '2px',
                background: statusLabelOverride?.toUpperCase() === 'EM DIA'
                    ? '#f0fdf4'
                    : (isCurrentPayment ? 'linear-gradient(135deg, #fff5f5 0%, #ffffff 100%)' : '#fff'),
                borderLeft: statusLabelOverride?.toUpperCase() === 'EM DIA'
                    ? '4px solid #2e7d32'
                    : (isCurrentPayment ? `4px solid ${primaryColor}` : 'none'),
                paddingLeft: (isCurrentPayment || statusLabelOverride) ? '17px' : '20px',
                ...(statusLabelOverride?.toUpperCase() === 'EM DIA' ? {
                    boxShadow: 'inset 0 0 10px rgba(46, 125, 50, 0.05)'
                } : (isCurrentPayment ? {
                    boxShadow: `inset 0 0 10px ${primaryColor}0D`
                } : {}))
            }}
        >
            {/* Linha 1: Descrição + Status */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px', flex: 1 }}>
                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <div style={{
                            fontWeight: '600',
                            color: '#333',
                            fontSize: '0.9rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.3px'
                        }}>
                            {p.description || 'Mensalidade'}
                        </div>
                        {isAdmin && isManual && (
                            <span style={{
                                fontSize: '0.65rem',
                                background: '#eee',
                                color: '#666',
                                padding: '2px 6px',
                                borderRadius: '4px',
                                fontWeight: '800',
                                border: '1px solid #ddd'
                            }}>
                                MANUAL
                            </span>
                        )}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '4px' }}>
                        Vencimento: {dueDateFormatted}
                    </div>
                </div>
                <div style={{
                    padding: '4px 10px',
                    borderRadius: '4px',
                    background: getStatusColor(p.status) + '15',
                    color: getStatusColor(p.status),
                    fontWeight: '600',
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                }}>
                    {getStatusLabel(p.status)}
                </div>
            </div>

            {/* Linha 2: Valores + Botão */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                {/* Bloco de Valores */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {hasDiscount && isPending && notDueYet ? (() => {
                        const isPercentage = p.discount?.type === 'PERCENTAGE';
                        const discountFixedValue = isPercentage
                            ? (p.value * (p.discount?.value ?? 0)) / 100
                            : (p.discount?.value ?? 0);

                        return (
                            <>
                                <div style={{
                                    fontSize: '0.85rem',
                                    color: '#aaa',
                                    textDecoration: 'line-through'
                                }}>
                                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(p.value / 100)}
                                </div>
                                <div>
                                    <div style={{
                                        fontWeight: '700',
                                        color: '#2e7d32',
                                        fontSize: '1.1rem'
                                    }}>
                                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format((p.value - discountFixedValue) / 100)}
                                    </div>
                                    <div style={{ fontSize: '0.7rem', color: '#2e7d32', fontWeight: '500' }}>
                                        {isPercentage ? `${p.discount?.value}% de desconto ` : 'com desconto '}
                                        até {shortDueDate}
                                    </div>
                                </div>
                            </>
                        );
                    })() : (
                        <div style={{ fontWeight: '700', color: '#333', fontSize: '1.1rem' }}>
                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(p.value / 100)}
                        </div>
                    )}
                </div>

                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    {isPending ? (
                        <>
                            {isAdmin ? (
                                <>
                                    {onRestoreDiscount && p.status === 'OVERDUE' && (
                                        <button
                                            onClick={() => onRestoreDiscount(p.id)}
                                            style={{
                                                background: '#e3f2fd',
                                                color: '#1565c0',
                                                border: '1px solid #90caf9',
                                                padding: '8px 12px',
                                                borderRadius: '6px',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '6px',
                                                fontSize: '0.7rem',
                                                fontWeight: 'bold'
                                            }}
                                        >
                                            <Trash2 size={14} style={{ transform: 'rotate(180deg)' }} /> RESTAURAR
                                        </button>
                                    )}
                                    {onUpdateDueDate && (
                                        <button onClick={() => onUpdateDueDate(p.id, p.dueDate)} style={{ background: '#fff', border: '1px solid #ddd', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}>
                                            <Calendar size={16} color="#666" />
                                        </button>
                                    )}
                                    {onEdit && (
                                        <button onClick={() => onEdit(p)} style={{ background: '#fff', border: '1px solid #dbeafe', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}>
                                            <Pencil size={16} color="#3b82f6" />
                                        </button>
                                    )}
                                    {onDelete && (
                                        <button onClick={() => onDelete(p.id)} style={{ background: '#fff', border: '1px solid #fee2e2', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}>
                                            <Trash2 size={16} color="#c32228" />
                                        </button>
                                    )}
                                    {onReceiveInCash && (
                                        <button onClick={() => onReceiveInCash(p)} style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}>
                                            <Wallet size={16} color="#16a34a" />
                                        </button>
                                    )}
                                </>
                            ) : null}
                            {!hidePayButton && p.invoiceUrl && (
                                <a
                                    href={p.invoiceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        background: isCurrentPayment ? primaryColor : '#666',
                                        color: '#fff',
                                        padding: '10px 20px',
                                        borderRadius: '6px',
                                        textDecoration: 'none',
                                        fontWeight: '600',
                                        fontSize: '0.8rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px'
                                    }}
                                >
                                    <ExternalLink size={14} /> PAGAR
                                </a>
                            )}
                        </>
                    ) : (
                        p.invoiceUrl && (
                            <a
                                href={p.invoiceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    background: '#fff',
                                    color: '#2e7d32',
                                    border: '1px solid #2e7d32',
                                    padding: '8px 12px',
                                    borderRadius: '6px',
                                    textDecoration: 'none',
                                    fontWeight: 'bold',
                                    fontSize: '0.7rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px'
                                }}
                            >
                                <ExternalLink size={14} /> COMPROVANTE
                            </a>
                        )
                    )}
                </div>
            </div>

            {/* Formas de pagamento */}
            {showPaymentMethods && isPending && (
                <div style={{
                    marginTop: '12px',
                    paddingTop: '12px',
                    borderTop: '1px dashed #e0e0e0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap'
                }}>
                    <span style={{ fontSize: '0.75rem', color: '#999' }}>Pague com:</span>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        {p.billingType === 'PIX' && <span style={{ fontSize: '0.7rem', color: '#32BCAD', fontWeight: '700' }}>PIX</span>}
                        {p.billingType === 'BOLETO' && <span style={{ fontSize: '0.7rem', color: '#444', fontWeight: '700' }}><Barcode size={14} /> BOLETO</span>}
                        {p.billingType === 'CREDIT_CARD' && <span style={{ fontSize: '0.7rem', color: '#444', fontWeight: '700' }}><CreditCard size={14} /> CARTÃO</span>}
                    </div>
                </div>
            )}
        </div>
    );
}
