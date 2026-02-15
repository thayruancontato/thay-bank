import React from 'react';

export interface TabItem {
    id: string;
    label: string;
}

export interface TabsProps {
    items: TabItem[];
    activeId: string;
    onChange: (id: string) => void;
    color?: string;
    style?: React.CSSProperties;
    className?: string;
}

export function Tabs({
    items,
    activeId,
    onChange,
    color = 'var(--tui-primary, #ff7322)',
    style,
    className
}: TabsProps) {
    return (
        <div
            className={className}
            style={{
                display: 'flex',
                gap: '10px',
                overflowX: 'auto',
                paddingBottom: '5px',
                borderBottom: '1px solid #eee',
                ...style
            }}
        >
            {items.map(item => (
                <button
                    key={item.id}
                    onClick={() => onChange(item.id)}
                    style={{
                        padding: '10px 20px',
                        background: activeId === item.id ? color : 'transparent',
                        color: activeId === item.id ? '#fff' : '#666',
                        border: 'none',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        fontSize: '0.9rem',
                        whiteSpace: 'nowrap',
                        transition: 'all 0.2s',
                        boxShadow: activeId === item.id ? `0 2px 5px ${color}4D` : 'none',
                        fontFamily: 'var(--tui-font-primary, Lato, sans-serif)'
                    }}
                >
                    {item.label}
                </button>
            ))}
        </div>
    );
}
