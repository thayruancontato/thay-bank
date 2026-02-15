import React from 'react';

export interface TabItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
}

export interface TabNavProps {
    tabs: TabItem[];
    activeTab: string;
    onChange: (id: string) => void;
    className?: string;
}

export function TabNav({ tabs, activeTab, onChange, className = '' }: TabNavProps) {
    return (
        <>
            <div className={`tui-tab-nav ${className}`}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`tui-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => onChange(tab.id)}
                    >
                        {tab.icon && <span className="tui-tab-icon">{tab.icon}</span>}
                        {tab.label}
                    </button>
                ))}
            </div>
            <style>{`
                .tui-tab-nav {
                    display: flex;
                    padding: 0 20px;
                    gap: 10px;
                    border-bottom: 1px solid #e2e8f0;
                    margin-top: 10px;
                    overflow-x: auto;
                    -webkit-overflow-scrolling: touch;
                }
                .tui-tab-nav::-webkit-scrollbar {
                    display: none;
                }
                .tui-tab-btn {
                    background: none;
                    border: none;
                    padding: 12px 16px;
                    font-size: 0.95rem;
                    color: #64748b;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    border-bottom: 2px solid transparent;
                    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                    white-space: nowrap;
                    font-family: inherit;
                }
                .tui-tab-btn:hover {
                    color: #1e293b;
                }
                .tui-tab-btn.active {
                    color: var(--tui-primary);
                    border-bottom-color: var(--tui-primary);
                    font-weight: 800;
                    transform: translateY(-1px);
                }
                .tui-tab-icon {
                    display: flex;
                    align-items: center;
                }
                
                @media (max-width: 768px) {
                    .tui-tab-nav {
                        position: fixed;
                        bottom: 60px; /* Above bottom navbar */
                        left: 0;
                        width: 100%;
                        background: #fff;
                        display: flex;
                        z-index: 90;
                        margin: 0;
                        padding: 10px; 
                        box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
                        gap: 10px;
                        box-sizing: border-box;
                        justify-content: space-around;
                        border-bottom: none;
                        border-top: 1px solid #f1f5f9;
                    }
                    .tui-tab-btn {
                        flex: 1;
                        justify-content: center;
                        padding: 8px;
                        font-size: 0.85rem;
                        border-bottom: none;
                        border-radius: 0;
                    }
                    .tui-tab-btn.active {
                        background-color: var(--tui-primary-muted, rgba(0, 3, 77, 0.05));
                        color: var(--tui-primary);
                    }
                }
            `}</style>
        </>
    );
}
