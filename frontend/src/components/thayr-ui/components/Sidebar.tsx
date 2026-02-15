import { ChevronRight, LogOut, Menu, X } from 'lucide-react';
import React from 'react';

export interface SidebarProps {
    isOpen: boolean;
    collapsed: boolean;
    setCollapsed: (collapsed: boolean) => void;
    isMobile: boolean;
    onLogout?: () => void;
    children: React.ReactNode;
    logoutLabel?: string;
    headerContent?: React.ReactNode;
    logoSrc?: string;
    primaryColor?: string;
    style?: React.CSSProperties;
    className?: string;
}

export function Sidebar({
    isOpen,
    collapsed,
    setCollapsed,
    isMobile,
    onLogout,
    children,
    logoutLabel = "Sair do Sistema",
    headerContent,
    logoSrc = "/logo.jpg",
    primaryColor = "var(--tui-primary, #ff7322)",
    style,
    className
}: SidebarProps) {
    return (
        <aside
            className={className}
            style={{
                width: collapsed ? '80px' : '260px',
                background: '#fff',
                borderRight: '1px solid #eee',
                display: 'flex',
                flexDirection: 'column',
                position: isMobile ? 'fixed' : 'sticky',
                top: 0,
                left: 0,
                height: '100vh',
                zIndex: 100,
                transition: 'all 0.3s ease',
                transform: isMobile && !isOpen ? 'translateX(-100%)' : 'translateX(0)',
                boxShadow: isMobile && isOpen ? '4px 0 15px rgba(0,0,0,0.1)' : 'none',
                ...style
            }}
        >
            {/* Sidebar Header */}
            <div style={{ width: '100%', borderBottom: '1px solid #f0f0f0', overflow: 'hidden', padding: '0' }}>
                {headerContent || (
                    <img
                        src={logoSrc}
                        alt="Logo"
                        style={{
                            width: '100%',
                            display: 'block',
                            objectFit: 'cover',
                            height: collapsed ? '80px' : 'auto'
                        }}
                    />
                )}
            </div>

            {/* Nav */}
            <nav style={{ flex: 1, padding: '15px 0', overflowY: 'auto' }}>
                {children}
            </nav>

            {/* Sidebar Footer */}
            <div style={{ padding: collapsed ? '15px 5px' : '15px', borderTop: '1px solid #f0f0f0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {!isMobile && (
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        style={{
                            width: '100%',
                            padding: '8px',
                            background: '#f8fafc',
                            border: 'none',
                            color: '#64748b',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.2s',
                            fontSize: '0.75rem',
                            fontWeight: '800',
                            gap: '8px'
                        }}
                    >
                        {collapsed ? <ChevronRight size={18} /> : (
                            <>
                                <div style={{ display: 'flex', gap: '2px' }}>
                                    {[1, 2].map(i => <div key={i} style={{ width: '3px', height: '12px', background: '#cbd5e1', borderRadius: '10px' }} />)}
                                </div>
                                <span>RECOLHER</span>
                            </>
                        )}
                    </button>
                )}
                {onLogout && (
                    <button
                        onClick={onLogout}
                        style={{
                            width: '100%',
                            padding: '12px',
                            background: '#fff',
                            border: '1px solid #e2e8f0',
                            color: '#444',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '700',
                            fontSize: '0.85rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            transition: 'all 0.2s'
                        }}
                        onMouseOver={e => {
                            e.currentTarget.style.borderColor = primaryColor;
                            e.currentTarget.style.color = primaryColor;
                        }}
                        onMouseOut={e => {
                            e.currentTarget.style.borderColor = '#e2e8f0';
                            e.currentTarget.style.color = '#444';
                        }}
                    >
                        <LogOut size={18} />
                        {!collapsed && logoutLabel}
                    </button>
                )}
            </div>
        </aside>
    );
}

export function SidebarOverlay({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
    if (!isOpen) return null;
    return (
        <div
            onClick={onClose}
            style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0,0,0,0.5)',
                zIndex: 99,
                backdropFilter: 'blur(2px)'
            }}
        />
    );
}

export interface MobileHeaderProps {
    title: string;
    toggleSidebar: () => void;
    isOpen: boolean;
    logoSrc?: string;
    primaryColor?: string;
}

export function MobileHeader({
    title,
    toggleSidebar,
    isOpen,
    logoSrc = "/logo.jpg",
    primaryColor = "var(--tui-primary, #ff7322)"
}: MobileHeaderProps) {
    return (
        <div style={{
            padding: '15px 20px',
            background: '#fff',
            borderBottom: '1px solid #eee',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'sticky',
            top: 0,
            zIndex: 90
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src={logoSrc} alt="Logo" style={{ height: '30px' }} />
                <span style={{ fontWeight: 'bold', color: primaryColor, fontSize: '0.9rem' }}>{title}</span>
            </div>
            <button
                onClick={toggleSidebar}
                style={{
                    border: 'none',
                    background: '#f5f5f5',
                    borderRadius: '8px',
                    padding: '8px',
                    cursor: 'pointer',
                    color: '#333',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
    );
}
