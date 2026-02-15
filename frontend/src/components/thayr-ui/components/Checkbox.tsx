import React from 'react';
import { Check } from 'lucide-react';

export interface CheckboxProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    disabled?: boolean;
    color?: string;
    style?: React.CSSProperties;
    className?: string;
}

export function Checkbox({
    checked,
    onChange,
    label,
    disabled = false,
    color = 'var(--tui-primary, #ff7322)',
    style,
    className
}: CheckboxProps) {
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
                    width: 22,
                    height: 22,
                    borderRadius: '6px',
                    border: `2px solid ${checked ? color : '#d1d5db'}`,
                    background: checked ? color : '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease',
                    flexShrink: 0
                }}
            >
                {checked && <Check size={14} color="#fff" strokeWidth={3} />}
            </div>
            {label && (
                <span style={{ fontSize: '0.95rem', color: '#374151' }}>
                    {label}
                </span>
            )}
        </label>
    );
}
