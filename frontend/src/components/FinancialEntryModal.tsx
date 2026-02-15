import { useState, useEffect } from 'react';
import { Modal, Button, Input } from './thayr-ui';
import { Check, Calendar, ArrowRight, Wallet, AlertCircle, Upload, PlusCircle, MinusCircle } from 'lucide-react';

const WORKER_URL = 'https://backend.thayrufino2.workers.dev';

interface PlannedItem {
    id: string;
    description: string;
    value: number;
    type_name?: string;
}

interface FinancialEntryModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    initialData?: any;
}

type EntryMainType = 'INCOME' | 'EXPENSE' | null;
type EntryMethod = 'PLANNED' | 'EXTRA' | null;

export function FinancialEntryModal({ isOpen, onClose, onSuccess, initialData }: FinancialEntryModalProps) {
    const [step, setStep] = useState(1);
    const [mainType, setMainType] = useState<EntryMainType>(null);
    const [method, setMethod] = useState<EntryMethod>(null);
    const [loading, setLoading] = useState(false);

    // Data
    const [plannedItems, setPlannedItems] = useState<PlannedItem[]>([]);

    // Form
    const [selectedPlannedId, setSelectedPlannedId] = useState('');
    const [description, setDescription] = useState('');
    const [value, setValue] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [receiptBase64, setReceiptBase64] = useState<string | null>(null);

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                // Edit Mode (Currently only for Income in existing logic, but we design for both)
                setStep(3);
                // initialData.type is 'PLANNED' or 'EXTRA'
                // We need to know if it's income or expense. 
                // In this app, history entries are separated by endpoints.
                // Assuming edit passed here is for INCOME for now (legacy compatibility), or we check props.
                setMainType(initialData.mainType || 'INCOME');
                setMethod(initialData.type);
                setSelectedPlannedId(initialData.planned_income_id || initialData.fixed_expense_id || '');
                setDescription(initialData.description);
                setValue(initialData.value.toString());
                setDate(initialData.date);
                setReceiptBase64(initialData.receipt_base64 || null);
            } else {
                // New Entry Mode
                setStep(1);
                setMainType(null);
                setMethod(null);
                setSelectedPlannedId('');
                setDescription('');
                setValue('');
                setDate(new Date().toISOString().split('T')[0]);
                setReceiptBase64(null);
            }
            setLoading(false);
        }
    }, [isOpen, initialData]);

    useEffect(() => {
        if (mainType && method === 'PLANNED' && step === 3) {
            fetchPlannedItems();
        }
    }, [mainType, method, step]);

    const fetchPlannedItems = async () => {
        setLoading(true);
        try {
            const currentMonth = date.substring(0, 7); // YYYY-MM

            if (mainType === 'INCOME') {
                const [plannedRes, historyRes] = await Promise.all([
                    fetch(`${WORKER_URL}/api/finance/planned-income`),
                    fetch(`${WORKER_URL}/api/finance/entry?month=${currentMonth}`)
                ]);

                if (plannedRes.ok && historyRes.ok) {
                    const allPlanned: PlannedItem[] = await plannedRes.json();
                    const history: any[] = await historyRes.json();
                    const alreadyReceivedIds = new Set(history.map((h: any) => h.planned_income_id).filter(Boolean));
                    const available = allPlanned.filter(p => !alreadyReceivedIds.has(p.id) || (initialData && initialData.planned_income_id === p.id));
                    setPlannedItems(available);
                }
            } else {
                // EXPENSE
                const [fixedRes, historyRes] = await Promise.all([
                    fetch(`${WORKER_URL}/api/finance/planning`), // Fixed expenses endpoint
                    fetch(`${WORKER_URL}/api/finance/expense-entry?month=${currentMonth}`)
                ]);

                if (fixedRes.ok && historyRes.ok) {
                    const allFixed: PlannedItem[] = await fixedRes.json();
                    const history: any[] = await historyRes.json();
                    const alreadyPaidIds = new Set(history.map((h: any) => h.fixed_expense_id).filter(Boolean));
                    const available = allFixed.filter(p => !alreadyPaidIds.has(p.id) || (initialData && initialData.fixed_expense_id === p.id));
                    setPlannedItems(available);
                }
            }
        } catch (error) {
            console.error("Failed to fetch planned items", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSelectMainType = (type: EntryMainType) => {
        setMainType(type);
        setStep(2);
    };

    const handleSelectMethod = (selectedMethod: EntryMethod) => {
        setMethod(selectedMethod);
        setStep(3);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setReceiptBase64(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            let finalDesc = description;
            let finalValue = parseFloat(value);
            let linkedID = null;

            if (method === 'PLANNED') {
                const item = plannedItems.find(p => p.id === selectedPlannedId);
                if (!item && initialData && (initialData.planned_income_id === selectedPlannedId || initialData.fixed_expense_id === selectedPlannedId)) {
                    linkedID = selectedPlannedId;
                } else if (item) {
                    finalDesc = item.description;
                    finalValue = item.value;
                    linkedID = item.id;
                } else {
                    return;
                }
            }

            const payload: any = {
                id: initialData?.id,
                type: method,
                date,
                description: finalDesc,
                value: finalValue,
                receipt_base64: receiptBase64
            };

            if (mainType === 'INCOME') {
                payload.planned_income_id = linkedID;
            } else {
                payload.fixed_expense_id = linkedID;
            }

            const endpoint = mainType === 'INCOME' ? '/api/finance/entry' : '/api/finance/expense-entry';
            const url = `${WORKER_URL}${endpoint}`;
            const methodKey = initialData ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method: methodKey,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                onSuccess();
                onClose();
            } else {
                alert(`Erro ao salvar ${mainType === 'INCOME' ? 'entrada' : 'despesa'}.`);
            }
        } catch (error) {
            console.error(error);
            alert('Erro de conexão.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={initialData ? "Editar Registro" : "Novo Registro Financeiro"} size="md">

            {/* Step 1: Main Type (Income vs Expense) */}
            {step === 1 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <p style={{ color: '#64748b', marginBottom: '10px' }}>O que você deseja registrar?</p>

                    <button className="method-btn" onClick={() => handleSelectMainType('INCOME')}>
                        <div className="icon start" style={{ background: '#ecfdf5' }}><PlusCircle size={24} color="#16a34a" /></div>
                        <div className="content">
                            <strong>Receita</strong>
                            <span>Entrada de dinheiro (Salário, Vendas, etc)</span>
                        </div>
                        <ArrowRight size={20} className="arrow" />
                    </button>

                    <button className="method-btn" onClick={() => handleSelectMainType('EXPENSE')}>
                        <div className="icon start" style={{ background: '#fef2f2' }}><MinusCircle size={24} color="#dc2626" /></div>
                        <div className="content">
                            <strong>Despesa</strong>
                            <span>Saída de dinheiro (Aluguel, Luz, Compras, etc)</span>
                        </div>
                        <ArrowRight size={20} className="arrow" />
                    </button>
                </div>
            )}

            {/* Step 2: Method (Planned vs Extra) */}
            {step === 2 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <p style={{ color: '#64748b', marginBottom: '10px' }}>
                        Esta {mainType === 'INCOME' ? 'receita' : 'despesa'} foi planejada?
                    </p>

                    <button className="method-btn" onClick={() => handleSelectMethod('PLANNED')}>
                        <div className="icon start"><Check size={24} color="#16a34a" /></div>
                        <div className="content">
                            <strong>{mainType === 'INCOME' ? 'Recebimento Planejado' : 'Pagamento Planejado'}</strong>
                            <span>Item já cadastrado no planejamento</span>
                        </div>
                        <ArrowRight size={20} className="arrow" />
                    </button>

                    <button className="method-btn" onClick={() => handleSelectMethod('EXTRA')}>
                        <div className="icon start"><Wallet size={24} color="#3b82f6" /></div>
                        <div className="content">
                            <strong>{mainType === 'INCOME' ? 'Receita Avulsa' : 'Gasto Avulso'}</strong>
                            <span>Movimentação extra ou não planejada</span>
                        </div>
                        <ArrowRight size={20} className="arrow" />
                    </button>

                    <Button variant="ghost" onClick={() => setStep(1)} style={{ marginTop: '10px' }}>Voltar</Button>
                </div>
            )}

            {/* Step 3: Details */}
            {step === 3 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    {/* Date Selection */}
                    <div>
                        <label className="label">Data de {mainType === 'INCOME' ? 'Recebimento' : 'Pagamento'}</label>
                        <div className="date-input-wrapper">
                            <Calendar size={18} color="#64748b" />
                            <input
                                type="date"
                                value={date}
                                onChange={e => setDate(e.target.value)}
                                className="date-input"
                            />
                        </div>
                    </div>

                    {method === 'PLANNED' && (
                        <>
                            {loading ? <div style={{ padding: '20px', textAlign: 'center' }}>Carregando...</div> : (
                                <div>
                                    <label className="label">Item do Planejamento</label>
                                    <select
                                        className="select-input"
                                        value={selectedPlannedId}
                                        onChange={e => setSelectedPlannedId(e.target.value)}
                                    >
                                        <option value="">Selecione um item...</option>
                                        {plannedItems.map(item => (
                                            <option key={item.id} value={item.id}>
                                                {item.description} - {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.value)}
                                            </option>
                                        ))}
                                    </select>
                                    {plannedItems.length === 0 && (
                                        <p style={{ fontSize: '0.85rem', color: '#f59e0b', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                            <AlertCircle size={14} /> Nenhum item pendente para este mês.
                                        </p>
                                    )}
                                </div>
                            )}
                        </>
                    )}

                    {method === 'EXTRA' && (
                        <>
                            <div>
                                <label className="label">Descrição</label>
                                <Input
                                    placeholder="Ex: Supermercado, Bônus, etc"
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="label">Valor (R$)</label>
                                <Input
                                    type="number"
                                    placeholder="0,00"
                                    value={value}
                                    onChange={e => setValue(e.target.value)}
                                />
                            </div>
                        </>
                    )}

                    {/* Receipt Upload */}
                    <div>
                        <label className="label">Comprovante (Opcional)</label>
                        <div className="file-input-wrapper">
                            <input
                                type="file"
                                id="receipt-upload"
                                accept="image/*"
                                onChange={handleFileChange}
                                style={{ display: 'none' }}
                            />
                            <label htmlFor="receipt-upload" className="file-label">
                                <Upload size={18} />
                                {receiptBase64 ? 'Comprovante Selecionado' : 'Anexar Imagem'}
                            </label>
                        </div>
                        {receiptBase64 && (
                            <div style={{ marginTop: '10px', width: '60px', height: '60px', borderRadius: '8px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                                <img src={receiptBase64} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                        <Button variant="ghost" onClick={() => setStep(2)} style={{ flex: 1 }}>Voltar</Button>
                        <Button
                            variant="primary"
                            style={{ flex: 2, background: mainType === 'EXPENSE' ? '#dc2626' : undefined }}
                            onClick={handleSubmit}
                            disabled={loading || (method === 'PLANNED' && !selectedPlannedId) || (method === 'EXTRA' && (!description || !value))}
                        >
                            {loading ? 'Salvando...' : `Confirmar ${mainType === 'INCOME' ? 'Entrada' : 'Saída'}`}
                        </Button>
                    </div>
                </div>
            )}

            <style>{`
                .method-btn {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    width: 100%;
                    padding: 16px;
                    border: 1px solid #e2e8f0;
                    border-radius: 12px;
                    background: white;
                    cursor: pointer;
                    transition: all 0.2s;
                    text-align: left;
                }
                .method-btn:hover {
                    border-color: var(--tui-primary);
                    background: #f8fafc;
                    transform: translateY(-2px);
                    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
                }
                .method-btn .icon {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #f1f5f9;
                }
                .method-btn .content {
                    flex: 1;
                }
                .method-btn .content strong {
                    display: block;
                    color: #1e293b;
                    font-size: 1rem;
                    margin-bottom: 2px;
                }
                .method-btn .content span {
                    display: block;
                    color: #64748b;
                    font-size: 0.85rem;
                }
                .method-btn .arrow {
                    color: #cbd5e1;
                    transition: transform 0.2s;
                }
                .method-btn:hover .arrow {
                    color: var(--tui-primary);
                    transform: translateX(4px);
                }

                .label {
                    display: block;
                    font-size: 0.9rem;
                    color: #475569;
                    font-weight: 500;
                    margin-bottom: 6px;
                }
                .date-input-wrapper {
                    display: flex;
                    align-items: center;
                    border: 1px solid #e2e8f0;
                    padding: 10px 12px;
                    border-radius: 8px;
                    gap: 10px;
                }
                .date-input {
                    border: none;
                    outline: none;
                    width: 100%;
                    font-family: inherit;
                    color: #1e293b;
                }
                .select-input {
                    width: 100%;
                    padding: 10px;
                    border-radius: 8px;
                    border: 1px solid #e2e8f0;
                    outline: none;
                    font-size: 0.95rem;
                    background: white;
                }
                .select-input:focus {
                    border-color: var(--tui-primary);
                    box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.1);
                }
                .file-label {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px 16px;
                    border: 1px dashed #cbd5e1;
                    border-radius: 8px;
                    color: #64748b;
                    cursor: pointer;
                    transition: all 0.2s;
                    background: #f8fafc;
                    justify-content: center;
                }
                .file-label:hover {
                    border-color: var(--tui-primary);
                    color: var(--tui-primary);
                    background: #eff6ff;
                }
            `}</style>
        </Modal>
    );
}
