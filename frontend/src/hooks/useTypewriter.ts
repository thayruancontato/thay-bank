import { useState, useEffect, useRef } from 'react';

interface UseTypewriterOptions {
    text: string;
    speed?: number;
    delay?: number;
    onComplete?: () => void;
}

export function useTypewriter({
    text,
    speed = 30,
    delay = 0,
    onComplete
}: UseTypewriterOptions) {
    const [displayedText, setDisplayedText] = useState('');
    const [isComplete, setIsComplete] = useState(false);
    const index = useRef(0);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        // Reset whenever text changes
        setDisplayedText('');
        setIsComplete(false);
        index.current = 0;

        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        if (!text) return;

        const startTyping = () => {
            const type = () => {
                if (index.current < text.length) {
                    setDisplayedText(text.substring(0, index.current + 1));
                    index.current += 1;
                    timerRef.current = setTimeout(type, speed);
                } else {
                    setIsComplete(true);
                    onComplete?.();
                }
            };
            type();
        };

        if (delay > 0) {
            timerRef.current = setTimeout(startTyping, delay);
        } else {
            startTyping();
        }

        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, [text, speed, delay, onComplete]);

    return {
        displayedText,
        isComplete
    };
}
