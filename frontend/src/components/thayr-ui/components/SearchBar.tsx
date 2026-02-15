import React from 'react';
import { Search } from 'lucide-react';

export interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    style?: React.CSSProperties;
    className?: string;
}

export function SearchBar({
    value,
    onChange,
    placeholder = 'Buscar...',
    style,
    className
}: SearchBarProps) {
    return (
        <div
            className={className}
            style={{
                position: 'relative',
                flex: 1,
                minWidth: '250px',
                ...style
            }}
        >
            <Search
                size={18}
                style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#999'
                }}
            />
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                style={{
                    width: '100%',
                    padding: '12px 12px 12px 40px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                    fontFamily: 'var(--tui-font-primary, Lato, sans-serif)',
                    transition: 'all 0.2s ease',
                    outline: 'none',
                }}
                onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'var(--tui-primary, #c32228)';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(195, 34, 40, 0.1)';
                }}
                onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#e5e7eb';
                    e.currentTarget.style.boxShadow = 'none';
                }}
            />
        </div>
    );
}
