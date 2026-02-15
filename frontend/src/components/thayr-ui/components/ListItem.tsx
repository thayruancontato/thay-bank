import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface ListItemProps {
    children: React.ReactNode;
    onClick?: () => void;
    icon?: React.ReactNode;
    rightContent?: React.ReactNode;
    showArrow?: boolean;
    divider?: boolean;
    style?: React.CSSProperties;
    className?: string;
}

export function ListItem({
    children,
    onClick,
    icon,
    rightContent,
    showArrow = false,
    divider = true,
    style,
    className
}: ListItemProps) {
    const [isPressed, setIsPressed] = React.useState(false);

    return (
        <div
            className={className}
            onClick={onClick}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            onMouseLeave={() => setIsPressed(false)}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px',
                background: isPressed ? '#f5f5f5' : '#fff',
                borderBottom: divider ? '1px solid #f0f0f0' : 'none',
                cursor: onClick ? 'pointer' : 'default',
                transition: 'background 0.1s ease',
                ...style
            }}
        >
            {icon && (
                <div style={{ color: '#6b7280', flexShrink: 0 }}>
                    {icon}
                </div>
            )}
            <div style={{ flex: 1, minWidth: 0 }}>
                {children}
            </div>
            {rightContent && (
                <div style={{ flexShrink: 0 }}>
                    {rightContent}
                </div>
            )}
            {showArrow && onClick && (
                <ChevronRight size={20} color="#9ca3af" />
            )}
        </div>
    );
}
