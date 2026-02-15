import { useState, useEffect } from 'react';
import { FileText, X, MoreVertical, Edit, Trash } from 'lucide-react';
import { FinancialEntryModal } from './FinancialEntryModal';

const WORKER_URL = 'https://backend.thayrufino2.workers.dev';

interface IncomeEntry {
    id: string;
    description: string;
    value: number;
    date: string;
    type: 'PLANNED' | 'EXTRA';
    receipt_base64?: string | null;
}

export function IncomeList() {
    const [entries, setEntries] = useState<IncomeEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedReceipt, setSelectedReceipt] = useState<string | null>(null);
    const [editingEntry, setEditingEntry] = useState<IncomeEntry | null>(null);
    const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

    const fetchEntries = async () => {
        try {
            const currentMonth = new Date().toISOString().substring(0, 7); // YYYY-MM
            const res = await fetch(`${WORKER_URL}/api/finance/entry?month=${currentMonth}`);
            if (res.ok) {
                const data = await res.json();
                setEntries(data);
            }
        } catch (error) {
            console.error('Failed to fetch income entries', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEntries();

        // Listen for refresh events (from Modal)
        const handleRefresh = () => fetchEntries();
        window.addEventListener('refresh-income-list', handleRefresh);
        window.addEventListener('income-updated', handleRefresh);

        // Close menu on click outside
        const handleClickOutside = () => setActiveMenuId(null);
        window.addEventListener('click', handleClickOutside);

        return () => {
            window.removeEventListener('refresh-income-list', handleRefresh);
            window.removeEventListener('income-updated', handleRefresh);
            window.removeEventListener('click', handleClickOutside);
        }
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm('Tem certeza que deseja excluir esta entrada?')) return;

        try {
            const res = await fetch(`${WORKER_URL}/api/finance/entry?id=${id}`, {
                method: 'DELETE'
            });

            if (res.ok) {
                fetchEntries();
                // Dispatch event to refresh summary
                window.dispatchEvent(new Event('refresh-income-list'));
            } else {
                alert('Erro ao excluir entrada.');
            }
        } catch (error) {
            console.error('Failed to delete entry', error);
            alert('Erro de conexão.');
        }
    };

    const toggleMenu = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setActiveMenuId(activeMenuId === id ? null : id);
    };

    if (loading) return <div style={{ padding: '20px', textAlign: 'center', color: '#64748b' }}>Carregando entradas...</div>;

    if (entries.length === 0) return null;

    return (
        <div style={{ marginTop: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#1e293b', marginBottom: '12px' }}>Entradas do Mês</h3>
            <div className="tui-stagger" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {entries.map(entry => (
                    <div key={entry.id} style={{
                        position: 'relative',
                        background: 'white',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        display: 'flex',
                        alignItems: 'stretch', // Ensure image strip stretches
                        minHeight: '70px'
                    }}>
                        {/* Left Side Receipt Image Strip */}
                        {entry.receipt_base64 && (
                            <div
                                style={{
                                    width: '60px',
                                    backgroundImage: `url(${entry.receipt_base64})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    borderTopLeftRadius: '12px',
                                    borderBottomLeftRadius: '12px',
                                    cursor: 'pointer',
                                    flexShrink: 0
                                }}
                                onClick={() => setSelectedReceipt(entry.receipt_base64!)}
                                title="Ver comprovante"
                            ></div>
                        )}

                        {/* Content */}
                        <div style={{
                            flex: 1,
                            padding: '12px 16px',
                            paddingLeft: entry.receipt_base64 ? '16px' : '16px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 600, color: '#1e293b', textTransform: 'uppercase', fontSize: '0.9rem' }}>{entry.description}</div>
                                <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '2px', textTransform: 'uppercase' }}>
                                    {new Date(entry.date).toLocaleDateString('pt-BR')} • {entry.type === 'PLANNED' ? 'Planejado' : 'Avulso'}
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ fontWeight: 700, color: '#16a34a', textTransform: 'uppercase', fontSize: '0.95rem' }}>
                                    + {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(entry.value)}
                                </span>
                            </div>
                        </div>

                        {/* Right Side Kebab Menu - Full Height */}
                        <div style={{ position: 'relative', width: '40px', display: 'flex' }}>
                            <button
                                onClick={(e) => toggleMenu(entry.id, e)}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    background: 'var(--tui-primary)', // Correct theme variable
                                    border: 'none',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    borderTopRightRadius: '12px',
                                    borderBottomRightRadius: '12px'
                                }}
                            >
                                <MoreVertical size={20} />
                            </button>

                            {/* Dropdown Menu */}
                            {activeMenuId === entry.id && (
                                <div style={{
                                    position: 'absolute',
                                    right: '100%', // Open to the left
                                    top: '10px',
                                    marginRight: '8px',
                                    background: 'white',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                                    border: '1px solid #e2e8f0',
                                    zIndex: 50,
                                    minWidth: '180px',
                                    overflow: 'hidden'
                                }}>
                                    {entry.receipt_base64 && (
                                        <button
                                            onClick={() => setSelectedReceipt(entry.receipt_base64!)}
                                            style={{
                                                width: '100%',
                                                textAlign: 'left',
                                                padding: '12px 16px',
                                                background: 'white',
                                                border: 'none',
                                                borderBottom: '1px solid #f1f5f9',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px',
                                                fontSize: '0.85rem',
                                                color: '#475569',
                                                textTransform: 'uppercase',
                                                fontWeight: 500
                                            }}
                                        >
                                            <FileText size={16} /> Ver Comprovante
                                        </button>
                                    )}
                                    <button
                                        onClick={() => setEditingEntry(entry)}
                                        style={{
                                            width: '100%',
                                            textAlign: 'left',
                                            padding: '12px 16px',
                                            background: 'white',
                                            border: 'none',
                                            borderBottom: '1px solid #f1f5f9',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            fontSize: '0.85rem',
                                            color: '#3b82f6',
                                            textTransform: 'uppercase',
                                            fontWeight: 500
                                        }}
                                    >
                                        <Edit size={16} /> Editar
                                    </button>
                                    <button
                                        onClick={() => handleDelete(entry.id)}
                                        style={{
                                            width: '100%',
                                            textAlign: 'left',
                                            padding: '12px 16px',
                                            background: 'white',
                                            border: 'none',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            fontSize: '0.85rem',
                                            color: '#ef4444',
                                            textTransform: 'uppercase',
                                            fontWeight: 500
                                        }}
                                    >
                                        <Trash size={16} /> Excluir
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {editingEntry && (
                <FinancialEntryModal
                    isOpen={!!editingEntry}
                    onClose={() => setEditingEntry(null)}
                    onSuccess={() => {
                        fetchEntries();
                        setEditingEntry(null);
                    }}
                    initialData={editingEntry}
                />
            )}  {/* Receipt Modal */}
            {selectedReceipt && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)',
                    zIndex: 10001,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '20px'
                }} onClick={() => setSelectedReceipt(null)}>
                    <div style={{ position: 'relative', maxWidth: '100%', maxHeight: '90%' }}>
                        <button
                            onClick={() => setSelectedReceipt(null)}
                            style={{
                                position: 'absolute',
                                top: '-40px',
                                right: 0,
                                background: 'none',
                                border: 'none',
                                color: 'white',
                                cursor: 'pointer'
                            }}
                        >
                            <X size={24} />
                        </button>
                        <img
                            src={selectedReceipt}
                            alt="Comprovante"
                            style={{
                                maxWidth: '100%',
                                maxHeight: '80vh',
                                borderRadius: '8px',
                                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
