import React from 'react';

export interface TooltipProps {
    children: React.ReactNode;
    content: string;
    position?: 'top' | 'bottom' | 'left' | 'right';
    style?: React.CSSProperties;
    className?: string;
}

export function Tooltip({
    children,
    content,
    position = 'top',
    style,
    className
}: TooltipProps) {
    const [visible, setVisible] = React.useState(false);

    const getPositionStyles = (): React.CSSProperties => {
        const base: React.CSSProperties = {
            position: 'absolute',
            padding: '6px 12px',
            background: '#1f2937',
            color: '#fff',
            fontSize: '0.8rem',
            borderRadius: '6px',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            zIndex: 1000,
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.15s ease'
        };

        switch (position) {
            case 'top':
                return { ...base, bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '6px' };
            case 'bottom':
                return { ...base, top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '6px' };
            case 'left':
                return { ...base, right: '100%', top: '50%', transform: 'translateY(-50%)', marginRight: '6px' };
            case 'right':
                return { ...base, left: '100%', top: '50%', transform: 'translateY(-50%)', marginLeft: '6px' };
        }
    };

    return (
        <div
            className={className}
            style={{
                position: 'relative',
                display: 'inline-block',
                ...style
            }}
            onMouseEnter={() => setVisible(true)}
            onMouseLeave={() => setVisible(false)}
        >
            {children}
            <div style={getPositionStyles()}>
                {content}
            </div>
        </div>
    );
}
