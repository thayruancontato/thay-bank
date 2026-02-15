import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
    fullWidth?: boolean;
}

export function Input({
    label,
    error,
    icon,
    fullWidth = true,
    style,
    className,
    ...props
}: InputProps) {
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
                    color: 'var(--tui-label, #333)',
                    marginBottom: '6px',
                    fontSize: '0.85rem',
                    fontFamily: 'var(--tui-font-secondary, Open Sans, sans-serif)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                }}>
                    {label}
                </label>
            )}
            <div style={{ position: 'relative' }}>
                {icon && (
                    <div style={{
                        position: 'absolute',
                        left: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: '#999',
                        display: 'flex',
                        alignItems: 'center'
                    }}>
                        {icon}
                    </div>
                )}
                <input
                    {...props}
                    style={{
                        width: '100%',
                        padding: icon ? '12px 12px 12px 40px' : '12px',
                        border: `2px solid ${error ? '#ef4444' : 'var(--tui-border, #e5e7eb)'}`,
                        borderRadius: '0px',
                        fontSize: '1rem',
                        fontFamily: 'var(--tui-font-secondary, Open Sans, sans-serif)',
                        transition: 'all 0.2s ease',
                        outline: 'none',
                        ...style
                    }}
                    onFocus={(e) => {
                        if (!error) {
                            e.currentTarget.style.borderColor = 'var(--tui-primary, #c32228)';
                            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(195, 34, 40, 0.1)';
                        }
                        props.onFocus?.(e);
                    }}
                    onBlur={(e) => {
                        if (!error) {
                            e.currentTarget.style.borderColor = '#e5e7eb';
                            e.currentTarget.style.boxShadow = 'none';
                        }
                        props.onBlur?.(e);
                    }}
                />
            </div>
            {error && (
                <span style={{
                    color: '#ef4444',
                    fontSize: '0.8rem',
                    marginTop: '4px'
                }}>
                    {error}
                </span>
            )}
        </div>
    );
}
