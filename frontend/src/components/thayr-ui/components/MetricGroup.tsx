import React from 'react';

export interface MetricGroupProps {
    children: React.ReactNode;
    columns?: number | { sm: number; md: number; lg: number };
    gap?: string;
}

export function MetricGroup({
    children,
    columns = { sm: 1, md: 2, lg: 4 },
    gap = '20px'
}: MetricGroupProps) {
    const gridStyle: React.CSSProperties = {
        display: 'grid',
        gap,
        gridTemplateColumns: typeof columns === 'number'
            ? `repeat(${columns}, 1fr)`
            : `repeat(${columns.lg}, 1fr)` // Default to lg
    };

    // Note: Simple CSS grid without complex media queries for now as per the library style
    return (
        <div style={gridStyle}>
            {children}
        </div>
    );
}
