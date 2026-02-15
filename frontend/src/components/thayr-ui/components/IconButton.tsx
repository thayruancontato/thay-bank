import React from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    icon: React.ReactNode;
    variant?: 'default' | 'primary' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    rounded?: boolean;
}

const variantStyles: Record<string, React.CSSProperties> = {
    default: { background: '#f3f4f6', color: '#374151' },
    primary: { background: 'var(--tui-primary, #ff7322)', color: '#fff' },
    danger: { background: '#ffebee', color: '#c62828' },
    ghost: { background: 'transparent', color: '#374151' }
};

const sizeConfig = {
    sm: { size: 32, iconScale: 0.5 },
    md: { size: 40, iconScale: 0.5 },
    lg: { size: 48, iconScale: 0.5 }
};

export function IconButton({
    icon,
    variant = 'default',
    size = 'md',
    rounded = true,
    style,
    disabled,
    ...props
}: IconButtonProps) {
    const [isHovered, setIsHovered] = React.useState(false);
    const config = sizeConfig[size];

    return (
        <button
            {...props}
            disabled={disabled}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                width: config.size,
                height: config.size,
                borderRadius: rounded ? '50%' : '8px',
                border: 'none',
                cursor: disabled ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
                opacity: disabled ? 0.6 : isHovered ? 0.8 : 1,
                ...variantStyles[variant],
                ...style
            }}
        >
            {icon}
        </button>
    );
}
