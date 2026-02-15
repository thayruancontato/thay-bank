import React from 'react';

export interface NavbarItem {
    id: string;
    label: string;
    icon: React.ReactNode;
}

export interface BottomNavbarProps {
    items: NavbarItem[];
    activeTab: string;
    onTabChange: (tabId: string) => void;
    className?: string;
    style?: React.CSSProperties;
}

export function BottomNavbar({ items, activeTab, onTabChange, className, style }: BottomNavbarProps) {
    return (
        <div
            className={`tui-bottom-navbar ${className || ''}`}
            style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                width: '100%',
                backgroundColor: 'var(--tui-primary)', // Primary color
                borderTop: '1px solid #e2e8f0',
                display: 'flex',
                justifyContent: 'space-around',
                padding: '10px 0',
                zIndex: 1000,
                borderRadius: '0', // No border-radius
                ...style
            }}
        >
            {items.map((item) => {
                const isActive = activeTab === item.id;
                return (
                    <button
                        key={item.id}
                        onClick={() => onTabChange(item.id)}
                        style={{
                            background: 'none',
                            border: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            color: isActive ? '#fff' : 'rgba(255,255,255,0.7)', // White text
                            cursor: 'pointer',
                            flex: 1
                        }}
                    >
                        {item.icon}
                        <span style={{ fontSize: '0.75rem', marginTop: '4px' }}>
                            {item.label}
                        </span>
                    </button>
                );
            })}
            <style>{`
                @media (min-width: 1025px) {
                    .tui-bottom-navbar {
                        display: none !important;
                    }
                }
            `}</style>
        </div>
    );
}
