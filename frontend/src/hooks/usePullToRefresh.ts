import { useState, useCallback, useEffect, useRef } from 'react';

interface UsePullToRefreshOptions {
    onRefresh: () => Promise<void>;
    threshold?: number;
    disabled?: boolean;
}

export function usePullToRefresh({
    onRefresh,
    threshold = 80,
    disabled = false
}: UsePullToRefreshOptions) {
    const [pullDistance, setPullDistance] = useState(0);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const startY = useRef<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleTouchStart = useCallback((e: TouchEvent) => {
        if (disabled || isRefreshing) return;

        // Only allow pull to refresh if we are at the top of the container
        if (containerRef.current && containerRef.current.scrollTop > 0) {
            startY.current = null;
            return;
        }

        startY.current = e.touches[0].pageY;
    }, [disabled, isRefreshing]);

    const handleTouchMove = useCallback((e: TouchEvent) => {
        if (startY.current === null || isRefreshing) return;

        const currentY = e.touches[0].pageY;
        const diff = currentY - startY.current;

        if (diff > 0) {
            // Add some resistance
            const resistance = 0.5;
            const distance = Math.min(diff * resistance, threshold + 20);
            setPullDistance(distance);

            // Prevent scrolling when pulling
            if (diff > 5 && e.cancelable) {
                e.preventDefault();
            }
        }
    }, [isRefreshing, threshold]);

    const handleTouchEnd = useCallback(async () => {
        if (startY.current === null || isRefreshing) return;

        if (pullDistance >= threshold) {
            setIsRefreshing(true);
            setPullDistance(threshold);

            try {
                // Haptic feedback if available
                if ('vibrate' in navigator) {
                    navigator.vibrate(10);
                }
                await onRefresh();
            } finally {
                setIsRefreshing(false);
                setPullDistance(0);
            }
        } else {
            setPullDistance(0);
        }

        startY.current = null;
    }, [isRefreshing, pullDistance, threshold, onRefresh]);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        el.addEventListener('touchstart', handleTouchStart, { passive: false });
        el.addEventListener('touchmove', handleTouchMove, { passive: false });
        el.addEventListener('touchend', handleTouchEnd);

        return () => {
            el.removeEventListener('touchstart', handleTouchStart);
            el.removeEventListener('touchmove', handleTouchMove);
            el.removeEventListener('touchend', handleTouchEnd);
        };
    }, [handleTouchStart, handleTouchMove, handleTouchEnd]);

    return {
        containerRef,
        pullDistance,
        isRefreshing,
        isPulling: pullDistance > 0
    };
}
