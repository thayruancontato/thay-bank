import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';

export interface SidebarSubItem {
    to: string;
    label: string;
    badge?: number;
    onClick?: () => void;
}

export interface SidebarItemProps {
    to: string;
    label: string;
    icon: React.ReactNode;
    badge?: number;
    subItems?: SidebarSubItem[];
    collapsed: boolean;
    isActive?: boolean;
    activeSubPath?: string;
    onNavigate?: (to: string) => void;
    primaryColor?: string;
    activeBgColor?: string;
    textColor?: string;
    style?: React.CSSProperties;
    className?: string;
}

export function SidebarItem({
    to,
    label,
    icon,
    badge,
    subItems,
    collapsed,
    isActive: externalIsActive,
    activeSubPath,
    onNavigate,
    primaryColor = "var(--tui-primary, #ff7322)",
    activeBgColor = "rgba(255, 115, 34, 0.1)",
    textColor = "#00237f",
    style,
    className
}: SidebarItemProps) {
    // Internal active state if not controlled externally
    const isActive = externalIsActive;
    const [isOpen, setIsOpen] = useState(isActive);

    useEffect(() => {
        if (isActive) setIsOpen(true);
    }, [isActive]);

    const handleMainClick = () => {
        if (subItems && !collapsed) {
            setIsOpen(!isOpen);
        } else if (onNavigate) {
            onNavigate(to);
        }
    };

    const handleSubClick = (sub: SidebarSubItem) => {
        if (sub.onClick) {
            sub.onClick();
        } else if (onNavigate) {
            onNavigate(sub.to);
        }
    };

    if (subItems) {
        return (
            <div className={className} style={{ marginBottom: '4px', padding: collapsed ? '0 5px' : '0 10px', ...style }}>
                <button
                    onClick={handleMainClick}
                    title={collapsed ? label : ''}
                    style={{
                        width: '100%',
                        padding: collapsed ? '12px 0' : '8px 16px',
                        border: 'none',
                        background: isActive ? activeBgColor : 'transparent',
                        color: isActive ? primaryColor : textColor,
                        textAlign: collapsed ? 'center' : 'left',
                        cursor: 'pointer',
                        fontSize: '0.82rem',
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: collapsed ? 'center' : 'flex-start',
                        gap: collapsed ? '0' : '10px',
                        borderRadius: '6px',
                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                    onMouseOver={e => !isActive && (e.currentTarget.style.background = '#f1f5f9')}
                    onMouseOut={e => !isActive && (e.currentTarget.style.background = 'transparent')}
                >
                    <span style={{ color: isActive ? primaryColor : textColor, display: 'flex', transition: 'transform 0.2s' }}>{icon}</span>
                    {!collapsed && <span style={{ flex: 1, textTransform: 'uppercase' }}>{label}</span>}
                    {!collapsed && <ChevronRight size={16} style={{ transform: isOpen ? 'rotate(90deg)' : 'none', transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }} />}
                </button>
                {isOpen && !collapsed && (
                    <div className="tui-stagger" style={{ paddingLeft: '20px', marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        {subItems.map((sub, idx) => {
                            const isSubActive = activeSubPath === sub.to;
                            return (
                                <button
                                    key={idx}
                                    onClick={() => handleSubClick(sub)}
                                    style={{
                                        padding: '6px 15px',
                                        border: 'none',
                                        background: isSubActive ? primaryColor : 'transparent',
                                        color: isSubActive ? '#fff' : textColor,
                                        borderRadius: '6px',
                                        textAlign: 'left',
                                        cursor: 'pointer',
                                        fontSize: '0.78rem',
                                        fontWeight: isSubActive ? '700' : '500',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px'
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
                                        <div style={{
                                            width: '6px',
                                            height: '6px',
                                            background: isSubActive ? '#fff' : textColor,
                                            borderRadius: '50%',
                                            opacity: isSubActive ? 1 : 0.4
                                        }} />
                                        <span style={{ textTransform: 'uppercase', flex: 1 }}>{sub.label}</span>
                                    </div>
                                    {sub.badge !== undefined && sub.badge > 0 && (
                                        <span style={{
                                            background: isSubActive ? '#fff' : primaryColor,
                                            color: isSubActive ? primaryColor : '#fff',
                                            fontSize: '0.65rem',
                                            fontWeight: 'bold',
                                            padding: '1px 6px',
                                            borderRadius: '8px',
                                            minWidth: '18px',
                                            textAlign: 'center'
                                        }}>
                                            {sub.badge}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                )}
                {!collapsed && <div style={{ height: '1px', background: 'rgba(0, 0, 0, 0.05)', margin: '4px -10px' }} />}
            </div>
        );
    }

    return (
        <div className={className} style={{ marginBottom: '4px', padding: collapsed ? '0 5px' : '0 10px', ...style }}>
            <button
                onClick={() => onNavigate && onNavigate(to)}
                title={collapsed ? label : ''}
                style={{
                    width: '100%',
                    padding: collapsed ? '12px 0' : '8px 16px',
                    border: 'none',
                    background: isActive ? primaryColor : 'transparent',
                    color: isActive ? '#fff' : textColor,
                    textAlign: collapsed ? 'center' : 'left',
                    cursor: 'pointer',
                    fontSize: '0.82rem',
                    fontWeight: isActive ? '700' : '600',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    gap: collapsed ? '0' : '10px',
                    minHeight: '36px',
                    borderRadius: '6px',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
                onMouseOver={e => !isActive && (e.currentTarget.style.background = '#f1f5f9')}
                onMouseOut={e => !isActive && (e.currentTarget.style.background = 'transparent')}
            >
                <span style={{ color: isActive ? '#fff' : textColor, display: 'flex' }}>{icon}</span>
                {!collapsed && <span style={{ flex: 1, textTransform: 'uppercase' }}>{label}</span>}
                {badge !== undefined && badge > 0 && !collapsed && (
                    <span style={{
                        background: isActive ? '#fff' : textColor,
                        color: isActive ? primaryColor : '#fff',
                        fontSize: '0.7rem',
                        fontWeight: 'bold',
                        padding: '2px 8px',
                        borderRadius: '10px'
                    }}>
                        {badge}
                    </span>
                )}
            </button>
            {!collapsed && <div style={{ height: '1px', background: 'rgba(0, 0, 0, 0.05)', margin: '4px -10px' }} />}
        </div>
    );
}
