import React from 'react';

export interface DividerProps {
    orientation?: 'horizontal' | 'vertical';
    thickness?: 'thin' | 'thick';
    spacing?: string;
    color?: string;
    style?: React.CSSProperties;
    className?: string;
}

export function Divider({
    orientation = 'horizontal',
    thickness = 'thin',
    spacing = '16px',
    color = '#f0f0f0',
    style,
    className
}: DividerProps) {
    const isHorizontal = orientation === 'horizontal';
    const size = thickness === 'thin' ? '1px' : '8px';

    return (
        <div
            className={className}
            style={{
                [isHorizontal ? 'height' : 'width']: size,
                [isHorizontal ? 'width' : 'height']: '100%',
                background: color,
                margin: isHorizontal ? `${spacing} 0` : `0 ${spacing}`,
                flexShrink: 0,
                ...style
            }}
        />
    );
}
