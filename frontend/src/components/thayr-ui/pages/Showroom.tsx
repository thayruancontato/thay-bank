import { useState, useEffect } from 'react';
import {
    PageContainer,
    PageTitle,
    Button,
    Card,
    Grid,
    SignatureCanvas,
    Calendar,
    ProfileCard,
    ScannerModal,
    MetricCard,
    Table,
    Badge,
    Divider,
    Tabs,
    IconButton,
    Input,
    Textarea,
    SearchBar,
    Select,
    Checkbox,
    Toggle,
    Avatar,
    Tooltip,
    EmptyState,
    Skeleton,
    MetricGroup,
    FinanceCard,
    StatusTag,
    Alert,
    Spinner,
    ProgressBar,
    ListItem,
    FloatingActionButton,
    Sidebar,
    SidebarItem,
    FinanceDrawer,
    AdminRevenueSimulator,
    AuthPage,
    DashboardTemplate,
    StatsTemplate,
    RegistrationTemplate,
    RegistrationRepeater
} from '../index';
import {
    User,
    Camera,
    Calendar as CalendarIcon,
    PenTool,
    Layout,
    BarChart3,
    ClipboardList,
    Users,
    Activity,
    TrendingUp,
    Settings,
    Bell,
    Plus,
    LogOut,
    CheckCircle2,
    DollarSign,
    Menu as MenuIcon,
    ChevronDown,
    Palette
} from 'lucide-react';

