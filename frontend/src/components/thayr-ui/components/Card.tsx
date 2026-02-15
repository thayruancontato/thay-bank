import React from 'react';

export interface CardProps {
    children: React.ReactNode;
    style?: React.CSSProperties;
    className?: string;
    padding?: string;
    hover?: boolean;
    onClick?: () => void;
}

export function Card({
    children,
    style,
    className,
    padding = '20px',
    hover = false,
    onClick
}: CardProps) {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <div
            className={`tui-card tui-animate-scaleIn ${className || ''}`}
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                background: '#fff',
                borderRadius: '0px',
                boxShadow: isHovered && hover
                    ? '0 8px 25px rgba(0,0,0,0.15)'
                    : '0 2px 8px rgba(0,0,0,0.1)',
                padding,
                transition: 'all 0.2s ease',
                transform: isHovered && hover ? 'translateY(-2px)' : 'none',
                cursor: onClick ? 'pointer' : 'default',
                ...style
            }}
        >
            {children}
        </div>
    );
}
