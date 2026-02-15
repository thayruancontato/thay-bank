import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    loading?: boolean;
    icon?: React.ReactNode;
    children?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
    primary: {
        background: 'var(--tui-primary, #c32228)',
        color: 'var(--tui-primary-content, #fff)',
        border: 'none',
    },
    secondary: {
        background: 'var(--tui-secondary, #f3f4f6)',
        color: 'var(--tui-secondary-content, #374151)',
        border: '1px solid var(--tui-border, #e5e7eb)',
    },
    danger: {
        background: '#ffebee',
        color: '#c32228',
        border: 'none',
    },
    success: {
        background: '#e8f5e9',
        color: 'var(--tui-success, #2e7d32)',
        border: 'none',
    },
    ghost: {
        background: 'transparent',
        color: 'var(--tui-text, #374151)',
        border: 'none',
    }
};

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
    sm: { padding: '8px 12px', fontSize: '0.85rem' },
    md: { padding: '10px 18px', fontSize: '0.95rem' },
    lg: { padding: '14px 24px', fontSize: '1.1rem' },
};

export function Button({
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    loading = false,
    icon,
    children,
    style,
    disabled,
    ...props
}: ButtonProps) {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <button
            {...props}
            disabled={disabled || loading}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                ...variantStyles[variant],
                ...sizeStyles[size],
                width: fullWidth ? '100%' : 'auto',
                borderRadius: '0px',
                fontWeight: 'bold',
                cursor: disabled || loading ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.6 : isHovered ? 0.9 : 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                fontFamily: 'var(--tui-font-primary, Lato, sans-serif)',
                ...style
            }}
        >
            {loading ? (
                <span style={{
                    width: '16px',
                    height: '16px',
                    border: '2px solid currentColor',
                    borderTopColor: 'transparent',
                    borderRadius: '50%',
                    animation: 'tui-spin 0.8s linear infinite'
                }} />
            ) : icon}
            {children}
        </button>
    );
}
