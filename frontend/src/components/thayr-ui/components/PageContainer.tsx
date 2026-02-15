import React from 'react';

export interface PageContainerProps {
    children: React.ReactNode;
    style?: React.CSSProperties;
    className?: string;
    maxWidth?: string;
}

export function PageContainer({
    children,
    style,
    className,
    maxWidth = '1200px'
}: PageContainerProps) {
    return (
        <div
            className={`tui-page-container ${className || ''}`}
            style={{
                maxWidth,
                margin: '0 auto',
                width: '100%',
                padding: '40px',
                ...style
            }}
        >
            <style>
                {`
                    @media (max-width: 768px) {
                        .tui-page-container {
                            padding: 15px;
                        }
                    }
                `}
            </style>
            {children}
        </div>
    );
}
