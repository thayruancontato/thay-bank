import React from 'react';
import { Plus } from 'lucide-react';

export interface FloatingActionButtonProps {
    onClick: () => void;
    icon?: React.ReactNode;
    color?: string;
    position?: 'bottom-right' | 'bottom-left' | 'bottom-center';
    style?: React.CSSProperties;
    className?: string;
}

export function FloatingActionButton({
    onClick,
    icon,
    color = 'var(--tui-primary, #ff7322)',
    position = 'bottom-right',
    style,
    className
}: FloatingActionButtonProps) {
    const [isPressed, setIsPressed] = React.useState(false);

    const getPositionStyles = (): React.CSSProperties => {
        const base = { bottom: 'calc(20px + env(safe-area-inset-bottom, 0))' };
        switch (position) {
            case 'bottom-left':
                return { ...base, left: '20px' };
            case 'bottom-center':
                return { ...base, left: '50%', transform: 'translateX(-50%)' };
            case 'bottom-right':
            default:
                return { ...base, right: '20px' };
        }
    };

    return (
        <button
            className={className}
            onClick={onClick}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            onMouseLeave={() => setIsPressed(false)}
            style={{
                position: 'fixed',
                ...getPositionStyles(),
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: color,
                color: '#fff',
                border: 'none',
                boxShadow: `0 4px 12px ${color}66`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                transform: isPressed ? 'scale(0.9)' : 'scale(1)',
                zIndex: 999,
                ...style
            }}
        >
            {icon || <Plus size={24} />}
        </button>
    );
}
