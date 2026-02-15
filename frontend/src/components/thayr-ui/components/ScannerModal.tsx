import { X, Camera, Info } from 'lucide-react';

export interface ScannerModalProps {
    isOpen: boolean;
    onClose: () => void;
    onScan: (data: string) => void;
    title?: string;
    description?: string;
    loading?: boolean;
}

export function ScannerModal({
    isOpen,
    onClose,
    title = 'Escanear QR Code',
    description = 'Posicione o código dentro do campo abaixo para escanear',
    loading = false
}: Omit<ScannerModalProps, 'onScan'> & { onScan?: (data: string) => void }) {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(15, 23, 42, 0.95)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            flexDirection: 'column',
            animation: 'tui-fade-in 0.3s ease'
        }}>
            {/* Header */}
            <div style={{
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: '#fff',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Camera size={24} />
                    <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '700' }}>{title}</h2>
                </div>
                <button
                    onClick={onClose}
                    style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: 'none',
                        borderRadius: '50%',
                        width: '40px',
                        height: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        cursor: 'pointer'
                    }}
                >
                    <X size={24} />
                </button>
            </div>

            {/* Content */}
            <div style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
                textAlign: 'center'
            }}>
                <div style={{
                    width: '300px',
                    height: '300px',
                    border: '2px solid var(--tui-primary, #c32228)',
                    borderRadius: '24px',
                    position: 'relative',
                    overflow: 'hidden',
                    background: 'rgba(0, 0, 0, 0.4)',
                    boxShadow: '0 0 50px rgba(195, 34, 40, 0.3)'
                }}>
                    {/* Scanning Animation */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '2px',
                        background: 'var(--tui-primary, #c32228)',
                        boxShadow: '0 0 15px var(--tui-primary, #c32228)',
                        animation: 'tui-scan 2s linear infinite'
                    }} />

                    {loading && (
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'rgba(0,0,0,0.5)'
                        }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                border: '3px solid rgba(255,255,255,0.2)',
                                borderTopColor: '#fff',
                                borderRadius: '50%',
                                animation: 'tui-spin 1s linear infinite'
                            }} />
                        </div>
                    )}

                    {/* Placeholder or actual video element would go here */}
                    <div id="reader" style={{ width: '100%', height: '100%' }} />
                </div>

                <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginTop: '24px', maxWidth: '300px' }}>
                    {description}
                </p>

                <div style={{
                    marginTop: '32px',
                    padding: '16px 20px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    color: 'rgba(255, 255, 255, 0.5)',
                    fontSize: '0.9rem'
                }}>
                    <Info size={16} />
                    <span>Aponte a câmera para o QR Code</span>
                </div>
            </div>

            <style>
                {`
                    @keyframes tui-scan {
                        0% { top: 0%; }
                        100% { top: 100%; }
                    }
                    @keyframes tui-fade-in {
                        from { opacity: 0; }
                        to { opacity: 1; }
                    }
                    @keyframes tui-spin {
                        to { transform: rotate(360deg); }
                    }
                `}
            </style>
        </div>
    );
}
