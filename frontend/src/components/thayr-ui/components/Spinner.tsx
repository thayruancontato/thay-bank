import React from 'react';
import { Loader2 } from 'lucide-react';

export interface SpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    color?: string;
    className?: string;
    style?: React.CSSProperties;
}

const sizeConfig = {
    sm: 16,
    md: 24,
    lg: 40
};

export function Spinner({
    size = 'md',
    color = 'var(--tui-primary, #ff7322)',
    className,
    style
}: SpinnerProps) {
    return (
        <>
            <style>{`
                @keyframes tui-spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
            <Loader2
                size={sizeConfig[size]}
                color={color}
                className={className}
                style={{
                    animation: 'tui-spin 1s linear infinite',
                    ...style
                }}
            />
        </>
    );
}
