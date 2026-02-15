import React from 'react';

export interface GridProps {
    children: React.ReactNode;
    columns?: 1 | 2 | 3 | 4 | 5 | 6;
    gap?: string;
    minWidth?: string;
    style?: React.CSSProperties;
    className?: string;
}

export function Grid({
    children,
    columns,
    gap = '20px',
    minWidth = '280px',
    style,
    className
}: GridProps) {
    const gridTemplateColumns = columns
        ? `repeat(${columns}, 1fr)`
        : `repeat(auto-fit, minmax(${minWidth}, 1fr))`;

    return (
        <div
            className={className}
            style={{
                display: 'grid',
                gridTemplateColumns,
                gap,
                ...style
            }}
        >
            {children}
        </div>
    );
}
