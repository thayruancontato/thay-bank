import { useState, useEffect } from 'react';
import { Card, MetricCard, PlanningItem } from './thayr-ui';
import { Plus, Loader2, ArrowUpCircle, ArrowDownCircle, Wallet } from 'lucide-react';

const WORKER_URL = 'https://backend.thayrufino2.workers.dev';

interface FixedExpense {
    id: string;
    description: string;
    value: number;
}

interface IncomeType {
    id: string;
    name: string;
}

interface PlannedIncome {
    id: string;
    description: string;
    value: number;
    is_recurring: number; // 0 or 1
    type_id: string;
    type_name?: string;
}

export function PlanningTab() {
    const [expenses, setExpenses] = useState<FixedExpense[]>([]);
    const [plannedIncomes, setPlannedIncomes] = useState<PlannedIncome[]>([]);
    const [types, setTypes] = useState<IncomeType[]>([]);
    const [balance, setBalance] = useState<number>(0);
    const [loading, setLoading] = useState(true);

    // Expense Form State
    const [expenseDesc, setExpenseDesc] = useState('');
    const [expenseValue, setExpenseValue] = useState('');
    const [addingExpense, setAddingExpense] = useState(false);

    // Income Form State
    const [incomeDesc, setIncomeDesc] = useState('');
    const [incomeValue, setIncomeValue] = useState('');
    const [incomeType, setIncomeType] = useState('');
    const [incomeRecurring, setIncomeRecurring] = useState(false);
    const [addingIncome, setAddingIncome] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [expRes, incRes, typeRes, balRes] = await Promise.all([
                fetch(`${WORKER_URL}/api/finance/planning`),
                fetch(`${WORKER_URL}/api/finance/planned-income`),
                fetch(`${WORKER_URL}/api/finance/types`),
                fetch(`${WORKER_URL}/api/balance`)
            ]);

            if (expRes.ok) setExpenses(await expRes.json());
            if (incRes.ok) setPlannedIncomes(await incRes.json());
            if (typeRes.ok) setTypes(await typeRes.json());
            if (balRes.ok) {
                const data = await balRes.json();
                setBalance(data.balance || 0);
            }
        } catch (error) {
            console.error("Failed to fetch planning data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();

        const handleRefresh = () => fetchData();
        window.addEventListener('refresh-income-list', handleRefresh);
        window.addEventListener('income-updated', handleRefresh);

        return () => {
            window.removeEventListener('refresh-income-list', handleRefresh);
            window.removeEventListener('income-updated', handleRefresh);
        };
    }, []);

    const handleAddExpense = async () => {
        if (!expenseDesc || !expenseValue) return;
        setAddingExpense(true);
        try {
            const res = await fetch(`${WORKER_URL}/api/finance/planning`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ description: expenseDesc, value: parseFloat(expenseValue) })
            });
            if (res.ok) {
                setExpenseDesc('');
                setExpenseValue('');
                fetchData();
            }
        } catch (e) {
            console.error("Error adding expense", e);
        } finally {
            setAddingExpense(false);
        }
    };

    const handleAddIncome = async () => {
        if (!incomeDesc || !incomeValue) return;
        setAddingIncome(true);
        try {
            const res = await fetch(`${WORKER_URL}/api/finance/planned-income`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    description: incomeDesc,
                    value: parseFloat(incomeValue),
                    is_recurring: incomeRecurring,
                    type_id: incomeType
                })
            });
            if (res.ok) {
                setIncomeDesc('');
                setIncomeValue('');
                setIncomeType('');
                setIncomeRecurring(false);
                fetchData();
            }
        } catch (e) {
            console.error("Error adding income", e);
        } finally {
            setAddingIncome(false);
        }
    };

    const handleToggleStatus = async (id: string, currentStatus: string, type: 'income' | 'expense') => {
        const newStatus = currentStatus === 'PENDING' ? (type === 'income' ? 'RECEIVED' : 'PAID') : 'PENDING';
        const endpoint = type === 'income' ? 'planned-income' : 'planning';

        try {
            const res = await fetch(`${WORKER_URL}/api/finance/${endpoint}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, status: newStatus })
            });

            if (res.ok) {
                fetchData();
                // Refresh summary on other pages too
                window.dispatchEvent(new Event('refresh-income-list'));
                window.dispatchEvent(new Event('income-updated'));
            }
        } catch (error) {
            console.error(`Error toggling status for ${type}`, error);
        }
    };

    const handleDeleteExpense = async (id: string) => {
        if (!confirm('Remover este gasto?')) return;
        await fetch(`${WORKER_URL}/api/finance/planning?id=${id}`, { method: 'DELETE' });
        fetchData();
    };

    const handleDeleteIncome = async (id: string) => {
        if (!confirm('Remover este recebimento?')) return;
        await fetch(`${WORKER_URL}/api/finance/planned-income?id=${id}`, { method: 'DELETE' });
        fetchData();
    };

    const totalExpenses = expenses
        .filter(e => !(e as any).status || (e as any).status === 'PENDING')
        .reduce((acc, curr) => acc + curr.value, 0);

    const totalPlannedIncome = plannedIncomes
        .filter(i => !(i as any).status || (i as any).status === 'PENDING')
        .reduce((acc, curr) => acc + curr.value, 0);



    const formatCurrency = (val: number) =>
        new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

    const totalFixedExpenses = expenses.reduce((acc, curr) => acc + curr.value, 0);
    const balanceForecast = balance + totalPlannedIncome - totalExpenses;
    const coveragePercentage = totalFixedExpenses > 0 ? Math.round((balance / totalFixedExpenses) * 100) : 0;

    return (
        <div style={{ paddingBottom: '80px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

            {/* Summary Section */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                <MetricCard
                    title="Saldo & Previsão"
                    value={formatCurrency(balance)}
                    subtitle={`Cobre ${coveragePercentage}% das contas | Previsto: ${formatCurrency(balanceForecast)}`}
                    icon={<Wallet size={24} color="var(--tui-primary)" />}
                    variant="primary"
                />
                <MetricCard
                    title="A Receber"
                    value={formatCurrency(totalPlannedIncome)}
                    icon={<ArrowUpCircle size={24} color="#16a34a" />}
                    variant="success"
                />
                <MetricCard
                    title="A Pagar"
                    value={formatCurrency(totalExpenses)}
                    icon={<ArrowDownCircle size={24} color="#dc2626" />}
                    variant="danger"
                />
            </div>

            {/* A Receber Section */}
            <div>
                <h3 style={{ fontSize: '1.1rem', color: '#1e293b', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ArrowUpCircle size={20} color="#16a34a" /> A Receber
                </h3>
                <Card style={{ marginBottom: '10px' }}>
                    <div className="add-form">
                        <input
                            type="text"
                            placeholder="Descrição"
                            value={incomeDesc}
                            onChange={e => setIncomeDesc(e.target.value)}
                            className="form-input desc"
                        />
                        <div className="form-row">
                            <input
                                type="number"
                                placeholder="Valor"
                                value={incomeValue}
                                onChange={e => setIncomeValue(e.target.value)}
                                className="form-input val"
                            />
                            <select
                                value={incomeType}
                                onChange={e => setIncomeType(e.target.value)}
                                className="form-input"
                                style={{ minWidth: '100px' }}
                            >
                                <option value="">Tipo</option>
                                {types.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                            </select>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '5px' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#64748b', cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={incomeRecurring}
                                    onChange={e => setIncomeRecurring(e.target.checked)}
                                />
                                Recorrente
                            </label>
                            <button
                                onClick={handleAddIncome}
                                disabled={addingIncome || !incomeDesc || !incomeValue}
                                className="add-btn"
                            >
                                {addingIncome ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />} Adicionar
                            </button>
                        </div>
                    </div>
                </Card>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                    {plannedIncomes.map(inc => (
                        <PlanningItem
                            key={inc.id}
                            id={inc.id}
                            description={inc.description}
                            value={inc.value}
                            type="income"
                            status={(inc as any).status}
                            isRecurring={inc.is_recurring === 1}
                            category={inc.type_name}
                            onDelete={handleDeleteIncome}
                            onToggleStatus={(id, status) => handleToggleStatus(id, status, 'income')}
                        />
                    ))}
                    {plannedIncomes.length === 0 && !loading && <div className="empty-state">Nenhum recebimento planejado.</div>}
                </div>
            </div>

            {/* A Pagar Section */}
            <div>
                <h3 style={{ fontSize: '1.1rem', color: '#1e293b', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ArrowDownCircle size={20} color="#ef4444" /> Gastos Fixos
                </h3>
                <Card style={{ marginBottom: '10px' }}>
                    <div className="add-form">
                        <input
                            type="text"
                            placeholder="Descrição"
                            value={expenseDesc}
                            onChange={e => setExpenseDesc(e.target.value)}
                            className="form-input desc"
                        />
                        <div className="form-row">
                            <input
                                type="number"
                                placeholder="Valor"
                                value={expenseValue}
                                onChange={e => setExpenseValue(e.target.value)}
                                className="form-input val"
                            />
                            <button
                                onClick={handleAddExpense}
                                disabled={addingExpense || !expenseDesc || !expenseValue}
                                className="add-btn"
                                style={{ background: '#ef4444' }}
                            >
                                {addingExpense ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />} Adicionar
                            </button>
                        </div>
                    </div>
                </Card>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                    {expenses.map(exp => (
                        <PlanningItem
                            key={exp.id}
                            id={exp.id}
                            description={exp.description}
                            value={exp.value}
                            type="expense"
                            status={(exp as any).status}
                            onDelete={handleDeleteExpense}
                            onToggleStatus={(id, status) => handleToggleStatus(id, status, 'expense')}
                        />
                    ))}
                    {expenses.length === 0 && !loading && <div className="empty-state">Nenhum gasto fixo cadastrado.</div>}
                </div>
            </div>

            <style>{`
                .animate-spin { animation: spin 1s linear infinite; }
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                
                .add-form { display: flex; flex-direction: column; gap: 10px; }
                .form-row { display: flex; gap: 10px; }
                .form-input { padding: 10px; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 0.9rem; outline: none; transition: border-color 0.2s; }
                .form-input:focus { border-color: var(--tui-primary); }
                .form-input.desc { width: 100%; box-sizing: border-box; }
                .form-input.val { flex: 1; }
                
                .add-btn {
                    background: #16a34a; color: white; border: none; border-radius: 8px;
                    padding: 0 16px; cursor: pointer; display: flex; alignItems: center; gap: 6px;
                    font-weight: 500; height: 40px; justify-content: center;
                }
                .add-btn:disabled { opacity: 0.7; cursor: not-allowed; }
                
                .delete-btn { background: none; border: none; color: #94a3b8; cursor: pointer; padding: 4px; }
                .delete-btn:hover { color: #ef4444; }

                .empty-state { text-align: center; color: #94a3b8; padding: 20px; font-size: 0.9rem; }
            `}</style>
        </div>
    );
}
