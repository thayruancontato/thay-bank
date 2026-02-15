import { useState, useEffect } from 'react';
import { Card, InfoTip } from './thayr-ui';
import { Plus, Trash2, Tag, Loader2, Sparkles } from 'lucide-react';

const WORKER_URL = 'https://backend.thayrufino2.workers.dev';

interface IncomeType {
    id: string;
    name: string;
}

interface IncomeEntry {
    id: string;
    description: string;
    value: number;
    date: string;
    planned_income_id?: string;
}

export function TypesTab() {
    const [types, setTypes] = useState<IncomeType[]>([]);
    const [loading, setLoading] = useState(true);
    const [newType, setNewType] = useState('');
    const [adding, setAdding] = useState(false);
    const [grokAnalysis, setGrokAnalysis] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [typeTotals, setTypeTotals] = useState<Record<string, number>>({});

    const fetchTypesAndHistory = async () => {
        try {
            setLoading(true);
            const [typesRes, historyRes, plannedRes] = await Promise.all([
                fetch(`${WORKER_URL}/api/finance/types`),
                fetch(`${WORKER_URL}/api/finance/entry`), // Manual History (Received)
                fetch(`${WORKER_URL}/api/finance/planned-income`) // Planned Items
            ]);

            const typesData = await typesRes.json();
            const historyData = await historyRes.json();
            const plannedData = await plannedRes.json();

            if (Array.isArray(typesData)) setTypes(typesData);

            if (Array.isArray(typesData) && Array.isArray(historyData)) {
                analyzeIncome(typesData, historyData, Array.isArray(plannedData) ? plannedData : []);
            }

        } catch (error) {
            console.error('Failed to fetch data', error);
        } finally {
            setLoading(false);
        }
    };

    const analyzeIncome = (currentTypes: IncomeType[], history: IncomeEntry[], plannedItems: any[]) => {
        setIsAnalyzing(true);

        // Map Types for easy lookup
        const typeMap = new Map<string, string>(); // id -> name
        currentTypes.forEach(t => typeMap.set(t.id, t.name));

        const totals: Record<string, number> = {};
        let totalTracked = 0;
        let totalUntracked = 0;

        // Helper for pattern matching
        const findTypeByDescription = (desc: string): string | null => {
            const lowerDesc = desc.toLowerCase();
            for (const type of currentTypes) {
                if (lowerDesc.includes(type.name.toLowerCase())) {
                    return type.name;
                }
            }
            return null;
        };

        // A. Process Planned Items (Status = RECEIVED or PAID)
        const processedPlannedIds = new Set<string>();

        plannedItems.forEach(item => {
            // Check status - accepting both for backward compat if any
            if (item.status === 'RECEIVED' || item.status === 'PAID') {
                let typeName: string | null = null;

                // 1. Direct Link (Best)
                if (item.type_id && typeMap.has(item.type_id)) {
                    typeName = typeMap.get(item.type_id)!;
                }
                // 2. Name match (Fallback)
                else if (item.type_name) {
                    typeName = item.type_name;
                }
                // 3. Pattern Match (Legacy Support for old paid items without type_id)
                else {
                    typeName = findTypeByDescription(item.description);
                }

                if (typeName) {
                    totals[typeName] = (totals[typeName] || 0) + item.value;
                    totalTracked += item.value;
                } else {
                    totalUntracked += item.value;
                }

                // Track ID so we don't double count if it appears in history too significantly
                processedPlannedIds.add(item.id);
            }
        });

        // B. Process History (For EXTRA entries or unlinked manual entries)
        history.forEach(entry => {
            // Skip if linked to a planned item we already processed
            if (entry.planned_income_id && processedPlannedIds.has(entry.planned_income_id)) {
                return;
            }

            // Pattern match for strictly manual/extra entries
            const matchedType = findTypeByDescription(entry.description);

            if (matchedType) {
                totals[matchedType] = (totals[matchedType] || 0) + entry.value;
                totalTracked += entry.value;
            } else {
                totalUntracked += entry.value;
            }
        });

        setTypeTotals(totals);

        // Generate Insight
        const sortedTypes = Object.entries(totals).sort(([, a], [, b]) => b - a);
        const topSource = sortedTypes.length > 0 ? sortedTypes[0] : null;

        let message = `Analisei seu histórico completo (Planejamento + Extras). `;

        if (sortedTypes.length > 0) {
            message += `Identifiquei **${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalTracked)}** realizados:\n\n`;

            sortedTypes.forEach(([name, value]) => {
                message += `• ${name}: ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)}\n`;
            });

            message += `\n`;

            if (topSource) {
                message += `💡 **${topSource[0]}** lidera seus ganhos. `;
            }
            if (totalUntracked > 0) {
                message += `(Há ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalUntracked)} sem classificação).`;
            }
        } else {
            message += `Não encontrei ganhos realizados vinculados aos tipos. Verifique se os itens do planejamento (Status: Recebido) possuem palavras-chave dos seus tipos na descrição.`;
        }

        setTimeout(() => {
            setGrokAnalysis(message);
            setIsAnalyzing(false);
        }, 800);
    };

    useEffect(() => {
        fetchTypesAndHistory();
    }, []);

    const handleAddType = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newType.trim()) return;

        setAdding(true);
        try {
            const res = await fetch(`${WORKER_URL}/api/finance/types`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: newType })
            });
            if (res.ok) {
                setNewType('');
                fetchTypesAndHistory(); // Refresh to re-analyze with new type
            }
        } catch (error) {
            console.error('Failed to add type', error);
        } finally {
            setAdding(false);
        }
    };

    const handleDeleteType = async (id: string) => {
        if (!confirm('Tem certeza que deseja remover este tipo?')) return;
        try {
            const res = await fetch(`${WORKER_URL}/api/finance/types?id=${id}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                fetchTypesAndHistory();
            }
        } catch (error) {
            console.error('Failed to delete type', error);
        }
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
                <Loader2 className="animate-spin" size={32} color="var(--tui-primary)" />
            </div>
        );
    }

    return (
        <div style={{ padding: '0rem 0', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {(grokAnalysis || isAnalyzing) && (
                <InfoTip
                    icon={Sparkles}
                    title="Análise Inteligente de Renda"
                    content={grokAnalysis || "Analisando histórico financeiro..."}
                    variant="primary"
                    isLoading={isAnalyzing}
                    animateTypewriter={true}
                    style={{ marginBottom: '0.5rem' }}
                />
            )}

            <Card>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{
                        backgroundColor: 'var(--tui-primary-muted, rgba(0, 3, 77, 0.1))',
                        padding: '0.5rem',
                        borderRadius: '0.5rem',
                        color: 'var(--tui-primary)'
                    }}>
                        <Tag size={20} />
                    </div>
                    <h2 style={{ margin: 0, fontSize: '1.1rem', color: '#1e293b' }}>Habilitar Tipos de Receita</h2>
                </div>

                <form onSubmit={handleAddType} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    <input
                        type="text"
                        placeholder="Nome do tipo (ex: Salário, Freelance)"
                        value={newType}
                        onChange={(e) => setNewType(e.target.value)}
                        style={{
                            flex: 1,
                            padding: '0.75rem',
                            border: '1px solid #e2e8f0',
                            fontSize: '0.9rem',
                            outline: 'none'
                        }}
                    />
                    <button
                        type="submit"
                        disabled={adding || !newType.trim()}
                        style={{
                            backgroundColor: 'var(--tui-primary)',
                            color: 'white',
                            border: 'none',
                            padding: '0 1.25rem',
                            cursor: 'pointer',
                            opacity: adding ? 0.7 : 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        {adding ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
                    </button>
                </form>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {types.length === 0 ? (
                        <p style={{ textAlign: 'center', color: '#64748b', padding: '1rem' }}>
                            Nenhum tipo cadastrado.
                        </p>
                    ) : (
                        types.map((type) => (
                            <div
                                key={type.id}
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '0.75rem',
                                    backgroundColor: '#f8fafc',
                                    border: '1px solid #f1f5f9'
                                }}
                            >
                                <div style={{ display: 'flex', flexDirection: 'column' }}>
                                    <span style={{ fontWeight: 500, color: '#334155' }}>
                                        {type.name}
                                    </span>
                                    <span style={{ fontSize: '0.8rem', color: '#16a34a', fontWeight: 600 }}>
                                        {typeTotals[type.name]
                                            ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(typeTotals[type.name])
                                            : 'R$ 0,00'}
                                    </span>
                                </div>
                                <button
                                    onClick={() => handleDeleteType(type.id)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: '#ef4444',
                                        cursor: 'pointer',
                                        padding: '0.25rem'
                                    }}
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </Card>
        </div>
    );
}
