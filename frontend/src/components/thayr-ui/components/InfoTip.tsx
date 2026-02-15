import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { BrainCircuit } from 'lucide-react';
import { useTypewriter } from '../../../hooks/useTypewriter';

export interface InfoTipProps {
    icon?: LucideIcon;
    title: string;
    content: string;
    variant?: 'primary' | 'success' | 'warning' | 'info';
    className?: string;
    style?: React.CSSProperties;
    isLoading?: boolean;
    animateTypewriter?: boolean;
}

const variantColors = {
    primary: 'var(--tui-primary, #ff7322)',
    success: '#2e7d32',
    warning: '#f59e0b',
    info: '#0288d1'
};

export function InfoTip({
    icon: Icon,
    title,
    content,
    variant = 'primary',
    className = '',
    style,
    isLoading = false,
    animateTypewriter = true
}: InfoTipProps) {
    const color = variantColors[variant];
    const { displayedText } = useTypewriter({
        text: content,
        speed: 1,
        delay: 300 // Slight delay after appearing
    });

    const textToDisplay = animateTypewriter && !isLoading ? displayedText : content;

    return (
        <div
            className={`tui-info-tip tui-animate-slideInRight ${className}`}
            style={{
                display: 'flex',
                gap: '16px',
                padding: '16px',
                background: 'transparent',
                borderLeft: `4px solid ${color}`,
                borderRadius: '0px',
                alignItems: 'flex-start',
                ...style
            }}
        >
            {isLoading ? (
                <div style={{ color, marginTop: '2px', flexShrink: 0 }}>
                    <BrainCircuit size={20} style={{ animation: 'tui-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} />
                </div>
            ) : (
                Icon && (
                    <div style={{ color, marginTop: '2px', flexShrink: 0 }}>
                        <Icon size={20} />
                    </div>
                )
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <h4 style={{
                    margin: 0,
                    fontSize: '0.85rem',
                    fontWeight: '800',
                    color: '#1e293b',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                }}>
                    {isLoading ? 'Grok está analisando...' : title}
                </h4>
                <p style={{
                    margin: 0,
                    fontSize: '0.9rem',
                    color: '#64748b',
                    lineHeight: '1.5',
                    minHeight: '1.5em',
                    whiteSpace: 'pre-wrap'
                }}>
                    {isLoading ? 'Processando dados financeiros para gerar insights estratégicos...' : (
                        // Simple parser for **bold** text
                        textToDisplay.split(/(\*\*.*?\*\*)/g).map((part, index) => {
                            if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
                                return <strong key={index} style={{ color: '#1e293b' }}>{part.slice(2, -2)}</strong>;
                            }
                            return <span key={index}>{part}</span>;
                        })
                    )}
                    {animateTypewriter && !isLoading && textToDisplay !== content && (
                        <span style={{
                            borderRight: `2px solid ${color}`,
                            marginLeft: '2px',
                            animation: 'tui-pulse 0.8s infinite'
                        }}></span>
                    )}
                </p>
            </div>
        </div>
    );
}
