import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    fullWidth?: boolean;
}

export function Textarea({
    label,
    error,
    fullWidth = true,
    style,
    className,
    ...props
}: TextareaProps) {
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
            <textarea
                {...props}
                style={{
                    width: '100%',
                    padding: '12px',
                    border: `2px solid ${error ? '#ef4444' : '#e5e7eb'}`,
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    resize: 'vertical',
                    minHeight: '100px',
                    outline: 'none',
                    transition: 'all 0.2s ease',
                    ...style
                }}
                onFocus={(e) => {
                    if (!error) {
                        e.currentTarget.style.borderColor = 'var(--tui-primary, #ff7322)';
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
            {error && (
                <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '4px' }}>
                    {error}
                </span>
            )}
        </div>
    );
}
