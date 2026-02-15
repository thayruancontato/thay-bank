import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

const WORKER_URL = 'https://backend.thayrufino2.workers.dev';

export function TotalIncomeCard() {
    const [period, setPeriod] = useState<string>('THIS_YEAR');
    const [customStart, setCustomStart] = useState<string>('');
    const [customEnd, setCustomEnd] = useState<string>('');
    const [totalIncome, setTotalIncome] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);
    const [loadingSettings, setLoadingSettings] = useState<boolean>(true);

    // Helper to get dates from period
    const getDatesFromPeriod = (p: string) => {
        const now = new Date();
        const end = new Date().toISOString().split('T')[0];
        let start = '';

        if (p === 'THIS_YEAR') {
            start = `${now.getFullYear()}-01-01`;
        } else if (p === 'LAST_30_DAYS') {
            const d = new Date();
            d.setDate(d.getDate() - 30);
            start = d.toISOString().split('T')[0];
        } else if (p === 'ALL_TIME') {
            start = '2020-01-01'; // Arbitrary start
        } else if (p === 'CUSTOM') {
            return { start: customStart, end: customEnd };
        }

        return { start, end };
    };

    // 1. Fetch Settings on Mount
    useEffect(() => {
        async function fetchSettings() {
            try {
                const res = await fetch(`${WORKER_URL}/api/settings?key=finance_period_preference`);
                if (res.ok) {
                    const data = await res.json();
                    if (data.value) {
                        // Check if value is object (custom) or string
                        if (typeof data.value === 'object' && data.value.type === 'CUSTOM') {
                            setPeriod('CUSTOM');
                            setCustomStart(data.value.start);
                            setCustomEnd(data.value.end);
                        } else {
                            setPeriod(data.value);
                        }
                    }
                }
            } catch (e) {
                console.error("Failed to load settings", e);
            } finally {
                setLoadingSettings(false);
            }
        }
        fetchSettings();
    }, []);

    // 2. Fetch Income when Period/Dates Change
    useEffect(() => {
        if (loadingSettings) return;

        async function fetchIncome() {
            setLoading(true);
            const { start, end } = getDatesFromPeriod(period);

            if (!start || !end) {
                setLoading(false);
                return;
            }

            try {
                const res = await fetch(`${WORKER_URL}/api/finance/income?startDate=${start}&endDate=${end}`);
                if (res.ok) {
                    const data = await res.json();
                    setTotalIncome(data.totalIncome || 0);
                }
            } catch (e) {
                console.error("Failed to fetch income", e);
            } finally {
                setLoading(false);
            }
        }

        fetchIncome();
    }, [period, customStart, customEnd, loadingSettings]);

    // 3. Persist Settings on Change
    const handlePeriodChange = async (newPeriod: string) => {
        setPeriod(newPeriod);
        let valueToSave: any = newPeriod;

        if (newPeriod === 'CUSTOM') {
            // We only save custom if both dates are set, handled by date inputs?
            // actually, we might not want to save incomplete custom dates.
            // let's save when dates change if period is custom.
            return;
        }

        try {
            await fetch(`${WORKER_URL}/api/settings`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ key: 'finance_period_preference', value: valueToSave })
            });
        } catch (e) {
            console.error("Failed to save settings", e);
        }
    };

    const handleCustomDateChange = async (start: string, end: string) => {
        setCustomStart(start);
        setCustomEnd(end);

        if (start && end) {
            try {
                await fetch(`${WORKER_URL}/api/settings`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        key: 'finance_period_preference',
                        value: { type: 'CUSTOM', start, end }
                    })
                });
            } catch (e) {
                console.error("Failed to save custom settings", e);
            }
        }
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#16a34a' }}></div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Entradas</span>
                </div>
                <select
                    value={period}
                    onChange={(e) => handlePeriodChange(e.target.value)}
                    style={{
                        border: 'none',
                        background: 'transparent',
                        fontSize: '0.8rem',
                        color: '#94a3b8',
                        outline: 'none',
                        cursor: 'pointer',
                        textAlign: 'right',
                        padding: 0
                    }}
                >
                    <option value="THIS_YEAR">Este Ano</option>
                    <option value="LAST_30_DAYS">30 Dias</option>
                    <option value="ALL_TIME">Total</option>
                    <option value="CUSTOM">...</option>
                </select>
            </div>

            {period === 'CUSTOM' && (
                <div style={{ display: 'flex', gap: '8px', marginTop: '4px', flexWrap: 'wrap' }}>
                    <input
                        type="date"
                        value={customStart}
                        onChange={(e) => handleCustomDateChange(e.target.value, customEnd)}
                        style={{ border: '1px solid #e2e8f0', borderRadius: '4px', padding: '4px', fontSize: '0.75rem', color: '#64748b', flex: 1, minWidth: '100px' }}
                    />
                    <span style={{ color: '#94a3b8', fontSize: '0.8rem', alignSelf: 'center' }}>-</span>
                    <input
                        type="date"
                        value={customEnd}
                        onChange={(e) => handleCustomDateChange(customStart, e.target.value)}
                        style={{ border: '1px solid #e2e8f0', borderRadius: '4px', padding: '4px', fontSize: '0.75rem', color: '#64748b', flex: 1, minWidth: '100px' }}
                    />
                </div>
            )}

            <div>
                {loading ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', height: '32px' }}>
                        <Loader2 size={16} className="animate-spin" color="#94a3b8" />
                        <style>{` .animate-spin { animation: spin 1s linear infinite; } @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } `}</style>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '1.75rem', fontWeight: '700', color: '#1e293b', letterSpacing: '-1px', lineHeight: '1.2' }}>
                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalIncome)}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                            {period === 'THIS_YEAR' ? 'em 2026' :
                                period === 'LAST_30_DAYS' ? 'últimos 30 dias' :
                                    period === 'ALL_TIME' ? 'total acumulado' : 'no período'}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

