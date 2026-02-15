import { RefreshCw } from 'lucide-react';

interface PullToRefreshIndicatorProps {
    pullDistance: number;
    threshold: number;
    isRefreshing: boolean;
}

export function PullToRefreshIndicator({
    pullDistance,
    threshold,
    isRefreshing
}: PullToRefreshIndicatorProps) {
    if (pullDistance === 0 && !isRefreshing) return null;

    const progress = Math.min(pullDistance / threshold, 1);
    const rotation = progress * 360;
    const opacity = Math.min(progress * 1.5, 1);

    return (
        <div
            style={{
                height: isRefreshing ? '60px' : `${pullDistance}px`,
                maxHeight: '100px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                width: '100%',
                transition: isRefreshing ? 'height 0.2s' : 'none',
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(4px)',
                position: 'relative',
                zIndex: 50,
                opacity
            }}
        >
            <div
                style={{
                    transform: isRefreshing ? 'none' : `rotate(${rotation}deg) scale(${0.5 + progress * 0.5})`,
                    color: progress >= 1 ? 'var(--tui-primary, #ff7322)' : '#94a3b8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                <RefreshCw
                    size={24}
                    className={isRefreshing ? 'tui-animate-spin' : ''}
                    style={{
                        animation: isRefreshing ? 'tui-spin 1s linear infinite' : 'none'
                    }}
                />
            </div>
        </div>
    );
}