export default function Showroom() {
    const [activeTab, setActiveTab] = useState('portados');
    const [isScannerOpen, setIsScannerOpen] = useState(false);
    const [textValue, setTextValue] = useState('');
    const [searchValue, setSearchValue] = useState('');
    const [selectValue, setSelectValue] = useState('');
    const [isChecked, setIsChecked] = useState(false);
    const [isToggled, setIsToggled] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isFinanceOpen, setIsFinanceOpen] = useState(false);
    const [activePreview, setActivePreview] = useState<string | null>(null);
    const [primaryColor, setPrimaryColor] = useState('#ff7322');
    const [isThemeEditorOpen, setIsThemeEditorOpen] = useState(false);

    useEffect(() => {
        document.documentElement.style.setProperty('--tui-primary', primaryColor);
        // Also update a "secondary" or "hover" derived color if needed
        document.documentElement.style.setProperty('--tui-primary-muted', `${primaryColor}15`);
    }, [primaryColor]);

    const categories = [
        { id: 'portados', label: 'Portados' },
        { id: 'layout', label: 'Layout' },
        { id: 'inputs', label: 'Inputs' },
        { id: 'dados', label: 'Dados' },
        { id: 'feedback', label: 'Feedback' },
        { id: 'templates', label: 'Templates' },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'portados':
                return (
                    <Grid columns={2} gap="32px">
                        <section style={{ gridColumn: '1 / -1' }}>
                            <Alert title="Componentes Recém-Portados" variant="info">
                                Estes componentes foram portados do sistema UBA 2026 e otimizados para reuso.
                            </Alert>
                        </section>

                        <section>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                                <User size={20} color="var(--tui-primary)" /> Cartão de Perfil (Flippable)
                            </h3>
                            <ProfileCard
                                title="CARTEIRINHA DIGITAL"
                                name="THAYRONE RODRIGUES SILVA"
                                image="https://github.com/thayrone.png"
                                fields={[
                                    { label: 'CPF', value: '123.456.789-00' },
                                    { label: 'NASCIMENTO', value: '15/05/1995' },
                                    { label: 'CATEGORIA', value: 'ADMINISTRATIVO' }
                                ]}
                                details={[
                                    { label: 'Plano', value: 'Premium' },
                                    { label: 'Expiração', value: '31/12/2026' }
                                ]}
                            />
                        </section>

                        <section style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                            <div>
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                                    <CalendarIcon size={20} color="var(--tui-primary)" /> Calendário Customizado
                                </h3>
                                <div style={{ width: '100%', maxWidth: '350px' }}>
                                    <Calendar
                                        selectedDate={new Date().toISOString().split('T')[0]}
                                        onDateSelect={(date) => console.log('Selected:', date)}
                                    />
                                </div>
                            </div>

                            <div>
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                                    <Camera size={20} color="var(--tui-primary)" /> Scanner de QR Code
                                </h3>
                                <Button variant="secondary" icon={<Camera size={18} />} onClick={() => setIsScannerOpen(true)}>
                                    Abrir Scanner
                                </Button>
                                <ScannerModal isOpen={isScannerOpen} onClose={() => setIsScannerOpen(false)} />
                            </div>
                        </section>

                        <section style={{ gridColumn: '1 / -1' }}>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                                <PenTool size={20} color="var(--tui-primary)" /> Assinatura Digital
                            </h3>
                            <Card style={{ padding: '40px', background: '#fcfcfc' }}>
                                <div style={{ width: '100%', maxWidth: '600px', margin: '0 auto' }}>
                                    <SignatureCanvas
                                        onConfirm={(blob) => console.log('Signature saved:', blob)}
                                        title="Assine no campo abaixo"
                                    />
                                </div>
                            </Card>
                        </section>
                    </Grid>
                );

            case 'layout':
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                        <section>
                            <h3 style={{ marginBottom: '20px' }}>Containers e Títulos</h3>
                            <Card style={{ padding: '30px' }}>
                                <PageTitle title="Exemplo de Título de Página" subtitle="Este é um subtítulo explicativo do contexto da página." />
                                <Divider style={{ margin: '20px 0' }} />
                                <p>O componente `Divider` acima ajuda a separar conteúdos dentro de um `Card`.</p>
                            </Card>
                        </section>

                        <section>
                            <h3 style={{ marginBottom: '20px' }}>Grid System</h3>
                            <Grid columns={3} gap="20px">
                                {[1, 2, 3].map(i => (
                                    <Card key={i} style={{ padding: '20px', textAlign: 'center' }}>
                                        <h4 style={{ margin: 0 }}>Item {i}</h4>
                                        <p style={{ color: '#666', fontSize: '0.85rem' }}>Ocupando 1/3 da linha</p>
                                    </Card>
                                ))}
                            </Grid>
                        </section>
                    </div>
                );

            case 'inputs':
                return (
                    <Grid columns={2} gap="40px">
                        <section>
                            <h3 style={{ marginBottom: '20px' }}>Botões</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                                <Button variant="primary">Principal</Button>
                                <Button variant="secondary">Secundário</Button>
                                <Button variant="success" icon={<CheckCircle2 size={18} />}>Sucesso</Button>
                                <Button variant="danger">Perigo</Button>
                                <Button variant="ghost">Fantasma</Button>
                                <Button loading>Carregando</Button>
                                <IconButton icon={<Settings size={20} />} onClick={() => { }} />
                                <IconButton icon={<Bell size={20} />} variant="primary" />
                            </div>
                        </section>

                        <section>
                            <h3 style={{ marginBottom: '20px' }}>Seleções e Toggles</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <Checkbox
                                    label="Eu aceito os termos e condições"
                                    checked={isChecked}
                                    onChange={setIsChecked}
                                />
                                <Toggle
                                    label="Notificações via E-mail"
                                    checked={isToggled}
                                    onChange={setIsToggled}
                                />
                                <Select
                                    label="Escolha uma opção"
                                    value={selectValue}
                                    onChange={setSelectValue}
                                    options={[
                                        { value: 'opt1', label: 'Opção 1' },
                                        { value: 'opt2', label: 'Opção 2' },
                                    ]}
                                />
                            </div>
                        </section>

                        <section style={{ gridColumn: '1 / -1' }}>
                            <h3 style={{ marginBottom: '20px' }}>Entradas de Texto</h3>
                            <Grid columns={2} gap="20px">
                                <Input
                                    label="Nome Completo"
                                    placeholder="Digite seu nome..."
                                    value={textValue}
                                    onChange={(e) => setTextValue(e.target.value)}
                                />
                                <SearchBar
                                    value={searchValue}
                                    onChange={setSearchValue}
                                    placeholder="Pesquisar no sistema..."
                                />
                                <div style={{ gridColumn: '1 / -1' }}>
                                    <Textarea
                                        label="Observações"
                                        placeholder="Escreva algo relevante..."
                                        rows={4}
                                    />
                                </div>
                            </Grid>
                        </section>

                        <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 100 }}>
                            <Tooltip content="Botão de Ação Flutuante">
                                <FloatingActionButton icon={<Plus size={24} />} onClick={() => alert('FAB Clicado!')} />
                            </Tooltip>
                        </div>
                    </Grid>
                );

            case 'dados':
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                        <section>
                            <h3 style={{ marginBottom: '20px' }}>Métricas e Status</h3>
                            <MetricGroup>
                                <MetricCard title="Total Ativos" value="2.450" icon={<Users size={20} />} variant="primary" />
                                <MetricCard title="Conversão" value="12%" icon={<TrendingUp size={20} />} variant="success" />
                                <MetricCard title="Alertas" value="5" icon={<Activity size={20} />} variant="warning" />
                            </MetricGroup>
                        </section>

                        <section>
                            <Grid columns={3} gap="20px">
                                <FinanceCard
                                    title="Saldo em Carteira"
                                    amount="R$ 5.200,50"
                                    statusLabel="Regular"
                                    statusVariant="success"
                                />
                                <Card style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                    <h4 style={{ margin: 0 }}>Avatar & Badges</h4>
                                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                        <Avatar size="md" src="https://github.com/thayrone.png" />
                                        <Avatar size="md" fallback="Thayrone Silva" />
                                        <Badge variant="success">Online</Badge>
                                        <Badge variant="warning">Offline</Badge>
                                    </div>
                                </Card>
                                <Card style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <h4 style={{ margin: 0 }}>Status Tags</h4>
                                    <StatusTag status="paid" label="Finalizado" />
                                    <StatusTag status="pending" label="Aguardando" />
                                    <StatusTag status="canceled" label="Cancelado" />
                                </Card>
                            </Grid>
                        </section>

                        <section>
                            <h3 style={{ marginBottom: '20px' }}>Tabelas e Listas</h3>
                            <Card style={{ padding: 0 }}>
                                <Table
                                    columns={[
                                        { key: 'user', header: 'Usuário' },
                                        { key: 'email', header: 'E-mail' },
                                        { key: 'status', header: 'Status' }
                                    ]}
                                    data={[
                                        { id: 1, user: 'Thayrone', email: 'thayrone@example.com', status: <Badge variant="success">Ativo</Badge> },
                                        { id: 2, user: 'João', email: 'joao@example.com', status: <Badge variant="warning">Pendente</Badge> }
                                    ]}
                                />
                            </Card>
                            <div style={{ marginTop: '20px' }}>
                                <ListItem
                                    icon={<User size={18} />}
                                    onClick={() => { }}
                                    showArrow
                                >
                                    <div>
                                        <div style={{ fontWeight: 'bold' }}>Configurações de Perfil</div>
                                        <div style={{ fontSize: '0.8rem', color: '#666' }}>Altere sua senha e dados pessoais</div>
                                    </div>
                                </ListItem>
                                <ListItem
                                    icon={<Activity size={18} />}
                                    onClick={() => { }}
                                    showArrow
                                >
                                    <div>
                                        <div style={{ fontWeight: 'bold' }}>Ajuda e Suporte</div>
                                        <div style={{ fontSize: '0.8rem', color: '#666' }}>Fale com nosso time técnico</div>
                                    </div>
                                </ListItem>
                            </div>
                        </section>
                    </div>
                );

            case 'feedback':
                return (
                    <Grid columns={2} gap="32px">
                        <section style={{ gridColumn: '1 / -1' }}>
                            <h3 style={{ marginBottom: '20px' }}>Alertas</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <Alert variant="success" title="Parabéns!">Seu cadastro foi realizado com sucesso.</Alert>
                                <Alert variant="error" title="Erro Systema">Não foi possível processar seu pedido.</Alert>
                                <Alert variant="warning" title="Atenção">Sua assinatura expira em 3 dias.</Alert>
                            </div>
                        </section>

                        <section>
                            <h3 style={{ marginBottom: '20px' }}>Loaders</h3>
                            <Card style={{ padding: '30px', display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <Spinner size="md" />
                                <div style={{ flex: 1 }}>
                                    <ProgressBar value={65} color="var(--tui-primary)" />
                                    <p style={{ fontSize: '0.8rem', marginTop: '10px', color: '#666' }}>Carregando dados... 65%</p>
                                </div>
                            </Card>
                        </section>

                        <section>
                            <h3 style={{ marginBottom: '20px' }}>Skeletons & EmptyStates</h3>
                            <Card style={{ padding: '20px' }}>
                                <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                                    <Skeleton width="50px" height="50px" variant="circular" />
                                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <Skeleton width="70%" height="15px" />
                                        <Skeleton width="40%" height="12px" />
                                    </div>
                                </div>
                                <EmptyState
                                    title="Sem Registros"
                                    description="Não encontramos nenhum dado para exibir aqui."
                                    icon={<BarChart3 size={40} color="#cbd5e1" />}
                                />
                            </Card>
                        </section>
                    </Grid>
                );
            case 'templates':
                return (
                    <Grid columns={2} gap="32px">
                        <Card hover style={{ padding: '30px', cursor: 'pointer' }} onClick={() => setActivePreview('dashboard')}>
                            <Layout size={40} color="var(--tui-primary)" />
                            <h3 style={{ marginTop: '15px' }}>Dashboard Template</h3>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Layout administrativo padrão com ações.</p>
                            <Button variant="ghost" style={{ marginTop: '15px', padding: 0 }}>Ver Demo</Button>
                        </Card>
                        <Card hover style={{ padding: '30px', cursor: 'pointer' }} onClick={() => setActivePreview('stats')}>
                            <BarChart3 size={40} color="var(--tui-primary)" />
                            <h3 style={{ marginTop: '15px' }}>Stats Template</h3>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Painel focado em métricas e filtros lineares.</p>
                            <Button variant="ghost" style={{ marginTop: '15px', padding: 0 }}>Ver Demo</Button>
                        </Card>
                        <Card hover style={{ padding: '30px', cursor: 'pointer' }} onClick={() => setActivePreview('registration')}>
                            <ClipboardList size={40} color="var(--tui-primary)" />
                            <h3 style={{ marginTop: '15px' }}>Registration Template</h3>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Formulário complexo com seções e repetidores.</p>
                            <Button variant="ghost" style={{ marginTop: '15px', padding: 0 }}>Ver Demo</Button>
                        </Card>
                        <Card hover style={{ padding: '30px', cursor: 'pointer' }} onClick={() => setActivePreview('auth')}>
                            <LogOut size={40} color="var(--tui-primary)" />
                            <h3 style={{ marginTop: '15px' }}>Auth Page</h3>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Páginas de Login e Recuperação.</p>
                            <Button variant="ghost" style={{ marginTop: '15px', padding: 0 }}>Ver Demo</Button>
                        </Card>

                        <div style={{ gridColumn: '1 / -1', marginTop: '40px' }}>
                            <Divider />
                            <h3 style={{ margin: '20px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <DollarSign size={20} color="var(--tui-primary)" /> Componentes Específicos
                            </h3>
                            <Grid columns={2} gap="20px">
                                <Card hover style={{ padding: '20px', cursor: 'pointer' }} onClick={() => setIsSidebarOpen(true)}>
                                    <MenuIcon size={24} color="var(--tui-primary)" />
                                    <h4 style={{ margin: '10px 0 5px' }}>Sidebar Navigation</h4>
                                    <p style={{ fontSize: '0.8rem', color: '#666' }}>Sub-itens e colapso.</p>
                                </Card>
                                <Card hover style={{ padding: '20px', cursor: 'pointer' }} onClick={() => setIsFinanceOpen(true)}>
                                    <DollarSign size={24} color="var(--tui-primary)" />
                                    <h4 style={{ margin: '10px 0 5px' }}>Finance Drawer</h4>
                                    <p style={{ fontSize: '0.8rem', color: '#666' }}>Histórico financeiro detalhado.</p>
                                </Card>
                            </Grid>
                        </div>

                        <div style={{ gridColumn: '1 / -1', marginTop: '40px' }}>
                            <h3 style={{ marginBottom: '20px' }}>Simulador de Receita (MRR)</h3>
                            <AdminRevenueSimulator
                                plans={[
                                    { id: '1', nome: 'Plano Ouro Futebol', modalidade: 'Futebol', active: true, monthlyValue: 150 },
                                    { id: '2', nome: 'Plano Prata Natação', modalidade: 'Natação', active: true, monthlyValue: 120 },
                                ]}
                                registrations={[
                                    { planId: '1', alunos: [{}, {}] },
                                    { planId: '2', alunos: [{}] },
                                ]}
                            />
                        </div>
                    </Grid>
                );

            default:
                return null;
        }
    };

    return (
        <PageContainer>
            <div style={{ marginBottom: '40px' }}>
                <PageTitle
                    title="THAYR-UI SHOWROOM"
                    subtitle="Exploração completa de todos os componentes da biblioteca."
                />
            </div>

            <nav style={{ marginBottom: '40px' }}>
                <Tabs
                    items={categories}
                    activeId={activeTab}
                    onChange={setActiveTab}
                    color="var(--tui-primary)"
                />
            </nav>

            <main style={{ minHeight: '60vh' }}>
                {renderContent()}
            </main>

            {/* Sidebar Demo Modal Overlay */}
            {isSidebarOpen && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 3000, display: 'flex' }}>
                    <Sidebar
                        isOpen={true}
                        collapsed={isSidebarCollapsed}
                        setCollapsed={setIsSidebarCollapsed}
                        isMobile={false}
                        onLogout={() => setIsSidebarOpen(false)}
                        logoutLabel="Fechar Preview"
                    >
                        <SidebarItem
                            to="#"
                            label="Início"
                            icon={<Layout size={20} />}
                            collapsed={isSidebarCollapsed}
                            isActive={true}
                        />
                        <SidebarItem
                            to="#"
                            label="Financeiro"
                            icon={<DollarSign size={20} />}
                            collapsed={isSidebarCollapsed}
                            subItems={[
                                { to: '#', label: 'Estatísticas' },
                                { to: '#', label: 'Histórico' },
                            ]}
                        />
                    </Sidebar>
                    <div
                        style={{ flex: 1, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
                        onClick={() => setIsSidebarOpen(false)}
                    />
                </div>
            )}

            {/* Finance Drawer Demo */}
            <FinanceDrawer
                isOpen={isFinanceOpen}
                onClose={() => setIsFinanceOpen(false)}
                title="Thayrone Rodrigues"
                subtitle="Financeiro de Aluno"
                planName="Plano Ouro"
                paymentHistory={[
                    { id: '1', description: 'Mensalidade Fev/26', value: 15000, dueDate: '2026-02-15', status: 'PENDING', billingType: 'PIX' },
                    { id: '2', description: 'Inscrição Campeonato', value: 5000, dueDate: '2026-02-10', status: 'OVERDUE', billingType: 'BOLETO' },
                    { id: '3', description: 'Mensalidade Jan/26', value: 15000, dueDate: '2026-01-15', status: 'RECEIVED', billingType: 'PIX', invoiceUrl: '#' },
                ]}
            />

            {/* Template Fullscreen Previews */}
            {activePreview && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 4000, background: '#fff', overflowY: 'auto' }}>
                    <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 4001 }}>
                        <Button variant="danger" onClick={() => setActivePreview(null)}>Fechar Preview</Button>
                    </div>

                    {activePreview === 'auth' && (
                        <AuthPage
                            title="Acesso ao Sistema"
                            subtitle="Entre com suas credenciais para gerenciar."
                            logo="/logo.jpg"
                        >
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <Input label="E-mail" placeholder="seu@email.com" />
                                <Input label="Senha" type="password" placeholder="••••••••" />
                                <Button variant="primary" style={{ width: '100%' }}>Entrar</Button>
                            </div>
                        </AuthPage>
                    )}

                    {activePreview === 'dashboard' && (
                        <DashboardTemplate
                            title="Dashboard Geral"
                            subtitle="Visão geral do sistema UBA"
                            searchTerm={searchValue}
                        >
                            <div style={{ padding: '20px', textAlign: 'center', color: '#64748b' }}>
                                Conteúdo de exemplo...
                            </div>
                        </DashboardTemplate>
                    )}

                    {activePreview === 'stats' && (
                        <StatsTemplate
                            title="Estatísticas Financeiras"
                            metrics={[
                                { title: 'MRR Atual', value: 'R$ 15.420', icon: DollarSign, color: 'primary' },
                                { title: 'Alunos Ativos', value: '142', icon: User, color: 'success' },
                                { title: 'Inadimplência', value: '4.2%', icon: BarChart3, color: 'danger' },
                            ]}
                            charts={[
                                {
                                    title: 'Crescimento Mensal',
                                    icon: TrendingUp,
                                    content: <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', borderRadius: '8px' }}>Gráfico de Linha (Mock)</div>
                                }
                            ]}
                        >
                            <div style={{ padding: '20px' }}>
                                <Card style={{ padding: '20px' }}>
                                    <h3>Informações Adicionais</h3>
                                    <p>Este template suporta filhos customizados para layouts complexos.</p>
                                </Card>
                            </div>
                        </StatsTemplate>
                    )}

                    {activePreview === 'registration' && (
                        <div style={{ padding: '40px' }}>
                            <RegistrationTemplate
                                title="Ficha de Inscrição"
                                description="Preencha os dados básicos do novo aluno."
                                sections={[
                                    {
                                        title: 'Dados Pessoais',
                                        icon: User,
                                        content: (
                                            <Grid columns={2} gap="15px">
                                                <Input label="Nome" placeholder="Nome completo" />
                                                <Input label="CPF" placeholder="000.000.000-00" />
                                            </Grid>
                                        )
                                    },
                                    {
                                        title: 'Dependentes',
                                        icon: Plus,
                                        content: (
                                            <RegistrationRepeater
                                                title="Adicionar Dependente"
                                                items={[{ nome: 'Filho 1' }]}
                                                onAdd={() => { }}
                                                onRemove={() => { }}
                                                renderItem={(item) => (
                                                    <Input label="Nome do Dependente" defaultValue={item.nome} />
                                                )}
                                            />
                                        )
                                    }
                                ]}
                                onSubmit={(e) => { e.preventDefault(); alert('Formulário Submetido!'); }}
                            />
                        </div>
                    )}
                </div>
            )}

            {/* Footer */}
            <footer style={{ marginTop: '80px', padding: '40px 0', borderTop: '1px solid #eee', textAlign: 'center', color: '#94a3b8' }}>
                <p>&copy; 2026 Thayr-UI. Distribuído com elegância.</p>
            </footer>

            {/* Floating Theme Switcher */}
            <div style={{
                position: 'fixed',
                bottom: '20px',
                right: '20px',
                zIndex: 5000,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: '10px'
            }}>
                {isThemeEditorOpen && (
                    <Card style={{
                        width: '280px',
                        padding: '20px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                        border: '1px solid #eee',
                        marginBottom: '10px',
                        animation: 'fadeInUp 0.3s ease'
                    }}>
                        <h4 style={{ margin: '0 0 15px 0', display: 'flex', alignItems: 'center', gap: '8px', color: '#111' }}>
                            <Palette size={18} color={primaryColor} />
                            Personalizar Tema
                        </h4>

                        <div style={{ marginBottom: '15px' }}>
                            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#666', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
                                Cor Primária
                            </span>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', marginBottom: '12px' }}>
                                {['#ff7322', '#c32228', '#00237f', '#2e7d32', '#8b5cf6', '#d946ef', '#0ea5e9', '#f59e0b', '#111827', '#64748b'].map(color => (
                                    <button
                                        key={color}
                                        onClick={() => setPrimaryColor(color)}
                                        style={{
                                            width: '32px',
                                            height: '32px',
                                            borderRadius: '50%',
                                            background: color,
                                            border: primaryColor === color ? '3px solid #fff' : 'none',
                                            boxShadow: primaryColor === color ? '0 0 0 2px #ddd' : 'none',
                                            cursor: 'pointer'
                                        }}
                                    />
                                ))}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
                                <div style={{ flex: 1 }}>
                                    <Input
                                        label="Cor Customizada"
                                        type="color"
                                        value={primaryColor}
                                        onChange={(e) => setPrimaryColor(e.target.value)}
                                        style={{ padding: '4px', height: '38px', cursor: 'pointer' }}
                                    />
                                </div>
                                <div style={{
                                    width: '38px',
                                    height: '38px',
                                    borderRadius: '8px',
                                    background: primaryColor,
                                    border: '1px solid #eee'
                                }} />
                            </div>
                        </div>

                        <p style={{ fontSize: '0.7rem', color: '#999', margin: '0' }}>
                            *Isso atualiza as variáveis CSS globais da biblioteca.
                        </p>
                    </Card>
                )}

                <button
                    onClick={() => setIsThemeEditorOpen(!isThemeEditorOpen)}
                    style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '28px',
                        background: primaryColor,
                        color: '#fff',
                        border: 'none',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                    {isThemeEditorOpen ? <ChevronDown size={28} /> : <Settings size={28} />}
                </button>
            </div>

            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </PageContainer>
    );
}
