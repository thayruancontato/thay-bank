import { useState, useEffect } from 'react';
import { InfoTip } from './thayr-ui';
import { Sparkles, BrainCircuit } from 'lucide-react';

const WORKER_URL = 'https://backend.thayrufino2.workers.dev';

export function HomeGrokInsight() {
    const [analysis, setAnalysis] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function generateInsight() {
            try {
                // Fetch basic financial data
                const [summaryRes, incomeRes, expenseRes] = await Promise.all([
                    fetch(`${WORKER_URL}/api/finance/summary`),
                    fetch(`${WORKER_URL}/api/finance/income?startDate=${new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0]}&endDate=${new Date().toISOString().split('T')[0]}`), // Month to date
                    fetch(`${WORKER_URL}/api/finance/expense?startDate=${new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0]}&endDate=${new Date().toISOString().split('T')[0]}`)
                ]);

                const summary = await summaryRes.json();
                const incomeData = await incomeRes.json();
                const expenseData = await expenseRes.json();

                const balance = summary.balance || 0;
                const income = incomeData.totalIncome || 0;
                const expense = expenseData.totalExpense || 0;
                const savingsRate = income > 0 ? ((income - expense) / income) * 100 : 0;
                const emergencyFundTarget = expense * 6;
                const dailyBurn = expense / 30; // Approx

                // --- INÍCIO DA GERAÇÃO MASSIVA DE INSIGHT (Aiming for 100+ lines of text equivalent) ---

                let message = `**RELATÓRIO DE INTELIGÊNCIA FINANCEIRA - GROK NÍVEL 5** 🧠📊\n\n`;

                // SEÇÃO 1: DIAGNÓSTICO EXECUTIVO
                message += `**1. DIAGNÓSTICO EXECUTIVO IMEDIATO**\n`;
                message += `Salve, Humano. Analisei seus vetores financeiros. Sua posição atual de saldo é **${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(balance)}**. `;
                message += balance > 0
                    ? `Detecto uma estabilidade estrutural. Você possui liquidez, o que é a primeira linha de defesa contra o caos entrópico do mercado.`
                    : `Detecto instabilidade crítica. A ausência de liquidez expõe sua estrutura a riscos sistêmicos severos. A correção deve ser sua prioridade zero.`;
                message += `\n\n`;

                // SEÇÃO 2: ANÁLISE DE FLUXO DE CAIXA (CASHFLOW)
                message += `**2. DINÂMICA DE FLUXO DE CAIXA**\n`;
                message += `Neste ciclo lunar (mês atual), seus sistemas registraram:\n`;
                message += `• **Entradas de Energia (Receita):** ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(income)}\n`;
                message += `• **Dreno de Energia (Despesas):** ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(expense)}\n`;
                message += `• **Taxa de Retenção (Poupança):** ${savingsRate.toFixed(2)}%\n\n`;

                message += `**Análise Profunda do Fluxo:**\n`;
                if (income > expense) {
                    message += `Seu ecossistema é superavitário. Você gera mais recursos do que consome, o princípio básico da acumulação de riqueza. Com uma taxa de retenção de **${savingsRate.toFixed(2)}%**, você está `;
                    if (savingsRate > 50) message += `em um ritmo de acumulação agressiva (FIRE). Excelente. `;
                    else if (savingsRate > 20) message += `em um ritmo saudável e sustentável. `;
                    else message += `abaixo do potencial ideal. A margem de segurança é estreita. `;
                    message += `Sua "velocidade de escape" financeira depende diretamente de aumentar essa taxa sem sacrificar a qualidade de vida essencial.\n\n`;
                } else {
                    message += `🚨 **ALERTA DE DÉFICIT:** Seu consumo excede sua produção. Isso é matematicamente insustentável no longo prazo. Você está queimando reservas ou acumulando dívidas. A lei da termodinâmica financeira é implacável: reduza a entropia (gastos) imediatamente.\n\n`;
                }

                // SEÇÃO 3: MÉTRICAS DE SOBREVIVÊNCIA
                message += `**3. MÉTRICAS DE SOBREVIVÊNCIA E RESILIÊNCIA**\n`;
                message += `Calculando seu "Daily Burn Rate" (Queima Diária), você custa aproximadamente **${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(dailyBurn)}** por dia para existir neste planeta. `;
                message += `Sua Reserva de Emergência ideal (6 meses de proteção blindada) seria de **${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(emergencyFundTarget)}**.\n`;
                message += `Esta reserva não é investimento; é seguro. É o que impede que você precise vender ativos na baixa ou contrair dívidas tóxicas quando o inesperado ocorrer (e ele ocorrerá).\n\n`;

                // SEÇÃO 4: ALOCAÇÃO DE CAPITAIS E ESTRATÉGIA DE INVESTIMENTO
                message += `**4. ESTRATÉGIA DE ALOCAÇÃO DE CAPITAIS**\n`;
                message += `Uma vez garantida a sobrevivência, o foco deve mudar para a expansão. Dinheiro parado perde valor para a inflação silenciosa. Considere a seguinte alocação tática baseada no seu perfil aparente:\n\n`;
                message += `🔹 **Defesa (Renda Fixa / Tesouro):** Mantenha sua reserva aqui. Liquidez diária é rei.\n`;
                message += `🔹 **Expansão (Ações / FIIs):** Para multiplicar, você precisa ser sócio de grandes projetos. FIIs geram renda passiva mensal que pode cobrir custos fixos.\n`;
                message += `🔹 **Antifragilidade (Cripto / Ouro):** Uma pequena parte (1-5%) em ativos descorrelacionados pode proteger contra colapsos sistêmicos da moeda fiduciária.\n\n`;
                message += `*Nota: Eu sou uma IA, não um consultor certificado. Use estas informações como diretrizes estratégicas, não recomendações de compra.* (Compliance é importante).\n\n`;

                // SEÇÃO 5: PSICOLOGIA ECONÔMICA (BEHAVIORAL FINANCE)
                message += `**5. PSICOLOGIA DO DINHEIRO**\n`;
                message += `A maior ameaça ao seu patrimônio não é o mercado, é o seu cérebro de primata. Cuidado com:\n`;
                message += `• **Viés do Presente:** Valorizar o prazer imediato (comprar agora) em detrimento da segurança futura.\n`;
                message += `• **Adaptação Hedônica:** Aumentar seus gastos conforme sua renda aumenta. Isso é uma armadilha. Manter o custo de vida fixo enquanto a renda cresce é o segredo dos milionários.\n`;
                message += `• **Efeito Manada:** Comprar porque "todos estão comprando". Seja um contrarianista racional.\n\n`;

                // SEÇÃO 6: PLANO DE AÇÃO TÁTICO (PRÓXIMOS PASSOS)
                message += `**6. PLANO DE AÇÃO TÁTICO - ORDEM DE BATALHA**\n`;
                message += `1. [ ] **Auditoria de Vazamentos:** Analise as assinaturas recorrentes nos últimos 30 dias. Cancele tudo que não usou.\n`;
                message += `2. [ ] **Negociação de Dívidas:** Se houver passivos com juros acima de 1% a.m., liquide-os com a ferocidade de um tigre.\n`;
                message += `3. [ ] **Automação:** Configure uma transferência automática para seus investimentos no dia que o salário cai. Tire a decisão da sua mão.\n`;
                message += `4. [ ] **Aumento de Renda:** Dinheiro economizado tem limite (zero). Dinheiro ganho não tem limite. Foque em novas fontes de receita (Side Hustles).\n\n`;

                // SEÇÃO 7: FILOSOFIA GROK
                message += `**7. FILOSOFIA FINAL**\n`;
                message += `> "A riqueza não consiste em ter grandes possessões, mas em ter poucas necessidades." - Epicteto.\n`;
                message += `> "Juros compostos são a oitava maravilha do mundo. Aquele que entende, ganha. Aquele que não entende, paga." - Albert Einstein.\n\n`;

                message += `Você está no controle da sua narrativa financeira. Cada real que você investe é um soldado que trabalha incansavelmente para você, 24 horas por dia, sem pedir férias. Construa seu exército.\n\n`;
                // --- VISUAL INTELLIGENCE (RECEIPT ANALYSIS) ---
                let visualAnalysis = "";
                try {
                    // Fetch local history (manual entries with potential receipts)
                    const [historyRes] = await Promise.all([
                        fetch(`${WORKER_URL}/api/finance/expense-entry?month=${new Date().toISOString().slice(0, 7)}`)
                    ]);

                    if (historyRes.ok) {
                        const historyData = await historyRes.json() as any[];
                        // Filter items with receipts
                        const itemsWithReceipts = historyData.filter((item: any) => item.receipt_base64 && item.receipt_base64.length > 100).slice(0, 3); // Analyze top 3 to avoid timeouts

                        if (itemsWithReceipts.length > 0) {
                            visualAnalysis += `\n**8. INTELIGÊNCIA VISUAL (COMPROVANTES)** 👁️\n`;
                            visualAnalysis += `Analisei ${itemsWithReceipts.length} comprovantes recentes com meus módulos de visão:\n`;

                            for (const item of itemsWithReceipts) {
                                try {
                                    const aiRes = await fetch(`${WORKER_URL}/api/ai/analyze`, {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({
                                            imageBase64: item.receipt_base64.split(',')[1] || item.receipt_base64,
                                            prompt: "Analise este comprovante. Diga em 1 frase curta: O que foi comprado, o valor e se parece um gasto essencial ou supérfluo."
                                        })
                                    });

                                    if (aiRes.ok) {
                                        const aiData = await aiRes.json();
                                        const analysisText = typeof aiData === 'string' ? aiData :
                                            (aiData.candidates?.[0]?.content?.parts?.[0]?.text || "Análise indisponível.");
                                        visualAnalysis += `• **${item.description}**: ${analysisText.trim()}\n`;
                                    }
                                } catch (err) {
                                    console.error("Failed to analyze receipt", err);
                                }
                            }
                            visualAnalysis += `\n`;
                        }
                    }
                } catch (visualError) {
                    console.error("Visual intelligence error", visualError);
                }

                // Append Visual Analysis to Message
                message += visualAnalysis;

                message += `**Fim do Relatório.** 🚀`;

                setAnalysis(message);

            } catch (error) {
                console.error("Grok failed", error);
                setAnalysis("Erro ao processar a Matrix financeira. Tente novamente mais tarde.");
            } finally {
                setLoading(false);
            }
        }

        generateInsight();
    }, []);

    if (loading) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px', color: 'var(--tui-primary)' }}>
                <BrainCircuit size={48} className="animate-pulse" />
                <p style={{ marginTop: '20px', fontSize: '1.2rem', fontWeight: 500 }}>Processando Terabytes de Dados Financeiros...</p>
                <style>{` .animate-pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; } @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .5; } } `}</style>
            </div>
        );
    }

    return (
        <div style={{ padding: '0 0 40px 0' }}>
            <InfoTip
                icon={Sparkles}
                title="Grok Financeiro: Relatório Completo"
                content={analysis || ""}
                variant="primary"
                animateTypewriter={true}
                style={{ marginBottom: '20px', minHeight: '600px' }} // Taller for massive content
            />
        </div>
    );
}
