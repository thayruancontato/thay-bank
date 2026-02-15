import { PageContainer } from '../PageContainer';
import { PageTitle } from '../PageTitle';
import { Grid } from '../Grid';
import { MetricCard } from '../MetricCard';
import { Card } from '../Card';
import { Button } from '../Button';
import { Printer } from 'lucide-react';

export interface StatsTemplateProps {
    title: string;
    subtitle?: string;
    metrics: {
        title: string;
        value: string | number;
        subValue?: string;
        icon: any;
        color: string;
        gradient?: string;
        trend?: string;
        trendType?: 'up' | 'down';
    }[];
    charts?: {
        title: string;
        icon: any;
        content: React.ReactNode;
    }[];
    onPrint?: () => void;
    onPrintAll?: () => void;
    children?: React.ReactNode;
}

export function StatsTemplate({
    title,
    subtitle,
    metrics,
    charts,
    onPrint,
    onPrintAll,
    children
}: StatsTemplateProps) {
    return (
        <PageContainer style={{ background: 'var(--tui-bg-alt, #f8fafc)', minHeight: '100vh' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <PageTitle title={title} subtitle={subtitle} />
                <div style={{ display: 'flex', gap: '10px' }}>
                    {onPrint && (
                        <Button variant="secondary" icon={<Printer size={18} />} onClick={onPrint}>
                            Relatório
                        </Button>
                    )}
                    {onPrintAll && (
                        <Button variant="secondary" icon={<Printer size={18} />} onClick={onPrintAll}>
                            Imprimir Geral
                        </Button>
                    )}
                </div>
            </div>

            <Grid columns={(metrics.length > 4 ? 4 : metrics.length) as any} gap="24px" style={{ marginBottom: '32px' }}>
                {metrics.map((metric, idx) => (
                    <MetricCard
                        key={idx}
                        title={metric.title}
                        value={metric.value}
                        subtitle={metric.subValue}
                        icon={metric.icon ? <metric.icon size={22} /> : undefined}
                        variant={metric.color as any}
                    />
                ))}
            </Grid>

            {charts && (
                <Grid columns={(charts.length > 1 ? 2 : 1) as any} gap="24px" style={{ marginBottom: '32px' }}>
                    {charts.map((chart, idx) => (
                        <Card key={idx} style={{ padding: '24px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                                <chart.icon size={22} color="var(--tui-primary, #c32228)" />
                                <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '900', color: 'var(--tui-text, #1e293b)' }}>
                                    {chart.title}
                                </h3>
                            </div>
                            {chart.content}
                        </Card>
                    ))}
                </Grid>
            )}

            {children}
        </PageContainer>
    );
}
