import React from 'react';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
    value: string;
    label: string;
}

export interface SelectProps {
    value: string;
    onChange: (value: string) => void;
    options: SelectOption[];
    placeholder?: string;
    label?: string;
    error?: string;
    disabled?: boolean;
    fullWidth?: boolean;
    style?: React.CSSProperties;
    className?: string;
}

export function Select({
    value,
    onChange,
    options,
    placeholder = 'Selecione...',
    label,
    error,
    disabled = false,
    fullWidth = true,
    style,
    className
}: SelectProps) {
    return (
        <div
            className={className}
            style={{
                display: 'flex',
                flexDirection: 'column',
                width: fullWidth ? '100%' : 'auto'
            }}
        >
            {label && (
                <label style={{
                    fontWeight: 600,
                    color: 'var(--tui-primary, #ff7322)',
                    marginBottom: '6px',
                    fontSize: '0.85rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                }}>
                    {label}
                </label>
            )}
            <div style={{ position: 'relative' }}>
                <select
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    disabled={disabled}
                    style={{
                        width: '100%',
                        padding: '12px 40px 12px 12px',
                        border: `2px solid ${error ? '#ef4444' : '#e5e7eb'}`,
                        borderRadius: '8px',
                        fontSize: '1rem',
                        background: disabled ? '#f5f5f5' : '#fff',
                        cursor: disabled ? 'not-allowed' : 'pointer',
                        appearance: 'none',
                        outline: 'none',
                        transition: 'all 0.2s ease',
                        ...style
                    }}
                >
                    <option value="" disabled>{placeholder}</option>
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
                <ChevronDown
                    size={20}
                    style={{
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        pointerEvents: 'none',
                        color: '#999'
                    }}
                />
            </div>
            {error && (
                <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '4px' }}>
                    {error}
                </span>
            )}
        </div>
    );
}
