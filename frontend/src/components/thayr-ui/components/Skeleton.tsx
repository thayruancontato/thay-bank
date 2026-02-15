import React from 'react';

export interface SkeletonProps {
    variant?: 'text' | 'circular' | 'rectangular';
    width?: string | number;
    height?: string | number;
    className?: string;
    style?: React.CSSProperties;
}

export function Skeleton({
    variant = 'text',
    width,
    height,
    className,
    style
}: SkeletonProps) {
    const getDefaultDimensions = () => {
        switch (variant) {
            case 'circular':
                return { width: 40, height: 40, borderRadius: '50%' };
            case 'rectangular':
                return { width: '100%', height: 100, borderRadius: '8px' };
            case 'text':
            default:
                return { width: '100%', height: '1em', borderRadius: '4px' };
        }
    };

    const defaults = getDefaultDimensions();

    return (
        <>
            <style>{`
                @keyframes tui-shimmer {
                    0% { background-position: -200% 0; }
                    100% { background-position: 200% 0; }
                }
            `}</style>
            <div
                className={className}
                style={{
                    width: width || defaults.width,
                    height: height || defaults.height,
                    borderRadius: defaults.borderRadius,
                    background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
                    backgroundSize: '200% 100%',
                    animation: 'tui-shimmer 1.5s infinite',
                    ...style
                }}
            />
        </>
    );
}
