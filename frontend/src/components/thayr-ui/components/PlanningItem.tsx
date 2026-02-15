import React, { useState } from 'react';
import { Card } from './Card';
import { Trash2, Repeat, Tag, ArrowUpCircle, ArrowDownCircle, CheckCircle2, Circle, ChevronDown, ChevronUp } from 'lucide-react';

export interface PlanningItemProps {
    id: string;
    description: string;
    value: number;
    type: 'income' | 'expense';
    isRecurring?: boolean;
    category?: string;
    status?: 'PENDING' | 'PAID' | 'RECEIVED';
    onDelete: (id: string) => void;
    onToggleStatus?: (id: string, currentStatus: string) => void;
    className?: string;
    style?: React.CSSProperties;
}

export function PlanningItem({
    id,
    description,
    value,
    type,
    isRecurring,
    category,
    status = 'PENDING',
    onDelete,
    onToggleStatus,
    className,
    style
}: PlanningItemProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const isIncome = type === 'income';
    const isCompleted = status === 'PAID' || status === 'RECEIVED';

    // Use muted colors if completed
    const statusColor = isCompleted ? '#94a3b8' : (isIncome ? '#16a34a' : '#ef4444');
    const bgColor = isCompleted ? '#f8fafc' : (isIncome ? '#f0fdf4' : '#fef2f2');
    const iconColor = isCompleted ? '#94a3b8' : (isIncome ? '#16a34a' : '#ef4444');

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
    };

    return (
        <Card
            className={className}
            style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                padding: '8px 16px',
                borderLeft: `4px solid ${statusColor}`,
                marginBottom: '8px',
                opacity: isCompleted ? 0.6 : 1,
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                ...style
            }}
            onClick={() => setIsExpanded(!isExpanded)}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden', flex: 1 }}>
                    <div style={{
                        background: bgColor,
                        padding: '4px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        {isIncome ? <ArrowUpCircle size={16} color={iconColor} /> : <ArrowDownCircle size={16} color={iconColor} />}
                    </div>
                    <div style={{ overflow: 'hidden', flex: 1 }}>
                        <span style={{
                            display: 'block',
                            fontWeight: '600',
                            color: isCompleted ? '#64748b' : '#1e293b',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            fontSize: '0.85rem',
                            textDecoration: isCompleted ? 'line-through' : 'none',
                            textTransform: 'uppercase',
                            letterSpacing: '0.3px'
                        }}>
                            {description}
                        </span>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
                    <span style={{ fontWeight: '700', color: statusColor, fontSize: '0.9rem' }}>
                        {formatCurrency(value)}
                    </span>

                    <div style={{ display: 'flex', gap: '4px' }} onClick={(e) => e.stopPropagation()}>
                        {onToggleStatus && (
                            <button
                                onClick={() => onToggleStatus(id, status)}
                                style={{
                                    background: isCompleted ? 'var(--tui-primary)' : 'none',
                                    border: '1px solid #e2e8f0',
                                    cursor: 'pointer',
                                    color: isCompleted ? 'white' : '#94a3b8',
                                    padding: '4px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    borderRadius: '4px',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {isCompleted ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                            </button>
                        )}

                        <button
                            onClick={() => onDelete(id)}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                color: '#94a3b8',
                                padding: '4px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '4px',
                                transition: 'background 0.2s, color 0.2s'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = '#fee2e2';
                                e.currentTarget.style.color = '#ef4444';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'none';
                                e.currentTarget.style.color = '#94a3b8';
                            }}
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>

                    <div style={{ color: '#94a3b8', display: 'flex' }}>
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                </div>
            </div>

            {isExpanded && (
                <div style={{
                    marginTop: '8px',
                    paddingTop: '8px',
                    borderTop: '1px solid #f1f5f9',
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'center'
                }}>
                    {category && (
                        <span style={{
                            fontSize: '0.65rem',
                            background: '#f1f5f9',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            color: '#64748b',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '3px',
                            textTransform: 'uppercase'
                        }}>
                            <Tag size={10} /> {category}
                        </span>
                    )}
                    {isRecurring && (
                        <span style={{
                            fontSize: '0.65rem',
                            background: '#eff6ff',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            color: '#3b82f6',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '3px',
                            textTransform: 'uppercase'
                        }}>
                            <Repeat size={10} /> Mensal
                        </span>
                    )}
                </div>
            )}
        </Card>
    );
}
