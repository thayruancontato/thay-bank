import React, { useRef, useState, useEffect } from 'react';
import { Eraser, Check, PenTool } from 'lucide-react';

export interface SignatureCanvasProps {
    onConfirm: (signatureDataUrl: string) => void;
    onClear?: () => void;
    title?: string;
    confirmText?: string;
    clearText?: string;
}

export function SignatureCanvas({
    onConfirm,
    onClear,
    title = 'Assine abaixo (dedo ou mouse)',
    confirmText = 'Confirmar',
    clearText = 'Limpar'
}: SignatureCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [hasSignature, setHasSignature] = useState(false);
    const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null);

    const drawingStateRef = useRef({
        isDrawing: false,
        hasSignature: false
    });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            const context = canvas.getContext('2d');
            if (context) {
                context.lineWidth = 2;
                context.lineCap = 'round';
                context.strokeStyle = '#000000';
                setCtx(context);
                resizeCanvas();
            }

            const handleTouchStart = (e: TouchEvent) => {
                e.preventDefault();
                startDrawingNative(e);
            };
            const handleTouchMove = (e: TouchEvent) => {
                e.preventDefault();
                drawNative(e);
            };
            const handleTouchEnd = (e: TouchEvent) => {
                e.preventDefault();
                stopDrawingNative();
            };

            canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
            canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
            canvas.addEventListener('touchend', handleTouchEnd, { passive: false });

            return () => {
                canvas.removeEventListener('touchstart', handleTouchStart);
                canvas.removeEventListener('touchmove', handleTouchMove);
                canvas.removeEventListener('touchend', handleTouchEnd);
            };
        }

        window.addEventListener('resize', resizeCanvas);
        return () => window.removeEventListener('resize', resizeCanvas);
    }, []);

    const resizeCanvas = () => {
        const canvas = canvasRef.current;
        if (canvas && canvas.parentElement) {
            const rect = canvas.parentElement.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = 150;

            const context = canvas.getContext('2d');
            if (context) {
                context.lineWidth = 2;
                context.lineCap = 'round';
                context.strokeStyle = '#000000';
            }
        }
    };

    const startDrawingNative = (e: TouchEvent) => {
        drawingStateRef.current.isDrawing = true;
        const context = canvasRef.current?.getContext('2d');
        if (!context || !canvasRef.current) return;

        const { x, y } = getCoordinatesNative(e);
        context.beginPath();
        context.moveTo(x, y);
    };

    const drawNative = (e: TouchEvent) => {
        if (!drawingStateRef.current.isDrawing) return;
        const context = canvasRef.current?.getContext('2d');
        if (!context || !canvasRef.current) return;

        const { x, y } = getCoordinatesNative(e);
        context.lineTo(x, y);
        context.stroke();

        if (!drawingStateRef.current.hasSignature) {
            drawingStateRef.current.hasSignature = true;
            setHasSignature(true);
        }
    };

    const stopDrawingNative = () => {
        drawingStateRef.current.isDrawing = false;
        const context = canvasRef.current?.getContext('2d');
        if (context) context.closePath();
    };

    const startDrawingMouse = (e: React.MouseEvent) => {
        drawingStateRef.current.isDrawing = true;
        if (!ctx || !canvasRef.current) return;

        const { x, y } = getCoordinatesMouse(e);
        ctx.beginPath();
        ctx.moveTo(x, y);
    };

    const drawMouse = (e: React.MouseEvent) => {
        if (!drawingStateRef.current.isDrawing || !ctx || !canvasRef.current) return;

        const { x, y } = getCoordinatesMouse(e);
        ctx.lineTo(x, y);
        ctx.stroke();

        if (!drawingStateRef.current.hasSignature) {
            drawingStateRef.current.hasSignature = true;
            setHasSignature(true);
        }
    };

    const stopDrawingMouse = () => {
        drawingStateRef.current.isDrawing = false;
        if (ctx) ctx.closePath();
    };

    const getCoordinatesNative = (e: TouchEvent) => {
        if (!canvasRef.current) return { x: 0, y: 0 };
        const rect = canvasRef.current.getBoundingClientRect();
        const clientX = e.touches[0].clientX;
        const clientY = e.touches[0].clientY;

        const scaleX = canvasRef.current.width / rect.width;
        const scaleY = canvasRef.current.height / rect.height;

        return {
            x: (clientX - rect.left) * scaleX,
            y: (clientY - rect.top) * scaleY
        };
    };

    const getCoordinatesMouse = (e: React.MouseEvent) => {
        if (!canvasRef.current) return { x: 0, y: 0 };
        const rect = canvasRef.current.getBoundingClientRect();

        const scaleX = canvasRef.current.width / rect.width;
        const scaleY = canvasRef.current.height / rect.height;

        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY
        };
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext('2d');
        if (!context) return;

        context.clearRect(0, 0, canvas.width, canvas.height);
        drawingStateRef.current.hasSignature = false;
        setHasSignature(false);
        if (onClear) onClear();
    };

    const handleConfirm = () => {
        if (!canvasRef.current || !hasSignature) return;
        const dataUrl = canvasRef.current.toDataURL('image/png');
        onConfirm(dataUrl);
    };

    return (
        <div className="tui-signature-container" style={{ width: '100%', maxWidth: '600px' }}>
            <div style={{
                marginBottom: '10px',
                color: 'var(--tui-text-muted, #666)',
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--tui-bg-alt, #f8f9fa)',
                padding: '8px',
                borderRadius: '8px',
                border: '1px solid var(--tui-border, #eee)'
            }}>
                <PenTool size={14} />
                <span>{title}</span>
            </div>

            <div style={{
                border: '2px dashed var(--tui-border, #ccc)',
                borderRadius: '12px',
                background: '#fff',
                overflow: 'hidden',
                position: 'relative',
                touchAction: 'none'
            }}>
                <canvas
                    ref={canvasRef}
                    onMouseDown={startDrawingMouse}
                    onMouseMove={drawMouse}
                    onMouseUp={stopDrawingMouse}
                    onMouseLeave={stopDrawingMouse}
                    style={{ display: 'block', width: '100%', cursor: 'crosshair' }}
                />
                {!hasSignature && (
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        color: '#ddd',
                        pointerEvents: 'none',
                        fontSize: '1.2rem',
                        fontWeight: 'bold',
                        opacity: 0.4
                    }}>
                        ASSINAR AQUI
                    </div>
                )}
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                <button
                    onClick={clearCanvas}
                    style={{
                        flex: 1,
                        padding: '10px',
                        background: '#fff',
                        border: '1px solid var(--tui-border, #ddd)',
                        borderRadius: '8px',
                        color: 'var(--tui-text, #666)',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        fontSize: '0.9rem'
                    }}
                >
                    <Eraser size={16} />
                    {clearText}
                </button>
                <button
                    onClick={handleConfirm}
                    disabled={!hasSignature}
                    style={{
                        flex: 1,
                        padding: '10px',
                        background: hasSignature ? 'var(--tui-primary, #00237f)' : '#ccc',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#fff',
                        fontWeight: 'bold',
                        cursor: hasSignature ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        fontSize: '0.9rem',
                        boxShadow: hasSignature ? '0 4px 10px rgba(0, 0, 0, 0.1)' : 'none'
                    }}
                >
                    <Check size={16} />
                    {confirmText}
                </button>
            </div>
        </div>
    );
}
