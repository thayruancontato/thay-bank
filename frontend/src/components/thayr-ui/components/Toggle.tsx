import React from 'react';

export interface ToggleProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    disabled?: boolean;
    size?: 'sm' | 'md' | 'lg';
    color?: string;
    style?: React.CSSProperties;
    className?: string;
}

const sizeConfig = {
    sm: { width: 36, height: 20, dot: 16 },
    md: { width: 44, height: 24, dot: 20 },
    lg: { width: 52, height: 28, dot: 24 }
};

export function Toggle({
    checked,
    onChange,
    label,
    disabled = false,
    size = 'md',
    color = 'var(--tui-primary, #ff7322)',
    style,
    className
}: ToggleProps) {
    const config = sizeConfig[size];

    return (
        <label
            className={className}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.6 : 1,
                ...style
            }}
        >
            <div
                onClick={() => !disabled && onChange(!checked)}
                style={{
                    width: config.width,
                    height: config.height,
                    borderRadius: config.height,
                    background: checked ? color : '#e5e7eb',
                    position: 'relative',
                    transition: 'background 0.2s ease',
                    flexShrink: 0
                }}
            >
                <div
                    style={{
                        width: config.dot,
                        height: config.dot,
                        borderRadius: '50%',
                        background: '#fff',
                        position: 'absolute',
                        top: (config.height - config.dot) / 2,
                        left: checked ? config.width - config.dot - (config.height - config.dot) / 2 : (config.height - config.dot) / 2,
                        transition: 'left 0.2s ease',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
                    }}
                />
            </div>
            {label && (
                <span style={{ fontSize: '0.95rem', color: '#374151' }}>
                    {label}
                </span>
            )}
        </label>
    );
}
