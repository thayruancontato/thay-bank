import React from 'react';

export interface ProgressBarProps {
    value: number;
    max?: number;
    color?: string;
    height?: number;
    showLabel?: boolean;
    animated?: boolean;
    style?: React.CSSProperties;
    className?: string;
}

export function ProgressBar({
    value,
    max = 100,
    color = 'var(--tui-primary, #ff7322)',
    height = 8,
    showLabel = false,
    animated = false,
    style,
    className
}: ProgressBarProps) {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <div className={className} style={{ width: '100%', ...style }}>
            <div
                style={{
                    width: '100%',
                    height,
                    background: '#e5e7eb',
                    borderRadius: height,
                    overflow: 'hidden'
                }}
            >
                <div
                    style={{
                        width: `${percentage}%`,
                        height: '100%',
                        background: animated
                            ? `repeating-linear-gradient(
                                45deg,
                                ${color},
                                ${color} 10px,
                                ${color}dd 10px,
                                ${color}dd 20px
                              )`
                            : color,
                        backgroundSize: animated ? '28px 28px' : undefined,
                        animation: animated ? 'tui-progress-slide 1s linear infinite' : undefined,
                        transition: 'width 0.3s ease',
                        borderRadius: height
                    }}
                />
            </div>
            {showLabel && (
                <div style={{
                    marginTop: '4px',
                    fontSize: '0.8rem',
                    color: '#6b7280',
                    textAlign: 'right'
                }}>
                    {Math.round(percentage)}%
                </div>
            )}
            {animated && (
                <style>{`
                    @keyframes tui-progress-slide {
                        0% { background-position: 0 0; }
                        100% { background-position: 28px 0; }
                    }
                `}</style>
            )}
        </div>
    );
}
