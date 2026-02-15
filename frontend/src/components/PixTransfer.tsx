import React, { useState } from 'react';
import { Card, Grid, Button, Input } from './thayr-ui';
import { Send, DollarSign, FileText, AlertCircle, Search } from 'lucide-react';

interface PixTransferProps {
    onTransferSuccess: () => void;
    workerUrl: string;
}

export function PixTransfer({ onTransferSuccess, workerUrl }: PixTransferProps) {
    const [formData, setFormData] = useState({
        pixAddressKey: '',
        value: '',
        description: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info', text: string, detail?: string } | null>(null);

    const detectPixType = (key: string) => {
        const cleanKey = key.replace(/\s/g, '');
        if (cleanKey.includes('@')) return 'EMAIL';
        if (/^\d{11}$/.test(cleanKey)) return 'CPF';
        if (/^\d{14}$/.test(cleanKey)) return 'CNPJ';
        if (/^\+?\d{10,13}$/.test(cleanKey)) return 'PHONE';
        if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cleanKey)) return 'EVP';
        return 'EVP'; // Default to EVP if unknown
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.pixAddressKey || !formData.value) {
            setMessage({ type: 'error', text: 'Preencha todos os campos.' });
            return;
        }

        setLoading(true);
        setMessage(null);

        const type = detectPixType(formData.pixAddressKey);

        try {
            const res = await fetch(`${workerUrl} /api/pix / transfer`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    pixAddressKeyType: type,
                    value: parseFloat(formData.value)
                })
            });

            const data = await res.json();

            if (res.ok) {
                setMessage({ type: 'success', text: 'Transferência enviada com sucesso!' });
                setFormData({ pixAddressKey: '', value: '', description: '' });
                onTransferSuccess();
            } else {
                setMessage({ type: 'error', text: data.message || 'Erro ao realizar transferência.' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Erro de conexão com o servidor' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '0px' }}>
            <Grid columns={1} gap="24px">
                <Card style={{ padding: '24px', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
                    <div style={{ marginBottom: '24px' }}>
                        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '800', color: '#1e293b' }}>Enviar PIX</h2>
                        <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.9rem' }}>Realize transferências instantâneas via Chave PIX</p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.85rem', fontWeight: 'bold', color: '#475569' }}>
                                Chave PIX (CPF, Celular, E-mail ou Aleatória)
                            </label>
                            <div style={{ position: 'relative' }}>
                                <Input
                                    placeholder="Digite a chave PIX..."
                                    value={formData.pixAddressKey}
                                    onChange={(e) => {
                                        setFormData({ ...formData, pixAddressKey: e.target.value });
                                    }}
                                    style={{ paddingLeft: '40px' }}
                                    required
                                />
                                <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                            </div>
                        </div>

                        <Grid columns={2} gap="20px">
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.85rem', fontWeight: 'bold', color: '#475569' }}>
                                    Valor (R$)
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <Input
                                        type="number"
                                        step="0.01"
                                        placeholder="0,00"
                                        value={formData.value}
                                        onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                                        style={{ paddingLeft: '40px' }}
                                        required
                                    />
                                    <DollarSign size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.85rem', fontWeight: 'bold', color: '#475569' }}>
                                    Descrição (Opcional)
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <Input
                                        placeholder="Ex: Aluguel"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        style={{ paddingLeft: '40px' }}
                                    />
                                    <FileText size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                                </div>
                            </div>
                        </Grid>

                        {message && (
                            <div style={{
                                padding: '12px',
                                borderRadius: '10px',
                                background: message.type === 'success' ? '#ecfdf5' : (message.type === 'info' ? '#eff6ff' : '#fef2f2'),
                                color: message.type === 'success' ? '#065f46' : (message.type === 'info' ? '#1e40af' : '#991b1b'),
                                fontSize: '0.9rem',
                                fontWeight: 'bold',
                                textAlign: 'center',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    {message.type === 'error' && <AlertCircle size={16} />}
                                    {message.text}
                                </div>
                                {message.detail && (
                                    <pre style={{
                                        margin: '4px 0 0',
                                        fontSize: '0.7rem',
                                        background: 'rgba(0,0,0,0.05)',
                                        padding: '4px',
                                        borderRadius: '4px',
                                        width: '100%',
                                        overflowX: 'auto',
                                        fontWeight: 'normal',
                                        textAlign: 'left'
                                    }}>
                                        {message.detail}
                                    </pre>
                                )}
                            </div>
                        )}

                        <Button
                            variant="primary"
                            type="submit"
                            disabled={loading || !formData.pixAddressKey || !formData.value}
                            style={{
                                height: '50px',
                                marginTop: '10px',
                                borderRadius: '12px'
                            }}
                        >
                            {loading ? 'Processando...' : (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                    <Send size={18} />
                                    Enviar PIX
                                </div>
                            )}
                        </Button>
                    </form>
                </Card>
            </Grid>
        </div>
    );
}
