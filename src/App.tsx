import { useState, useEffect } from 'react';
import { 
  NavigationMenu, 
  DesignArchetype, 
  ThemeMode, 
  UserProfile, 
  NotificationItem 
} from './types';
import { currentUser, mockNotifications, designArchetypes } from './data/mockData';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { DesignComparisonModal } from './components/common/DesignComparisonModal';
import { DashboardView } from './components/views/DashboardView';
import { BroadcastView } from './components/views/BroadcastView';
import { ScheduledBroadcastView } from './components/views/ScheduledBroadcastView';
import { CustomerView } from './components/views/CustomerView';
import { CalculatorView } from './components/views/CalculatorView';
import { HistoryView } from './components/views/HistoryView';
import { InboxView } from './components/views/InboxView';
import { WorkerMonitorView } from './components/views/WorkerMonitorView';
import { ProfileSettingsView } from './components/views/ProfileSettingsView';
import { SystemSettingsView } from './components/views/SystemSettingsView';
import { AiGuideView } from './components/views/AiGuideView';

export function App() {
  const [currentMenu, setCurrentMenu] = useState<NavigationMenu>('dashboard');
  const [archetype, setArchetype] = useState<DesignArchetype>('slate-precision');
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [user, setUser] = useState<UserProfile>(currentUser);
  const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);
  const [isDesignModalOpen, setIsDesignModalOpen] = useState<boolean>(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Sync theme to root html element for Tailwind dark mode
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [themeMode]);

  const handleToggleTheme = () => {
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const renderActiveView = () => {
    switch (currentMenu) {
      case 'dashboard':
        return (
          <DashboardView
            user={user}
            archetype={archetype}
            themeMode={themeMode}
            onNavigate={setCurrentMenu}
            onOpenDesignModal={() => setIsDesignModalOpen(true)}
          />
        );
      case 'broadcast':
        return <BroadcastView user={user} />;
      case 'scheduled':
        return <ScheduledBroadcastView />;
      case 'customer':
        return <CustomerView />;
      case 'calculator':
        return <CalculatorView />;
      case 'history':
        return <HistoryView />;
      case 'inbox':
        return <InboxView />;
      case 'ai_guide':
        return <AiGuideView />;
      case 'worker_monitor':
        return <WorkerMonitorView />;
      case 'settings':
        return <ProfileSettingsView user={user} onUpdateUser={setUser} />;
      case 'pengaturan':
        return <SystemSettingsView />;
      default:
        return (
          <DashboardView
            user={user}
            archetype={archetype}
            themeMode={themeMode}
            onNavigate={setCurrentMenu}
            onOpenDesignModal={() => setIsDesignModalOpen(true)}
          />
        );
    }
  };

  return (
    <div
      id="app-root-container"
      className={`min-h-screen flex transition-colors duration-300 font-sans ${
        themeMode === 'dark' ? 'bg-[#080d1a] text-slate-100' : 'bg-[#f8fafc] text-slate-800'
      }`}
    >
      {/* Dynamic Sidebar Navigation (Desktop Collapsible & Mobile Drawer) */}
      <Sidebar
        currentMenu={currentMenu}
        onNavigate={setCurrentMenu}
        user={user}
        archetype={archetype}
        themeMode={themeMode}
        onToggleTheme={handleToggleTheme}
        onOpenDesignModal={() => setIsDesignModalOpen(true)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Sticky Top Header & Status Navbar */}
        <Navbar
          currentMenu={currentMenu}
          onNavigate={setCurrentMenu}
          archetype={archetype}
          onSelectArchetype={setArchetype}
          onOpenDesignModal={() => setIsDesignModalOpen(true)}
          notifications={notifications}
          onMarkNotificationRead={handleMarkNotificationRead}
          onQuickBroadcast={() => setCurrentMenu('broadcast')}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
        />

        {/* Dynamic Main Workspace Container with Mobile Friendly Padding */}
        <main
          id="main-viewport"
          className="flex-1 p-3 sm:p-5 lg:p-8 max-w-7xl w-full mx-auto"
        >
          {renderActiveView()}
        </main>
      </div>

      {/* 3 Design Archetypes Comparison & Picker Modal */}
      <DesignComparisonModal
        isOpen={isDesignModalOpen}
        onClose={() => setIsDesignModalOpen(false)}
        currentArchetype={archetype}
        onSelectArchetype={setArchetype}
        themeMode={themeMode}
        onToggleTheme={handleToggleTheme}
      />
    </div>
  );
}

export default App;
