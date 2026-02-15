import React from 'react';

export interface BottomSheetProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    title?: string;
    showHandle?: boolean;
    className?: string;
}

export function BottomSheet({
    isOpen,
    onClose,
    children,
    title,
    showHandle = true,
    className
}: BottomSheetProps) {
    if (!isOpen) return null;

    return (
        <>
            <style>{`
                @keyframes tui-fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes tui-slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
            `}</style>
            <div
                style={{
                    position: 'fixed',
                    inset: 0,
                    background: 'rgba(0, 0, 0, 0.5)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 10000,
                    animation: 'tui-fadeIn 0.2s ease-out'
                }}
                onClick={onClose}
            />
            <div
                className={className}
                style={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: '#fff',
                    borderTopLeftRadius: '20px',
                    borderTopRightRadius: '20px',
                    maxHeight: '90vh',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    zIndex: 10001,
                    animation: 'tui-slideUp 0.35s cubic-bezier(0.32, 0.72, 0, 1)',
                    boxShadow: '0 -10px 40px rgba(0, 0, 0, 0.15)',
                    paddingBottom: 'env(safe-area-inset-bottom, 0)'
                }}
            >
                {showHandle && (
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        padding: '12px 0 8px'
                    }}>
                        <div style={{
                            width: 40,
                            height: 5,
                            background: '#ddd',
                            borderRadius: '3px'
                        }} />
                    </div>
                )}
                {title && (
                    <div style={{
                        padding: '12px 20px',
                        borderBottom: '1px solid #eee',
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: '#1f2937'
                    }}>
                        {title}
                    </div>
                )}
                <div style={{ overflowY: 'auto', padding: '20px' }}>
                    {children}
                </div>
            </div>
        </>
    );
}
