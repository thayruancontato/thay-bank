import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import {
  DashboardTemplate,
  MetricCard,
  Card,
  Grid,
  BottomNavbar,
  Sidebar,
  SidebarItem,
  TabNav,
  InfoTip,
  PullToRefreshIndicator
} from './components/thayr-ui';
import { DollarSign, ArrowUpRight, ArrowDownLeft, ChevronUp, ChevronDown, Home, PieChart, ArrowLeftRight, Sparkles } from 'lucide-react';
import { usePullToRefresh } from './hooks/usePullToRefresh';
import logo from './assets/logo.png';
import logoSidebar from './assets/logo-sidebar.png';

import { PixTransfer } from './components/PixTransfer';
import { ChargeCard } from './components/ChargeCard';
import { FinancialPage } from './components/FinancialPage';

const WORKER_URL = 'https://backend.thayrufino2.workers.dev';

function App() {
  const [balance, setBalance] = useState<number | null>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [todayIncome, setTodayIncome] = useState<number>(0);
  const [todayExpense, setTodayExpense] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [aiTip, setAiTip] = useState<string | null>(null);
  const [loadingTip, setLoadingTip] = useState(false);

  const { containerRef, pullDistance, isRefreshing } = usePullToRefresh({
    onRefresh: async () => {
      await Promise.all([fetchData(), fetchTip()]);
    }
  });

  // activeTab state removed, derived from location
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const getActiveTab = () => {
    if (location.pathname === '/pix') return 'pix';
    if (location.pathname === '/financeiro') return 'financeiro';
    return 'home';
  };

  const activeTab = getActiveTab();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  async function fetchData(isInitial = false) {
    if (isInitial) setLoading(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      const [balRes, transRes, incomeRes, expenseRes] = await Promise.all([
        fetch(`${WORKER_URL}/api/balance`),
        fetch(`${WORKER_URL}/api/transactions`),
        fetch(`${WORKER_URL}/api/finance/income?startDate=${today}&endDate=${today}`),
        fetch(`${WORKER_URL}/api/finance/expense?startDate=${today}&endDate=${today}`)
      ]);

      const balData = await balRes.json();
      const transData = await transRes.json();
      const incomeData = await incomeRes.json();
      const expenseData = await expenseRes.json();

      setBalance(balData.balance);
      setTransactions(transData.data || transData || []);
      setTodayIncome(incomeData.totalIncome || 0);
      setTodayExpense(expenseData.totalExpense || 0);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      if (isInitial) setLoading(false);
    }
  }

  async function fetchTip() {
    setLoadingTip(true);
    try {
      const res = await fetch(`${WORKER_URL}/api/ai/tips`);
      if (res.ok) {
        const data = await res.json();
        setAiTip(data.tip);
      }
    } catch (e) {
      console.error("Failed to fetch AI tip", e);
    } finally {
      setLoadingTip(false);
    }
  }

  useEffect(() => {
    fetchData(true);
    fetchTip();
    const interval = setInterval(() => fetchData(), 15000);
    return () => clearInterval(interval);
  }, []);

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  const sidebarContent = (
    <Sidebar
      isOpen={!sidebarCollapsed}
      collapsed={sidebarCollapsed}
      setCollapsed={setSidebarCollapsed}
      isMobile={isMobile}
      logoSrc={logoSidebar}
      primaryColor="#00034d"
      logoutLabel="Sair"
    >
      <SidebarItem
        to="home"
        label="Início"
        icon={<Home size={20} />}
        isActive={activeTab === 'home' || activeTab === 'pix'}
        collapsed={sidebarCollapsed}
        onNavigate={() => navigate('/')}
        primaryColor="#00034d"
      />
      <SidebarItem
        to="financeiro"
        label="Financeiro"
        icon={<PieChart size={20} />}
        isActive={activeTab === 'financeiro'}
        collapsed={sidebarCollapsed}
        onNavigate={() => navigate('/financeiro')}
        primaryColor="#00034d"
      />
    </Sidebar>
  );

  const getPageTitle = () => {
    switch (activeTab) {
      case 'pix': return { title: 'Área PIX', subtitle: 'Transferências rápidas e seguras' };
      case 'financeiro': return { title: 'Financeiro', subtitle: 'Visão geral e projeções' };
      default: return { title: 'Thay Bank', subtitle: 'Gestão financeira simplificada' };
    }
  };

  const { title, subtitle } = getPageTitle();

  const handleMobileTabChange = (id: string) => {
    if (id === 'home') navigate('/');
    else if (id === 'pix') navigate('/pix');
    else if (id === 'financeiro') navigate('/financeiro');
  };

  return (
    <div style={{ height: '100vh', overflow: 'hidden' }}>
      <DashboardTemplate
        title={title}
        subtitle={subtitle}
        logo={<img src={logo} alt="Thay Bank" style={{ height: '24px' }} />}
        isLoading={loading}
        sidebar={!isMobile ? sidebarContent : null}
        contentRef={containerRef}
        pullIndicator={
          <PullToRefreshIndicator
            pullDistance={pullDistance}
            threshold={80}
            isRefreshing={isRefreshing}
          />
        }
      >
        <Routes>
          <Route path="/" element={
            <div className="app-content" style={{ paddingBottom: '80px' }}>
              <Grid columns={1} gap="10px">
                <style>{`
                    .app-content { padding: 20px; }
                    @media (max-width: 1024px) {
                        .app-content { padding: 10px; }
                    }
                  `}</style>

                {/* Sub Tab Navigation for Home */}
                <TabNav
                  activeTab={activeTab === 'pix' ? 'pix' : 'resumo'}
                  onChange={(id) => {
                    if (id === 'resumo') navigate('/');
                    else if (id === 'pix') navigate('/pix');
                  }}
                  tabs={[
                    { id: 'resumo', label: 'Resumo', icon: <PieChart size={18} /> },
                    { id: 'pix', label: 'Área PIX', icon: <ArrowLeftRight size={18} /> }
                  ]}
                />

                <div style={{ marginBottom: '20px' }}>
                  <MetricCard
                    title="Saldo Disponível"
                    value={balance !== null && !isNaN(balance) ? formatCurrency(balance) : 'R$ 0,00'}
                    icon={<DollarSign size={24} />}
                    variant="primary"
                    size="xl"
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  {activeTab === 'home' ? (
                    <div style={{
                      display: 'flex',
                      gap: '12px',
                      background: '#fff',
                      padding: '16px',
                      borderRadius: '0',
                      border: '1px solid var(--tui-border, #eee)',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{ color: '#10b981' }}><ArrowUpRight size={18} /></div>
                          <div>
                            <span style={{ fontSize: '0.7rem', color: '#64748b', display: 'block', textTransform: 'uppercase', fontWeight: 'bold' }}>Entradas</span>
                            <span style={{ fontWeight: '800', fontSize: '1rem', color: '#1e293b' }}>{formatCurrency(todayIncome)}</span>
                          </div>
                        </div>
                        <div style={{ width: '1px', height: '24px', background: '#eee' }}></div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{ color: '#ef4444' }}><ArrowDownLeft size={18} /></div>
                          <div>
                            <span style={{ fontSize: '0.7rem', color: '#64748b', display: 'block', textTransform: 'uppercase', fontWeight: 'bold' }}>Saídas</span>
                            <span style={{ fontWeight: '800', fontSize: '1rem', color: '#1e293b' }}>{formatCurrency(todayExpense)}</span>
                          </div>
                        </div>
                      </div>
                      <div style={{
                        textAlign: 'right',
                        padding: '8px 16px',
                        background: (todayIncome - todayExpense) >= 0 ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)',
                        borderRadius: '0',
                        border: `1px solid ${(todayIncome - todayExpense) >= 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'}`
                      }}>
                        <span style={{ fontSize: '0.65rem', color: '#64748b', display: 'block', textTransform: 'uppercase', fontWeight: 'bold' }}>Resultado</span>
                        <span style={{
                          fontWeight: '900',
                          fontSize: '1.1rem',
                          color: (todayIncome - todayExpense) >= 0 ? '#10b981' : '#ef4444'
                        }}>
                          {formatCurrency(todayIncome - todayExpense)}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <PixTransfer
                      workerUrl={WORKER_URL}
                      onTransferSuccess={() => fetchData()}
                    />
                  )}
                </div>

                {aiTip && activeTab === 'home' && (
                  <InfoTip
                    icon={Sparkles}
                    title="Insight da Grok"
                    content={aiTip}
                    variant="primary"
                  />
                )}

                {loadingTip && activeTab === 'home' && (
                  <InfoTip
                    isLoading={true}
                    title=""
                    content=""
                    variant="primary"
                  />
                )}
              </Grid>

              <CollapsibleSection title="Histórico de Transações" defaultOpen={false}>
                {transactions.map((t, i) => (
                  <ChargeCard key={i} transaction={t} />
                ))}
              </CollapsibleSection>
            </div >
          } />
          <Route path="/pix" element={
            <div className="app-content" style={{ paddingBottom: '80px' }}>
              <Grid columns={1} gap="10px">

                <style>{`
                    .app-content { padding: 20px; }
                    @media (max-width: 1024px) {
                        .app-content { padding: 10px; }
                    }
                  `}</style>

                {/* Sub Tab Navigation for Home */}
                <TabNav
                  activeTab={activeTab === 'pix' ? 'pix' : 'resumo'}
                  onChange={(id) => {
                    if (id === 'resumo') navigate('/');
                    else if (id === 'pix') navigate('/pix');
                  }}
                  tabs={[
                    { id: 'resumo', label: 'Resumo', icon: <PieChart size={18} /> },
                    { id: 'pix', label: 'Área PIX', icon: <ArrowLeftRight size={18} /> }
                  ]}
                />

                <div style={{ marginTop: '20px' }}>
                  <PixTransfer
                    workerUrl={WORKER_URL}
                    onTransferSuccess={() => fetchData()}
                  />
                </div>
              </Grid>
            </div >
          } />
          <Route path="/financeiro" element={<FinancialPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {isMobile && (
          <BottomNavbar
            activeTab={activeTab}
            onTabChange={handleMobileTabChange}
            items={[
              { id: 'home', label: 'Início', icon: <Home size={20} /> },
              { id: 'financeiro', label: 'Financeiro', icon: <PieChart size={20} /> }
            ]}
          />
        )}
      </DashboardTemplate>
    </div>
  );
}

export default App;

function CollapsibleSection({ title, children, defaultOpen = false }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <Card style={{ padding: '0', overflow: 'hidden', marginTop: '20px' }}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
          background: '#fff'
        }}
      >
        <h3 style={{ margin: 0, fontSize: '1rem', color: '#1e293b' }}>{title}</h3>
        {isOpen ? <ChevronUp size={20} color="#64748b" /> : <ChevronDown size={20} color="#64748b" />}
      </div>
      {isOpen && (
        <div style={{ borderTop: '1px solid #f1f5f9', padding: '10px 20px 20px' }}>
          {children}
        </div>
      )}
    </Card>
  );
}
