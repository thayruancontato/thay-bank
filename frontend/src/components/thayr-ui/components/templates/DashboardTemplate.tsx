import { Search, Download, Plus } from 'lucide-react';
import { Button } from '../Button';
import { Input } from '../Input';
import { PageContainer } from '../PageContainer';

export interface DashboardTemplateProps {
    title: string;
    subtitle?: string;
    count?: number;
    searchTerm?: string;
    onSearchChange?: (val: string) => void;
    onExport?: () => void;
    onAdd?: () => void;
    isLoading?: boolean;
    actions?: React.ReactNode;
    children?: React.ReactNode;
    sidebar?: React.ReactNode;
    contentRef?: React.RefObject<HTMLDivElement | null>;
    pullIndicator?: React.ReactNode;
    logo?: React.ReactNode;
}

export function DashboardTemplate({
    title,
    subtitle,
    searchTerm,
    onSearchChange,
    onExport,
    onAdd,
    actions,
    children,
    sidebar,
    contentRef,
    pullIndicator,
    logo
}: DashboardTemplateProps) {
    return (
        <PageContainer maxWidth="100%" style={{ padding: 0, height: '100vh', display: 'flex', overflow: 'hidden' }}>
            {/* Desktop Sidebar */}
            {sidebar && (
                <div className="desktop-sidebar" style={{ height: '100vh', width: 'auto', flexShrink: 0, zIndex: 100 }}>
                    {sidebar}
                </div>
            )}

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
                {/* Unified Header Area */}
                <div className="dashboard-header" style={{
                    padding: '12px 30px',
                    background: 'var(--tui-primary, #00034d)',
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                    flexShrink: 0,
                    zIndex: 100
                }}>
                    <div className="header-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div className="header-left" style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
                            {logo && (
                                <div className="header-logo-container" style={{
                                    background: '#fff',
                                    padding: '4px 12px',
                                    borderRadius: '0',
                                    height: '34px',
                                    display: 'flex',
                                    alignItems: 'center'
                                }}>
                                    {logo}
                                </div>
                            )}
                            <div>
                                <h1 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '800', color: '#fff', letterSpacing: '-0.5px' }}>
                                    {title}
                                </h1>
                                {subtitle && <p style={{ margin: '0', color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>{subtitle}</p>}
                            </div>
                        </div>

                        <div className="header-right" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <div className="header-search" style={{ width: '300px', position: 'relative' }}>
                                <Input
                                    placeholder="Buscar..."
                                    value={searchTerm}
                                    onChange={(e) => onSearchChange?.(e.target.value)}
                                    style={{
                                        paddingLeft: '36px',
                                        background: 'rgba(255,255,255,0.1)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        color: '#fff',
                                        height: '36px'
                                    }}
                                />
                                <Search size={16} color="rgba(255,255,255,0.5)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', zIndex: 1 }} />
                            </div>

                            <div className="header-actions" style={{ display: 'flex', gap: '8px' }}>
                                {onExport && (
                                    <Button variant="secondary" icon={<Download size={16} />} onClick={onExport} style={{ height: '36px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}>
                                        Exportar
                                    </Button>
                                )}
                                {onAdd && (
                                    <Button variant="primary" icon={<Plus size={16} />} onClick={onAdd} style={{ height: '36px', background: '#fff', color: 'var(--tui-primary)' }}>
                                        Novo
                                    </Button>
                                )}
                                {actions}
                            </div>
                        </div>
                    </div>

                    <style>{`
                        @media (max-width: 768px) {
                            .dashboard-header { padding: 12px 16px !important; height: auto !important; }
                            .header-content { align-items: center !important; }
                            
                            /* Search Hidden on Mobile */
                            .header-search { display: none !important; }

                            /* Simplified Mobile Layout: Just Logo/Title and Actions */
                            .header-left { width: auto !important; }
                            .header-right { width: auto !important; flex-direction: row !important; gap: 12px !important; }
                            
                            /* Ensure actions are visible */
                            .header-actions { display: flex !important; }
                        }

                        @media (min-width: 1025px) {
                            .header-logo-container { display: none !important; }
                        }
                    `}</style>
                </div>

                {/* List Content */}
                <div
                    ref={contentRef}
                    className="dashboard-content"
                    style={{ flex: 1, overflowY: 'auto', background: 'var(--tui-bg-alt, #f8fafc)' }}
                >
                    {pullIndicator}
                    {children}
                </div>
            </div>
        </PageContainer>
    );
}
