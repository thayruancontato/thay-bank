import React from 'react';
import { User } from 'lucide-react';

export interface AvatarProps {
    src?: string;
    alt?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    fallback?: string;
    style?: React.CSSProperties;
    className?: string;
}

const sizeConfig = {
    sm: 32,
    md: 40,
    lg: 56,
    xl: 80
};

export function Avatar({
    src,
    alt = 'Avatar',
    size = 'md',
    fallback,
    style,
    className
}: AvatarProps) {
    const [error, setError] = React.useState(false);
    const dimension = sizeConfig[size];

    const getInitials = (name?: string) => {
        if (!name) return '';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    return (
        <div
            className={className}
            style={{
                width: dimension,
                height: dimension,
                borderRadius: '50%',
                overflow: 'hidden',
                background: '#f3f4f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                ...style
            }}
        >
            {src && !error ? (
                <img
                    src={src}
                    alt={alt}
                    onError={() => setError(true)}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
            ) : fallback ? (
                <span style={{
                    fontSize: dimension * 0.4,
                    fontWeight: 'bold',
                    color: '#6b7280'
                }}>
                    {getInitials(fallback)}
                </span>
            ) : (
                <User size={dimension * 0.5} color="#9ca3af" />
            )}
        </div>
    );
}
