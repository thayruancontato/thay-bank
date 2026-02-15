// Components - Layout
export { PageContainer } from './components/PageContainer';
export type { PageContainerProps } from './components/PageContainer';

export { PageTitle } from './components/PageTitle';
export type { PageTitleProps } from './components/PageTitle';

export { Card } from './components/Card';
export type { CardProps } from './components/Card';

export { Grid } from './components/Grid';
export type { GridProps } from './components/Grid';

export { Divider } from './components/Divider';
export type { DividerProps } from './components/Divider';

// Components - New Ported
export { SignatureCanvas } from './components/SignatureCanvas';
export type { SignatureCanvasProps } from './components/SignatureCanvas';

export { Calendar } from './components/Calendar';
export type { CalendarProps } from './components/Calendar';

export { ProfileCard } from './components/ProfileCard';
export type { ProfileCardProps, ProfileCardField } from './components/ProfileCard';

export { ScannerModal } from './components/ScannerModal';
export type { ScannerModalProps } from './components/ScannerModal';

// Components - Templates
export { AuthPage } from './components/templates/AuthPage';
export type { AuthPageProps } from './components/templates/AuthPage';

export { DashboardTemplate } from './components/templates/DashboardTemplate';
export type { DashboardTemplateProps } from './components/templates/DashboardTemplate';

export { StatsTemplate } from './components/templates/StatsTemplate';
export type { StatsTemplateProps, StatsTemplateProps as StatsTemplateConfig } from './components/templates/StatsTemplate';

export { RegistrationTemplate, RegistrationRepeater } from './components/templates/RegistrationTemplate';
export type { RegistrationTemplateProps, RegistrationSection } from './components/templates/RegistrationTemplate';

// Components - Navigation / Overlay
export { Tabs } from './components/Tabs';
export type { TabsProps, TabItem } from './components/Tabs';

export { Sidebar, SidebarOverlay, MobileHeader } from './components/Sidebar';
export type { SidebarProps, MobileHeaderProps } from './components/Sidebar';

export { SidebarItem } from './components/SidebarItem';
export type { SidebarItemProps, SidebarSubItem } from './components/SidebarItem';

export { Modal } from './components/Modal';
export type { ModalProps } from './components/Modal';

export { BottomSheet } from './components/BottomSheet';
export type { BottomSheetProps } from './components/BottomSheet';

export { Drawer } from './components/Drawer';
export type { DrawerProps } from './components/Drawer';

// Components - Data Display
export { Table } from './components/Table';
export type { TableProps, Column } from './components/Table';

export { ListItem } from './components/ListItem';
export type { ListItemProps } from './components/ListItem';

export { Badge } from './components/Badge';
export type { BadgeProps, BadgeVariant } from './components/Badge';

export { Avatar } from './components/Avatar';
export type { AvatarProps } from './components/Avatar';

export { Tooltip } from './components/Tooltip';
export type { TooltipProps } from './components/Tooltip';

export { EmptyState } from './components/EmptyState';
export type { EmptyStateProps } from './components/EmptyState';

export { Skeleton } from './components/Skeleton';
export type { SkeletonProps } from './components/Skeleton';

export { MetricCard } from './components/MetricCard';
export type { MetricCardProps, MetricVariant } from './components/MetricCard';

export { MetricGroup } from './components/MetricGroup';
export type { MetricGroupProps } from './components/MetricGroup';

export { FinanceCard } from './components/FinanceCard';
export type { FinanceCardProps } from './components/FinanceCard';

export { StatusTag } from './components/StatusTag';
export type { StatusTagProps, StatusType } from './components/StatusTag';

export { InfoTip } from './components/InfoTip';
export type { InfoTipProps } from './components/InfoTip';

// Components - Inputs
export { Button } from './components/Button';
export type { ButtonProps, ButtonVariant, ButtonSize } from './components/Button';

export { IconButton } from './components/IconButton';
export type { IconButtonProps } from './components/IconButton';

export { FloatingActionButton } from './components/FloatingActionButton';
export type { FloatingActionButtonProps } from './components/FloatingActionButton';

export { Input } from './components/Input';
export type { InputProps } from './components/Input';

export { Textarea } from './components/Textarea';
export type { TextareaProps } from './components/Textarea';

export { SearchBar } from './components/SearchBar';
export type { SearchBarProps } from './components/SearchBar';

export { Select } from './components/Select';
export type { SelectProps, SelectOption } from './components/Select';

export { Checkbox } from './components/Checkbox';
export type { CheckboxProps } from './components/Checkbox';

export { Toggle } from './components/Toggle';
export type { ToggleProps } from './components/Toggle';

// Components - Feedback
export { Alert } from './components/Alert';
export type { AlertProps, AlertVariant } from './components/Alert';

export { Spinner } from './components/Spinner';
export type { SpinnerProps } from './components/Spinner';

export { ProgressBar } from './components/ProgressBar';
export type { ProgressBarProps } from './components/ProgressBar';

// Components - Finance
export { PaymentCard } from './components/PaymentCard';
export type { PaymentCardProps, PaymentData } from './components/PaymentCard';

export { FinanceDrawer } from './components/FinanceDrawer';
export type { FinanceDrawerProps } from './components/FinanceDrawer';

export { default as AdminRevenueSimulator } from './components/AdminRevenueSimulator';
export type { SimulatorProps, SimulatorPlan, SimulatorRegistration } from './components/AdminRevenueSimulator';

// Providers
export { LoadingProvider, useLoading } from './providers/LoadingProvider';
export { DialogProvider, useDialog } from './providers/DialogProvider';

// Components - Navigation (Mobile)
export { BottomNavbar } from './components/BottomNavbar';
export type { BottomNavbarProps } from './components/BottomNavbar';

export { TabNav } from './components/TabNav';
export type { TabNavProps } from './components/TabNav';

export { PullToRefreshIndicator } from './components/PullToRefreshIndicator';

export * from './components/PlanningItem';
