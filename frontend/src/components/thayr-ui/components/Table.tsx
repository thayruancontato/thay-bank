import React from 'react';

export interface Column<T> {
    key: keyof T | string;
    header: string;
    render?: (item: T, index: number) => React.ReactNode;
    width?: string;
    align?: 'left' | 'center' | 'right';
}

export interface TableProps<T> {
    data: T[];
    columns: Column<T>[];
    onRowClick?: (item: T, index: number) => void;
    emptyMessage?: string;
    striped?: boolean;
    hoverable?: boolean;
    style?: React.CSSProperties;
    className?: string;
}

export function Table<T extends Record<string, unknown>>({
    data,
    columns,
    onRowClick,
    emptyMessage = 'Nenhum dado encontrado',
    striped = true,
    hoverable = true,
    style,
    className
}: TableProps<T>) {
    return (
        <div
            className={className}
            style={{
                overflowX: 'auto',
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                ...style
            }}
        >
            <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.95rem'
            }}>
                <thead>
                    <tr style={{ background: '#f9fafb' }}>
                        {columns.map((col, i) => (
                            <th
                                key={i}
                                style={{
                                    padding: '12px 16px',
                                    textAlign: col.align || 'left',
                                    fontWeight: 600,
                                    color: '#374151',
                                    borderBottom: '2px solid #e5e7eb',
                                    width: col.width,
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td
                                colSpan={columns.length}
                                style={{
                                    padding: '40px',
                                    textAlign: 'center',
                                    color: '#6b7280'
                                }}
                            >
                                {emptyMessage}
                            </td>
                        </tr>
                    ) : (
                        data.map((item, rowIndex) => (
                            <tr
                                key={rowIndex}
                                onClick={() => onRowClick?.(item, rowIndex)}
                                style={{
                                    background: striped && rowIndex % 2 === 1 ? '#f9fafb' : '#fff',
                                    cursor: onRowClick ? 'pointer' : 'default',
                                    transition: 'background 0.15s ease'
                                }}
                                onMouseEnter={(e) => {
                                    if (hoverable) e.currentTarget.style.background = '#f3f4f6';
                                }}
                                onMouseLeave={(e) => {
                                    if (hoverable) e.currentTarget.style.background =
                                        striped && rowIndex % 2 === 1 ? '#f9fafb' : '#fff';
                                }}
                            >
                                {columns.map((col, colIndex) => (
                                    <td
                                        key={colIndex}
                                        style={{
                                            padding: '12px 16px',
                                            textAlign: col.align || 'left',
                                            borderBottom: '1px solid #e5e7eb',
                                            color: '#1f2937'
                                        }}
                                    >
                                        {col.render
                                            ? col.render(item, rowIndex)
                                            : String(item[col.key as keyof T] ?? '')}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
