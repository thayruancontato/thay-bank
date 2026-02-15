import { useEffect, useState } from 'react';
import { Grid, MetricCard, Spinner, TabNav } from './thayr-ui';
import { TotalIncomeCard } from './TotalIncomeCard';
import { TotalExpenseCard } from './TotalExpenseCard';
import { PlanningTab } from './PlanningTab';
import { TypesTab } from './TypesTab';
import { TrendingUp, TrendingDown, LayoutDashboard, Calculator, Tag, Sparkles } from 'lucide-react';
import { FinancialEntryModal } from './FinancialEntryModal';
import { IncomeList } from './IncomeList';
import { ExpenseList } from './ExpenseList';
import { Plus } from 'lucide-react';
import { HomeGrokInsight } from './HomeGrokInsight';

const WORKER_URL = 'https://backend.thayrufino2.workers.dev';

export function FinancialPage() {
    const [loading, setLoading] = useState(true);
    const [receivables, setReceivables] = useState<number | null>(null);
    const [payables, setPayables] = useState<number | null>(null);
    const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'planning', 'types', 'ai'
    const [isIncomeModalOpen, setIsIncomeModalOpen] = useState(false);

    const fetchSummary = async () => {
        try {
            const res = await fetch(`${WORKER_URL}/api/finance/summary`);
            const data = await res.json();
            setReceivables(data.receivables);
            setPayables(data.payables);
        } catch (error) {
            console.error('Failed to fetch summary', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSummary();
    }, []);

    // Function to refresh data after adding income or expense
    const handleEntryAdded = () => {
        fetchSummary();

        // Dispatch events to refresh lists
        window.dispatchEvent(new Event('refresh-income-list'));
        window.dispatchEvent(new Event('refresh-expense-list'));
        window.dispatchEvent(new Event('income-updated')); // For PlanningTab
    };

    if (loading) {
        return (
            <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Spinner size="lg" color="var(--tui-primary)" />
            </div>
        );
    }

    return (
        <div style={{ padding: '0 0 140px 0', maxWidth: '1200px', margin: '0 auto' }}>

            {/* Header / Title */}
            <div style={{ padding: '20px 20px 0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 style={{ margin: 0, fontSize: '1.5rem', color: '#1e293b' }}>Financeiro</h1>
            </div>

            <FinancialEntryModal
                isOpen={isIncomeModalOpen}
                onClose={() => setIsIncomeModalOpen(false)}
                onSuccess={handleEntryAdded}
            />

            {/* Custom Tab Navigation - Fixed at bottom on mobile */}
            <TabNav
                activeTab={activeTab}
                onChange={setActiveTab}
                tabs={[
                    { id: 'overview', label: 'Visão Geral', icon: <LayoutDashboard size={18} /> },
                    { id: 'planning', label: 'Planejamento', icon: <Calculator size={18} /> },
                    { id: 'types', label: 'Tipos', icon: <Tag size={18} /> },
                    { id: 'ai', label: 'IA', icon: <Sparkles size={18} /> }
                ]}
            />

            {/* Tab Content */}
            <div style={{ padding: '20px' }}>
                {activeTab === 'overview' && (
                    <>
                        {/* Grok moved to IA tab */}

                        <Grid columns={1} gap="20px">
                            {/* Summary Metrics */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
                                <MetricCard
                                    title="A Receber"
                                    value={receivables !== null && receivables !== undefined ? `R$ ${receivables.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : '...'}
                                    icon={<TrendingUp size={24} color="#16a34a" />}
                                    trend={{ value: 0, isUp: true }}
                                    variant="success"
                                    size="sm"
                                />
                                <MetricCard
                                    title="A Pagar"
                                    value={payables !== null && payables !== undefined ? `R$ ${payables.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : '...'}
                                    icon={<TrendingDown size={24} color="#dc2626" />}
                                    trend={{ value: 0, isUp: false }}
                                    variant="danger"
                                    size="sm"
                                />
                            </div>

                            {/* Income & Expense Cards with Date Selectors */}
                            <TotalIncomeCard />
                            <TotalExpenseCard />
                        </Grid>

                        <div style={{ marginTop: '20px' }}>
                            <IncomeList />
                            <ExpenseList />
                        </div>
                    </>
                )}

                {activeTab === 'planning' && <PlanningTab />}

                {activeTab === 'types' && <TypesTab />}

                {activeTab === 'ai' && <HomeGrokInsight />}
            </div>

            {/* Floating Action Button for New Entry */}
            <button
                onClick={() => setIsIncomeModalOpen(true)}
                style={{
                    position: 'fixed',
                    bottom: '140px', // Higher to avoid overlapping tabs
                    right: '24px',
                    width: '56px',
                    height: '56px',
                    borderRadius: '28px',
                    background: 'var(--tui-primary)',
                    color: 'white',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                    cursor: 'pointer',
                    zIndex: 1000,
                    transition: 'transform 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
                <Plus size={28} />
            </button>
        </div>
    );
}
