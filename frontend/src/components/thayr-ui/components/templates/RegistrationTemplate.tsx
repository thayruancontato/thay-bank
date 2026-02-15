import React from 'react';
import { PageContainer } from '../PageContainer';
import { Button } from '../Button';
import { Card } from '../Card';
import { Save, Plus, Trash2 } from 'lucide-react';

export interface RegistrationSection {
    title: string;
    icon: any;
    content: React.ReactNode;
}

export interface RegistrationTemplateProps {
    title: string;
    description?: string;
    sections: RegistrationSection[];
    onSubmit: (e: React.FormEvent) => void;
    onSaveDraft?: () => void;
    saveButtonText?: string;
    isSubmitting?: boolean;
    sidebar?: React.ReactNode;
}

export function RegistrationTemplate({
    title,
    description,
    sections,
    onSubmit,
    onSaveDraft,
    saveButtonText = 'FINALIZAR CADASTRO',
    isSubmitting = false,
    sidebar
}: RegistrationTemplateProps) {
    return (
        <PageContainer style={{ background: 'var(--tui-bg-alt, #f8fafc)', minHeight: '100vh', paddingBottom: '100px' }}>
            <header style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', color: 'var(--tui-primary, #c32228)', fontWeight: '800', margin: 0 }}>
                        {title}
                    </h1>
                    {description && <p style={{ color: 'var(--tui-text-muted, #666)' }}>{description}</p>}
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    {onSaveDraft && (
                        <Button variant="secondary" onClick={onSaveDraft}>
                            Salvar Rascunho
                        </Button>
                    )}
                    <Button
                        type="submit"
                        form="registration-form"
                        variant="primary"
                        loading={isSubmitting}
                        icon={<Save size={20} />}
                        style={{ boxShadow: '0 4px 10px rgba(195, 34, 40, 0.3)' }}
                    >
                        {saveButtonText}
                    </Button>
                </div>
            </header>

            <form id="registration-form" onSubmit={onSubmit} style={{
                display: 'grid',
                gridTemplateColumns: sidebar ? '1fr 350px' : '1fr',
                gap: '25px'
            }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                    {sections.map((section, idx) => (
                        <Card key={idx} style={{ padding: 0, overflow: 'hidden' }}>
                            <div style={{
                                background: '#fdfdfd',
                                padding: '12px 20px',
                                borderBottom: '1px solid var(--tui-border, #eee)',
                                fontWeight: '800',
                                color: '#444',
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px'
                            }}>
                                <section.icon size={18} />
                                {section.title.toUpperCase()}
                            </div>
                            <div style={{ padding: '20px' }}>
                                {section.content}
                            </div>
                        </Card>
                    ))}
                </div>

                {sidebar && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                        {sidebar}
                    </div>
                )}
            </form>

            <style>
                {`
                    @media (max-width: 1024px) {
                        #registration-form {
                            grid-template-columns: 1fr !important;
                        }
                    }
                    @media (max-width: 600px) {
                        header {
                            flex-direction: column;
                            align-items: flex-start;
                            gap: 15px;
                        }
                    }
                `}
            </style>
        </PageContainer>
    );
}

export function RegistrationRepeater({
    title,
    items,
    onAdd,
    onRemove,
    renderItem,
    addButtonText = 'Adicionar'
}: {
    title: string;
    items: any[];
    onAdd: () => void;
    onRemove: (idx: number) => void;
    renderItem: (item: any, idx: number) => React.ReactNode;
    addButtonText?: string;
}) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1rem', color: 'var(--tui-text, #1e293b)' }}>{title} ({items.length})</h3>
                <Button variant="secondary" size="sm" onClick={onAdd} icon={<Plus size={16} />}>
                    {addButtonText}
                </Button>
            </div>
            {items.map((item, idx) => (
                <div key={idx} style={{
                    border: '1px solid var(--tui-border, #eee)',
                    borderRadius: '10px',
                    padding: '20px',
                    background: '#fff',
                    position: 'relative'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                        <span style={{ fontWeight: 'bold', color: 'var(--tui-primary, #c32228)' }}>ITEM {idx + 1}</span>
                        {items.length > 1 && (
                            <button type="button" onClick={() => onRemove(idx)} style={{ color: '#ff4d4f', border: 'none', background: 'none', cursor: 'pointer' }}>
                                <Trash2 size={18} />
                            </button>
                        )}
                    </div>
                    {renderItem(item, idx)}
                </div>
            ))}
        </div>
    );
}
