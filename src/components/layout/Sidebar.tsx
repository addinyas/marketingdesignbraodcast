import { useState } from 'react';
import { 
  LayoutDashboard, 
  Send, 
  CalendarClock, 
  Users, 
  Calculator, 
  History, 
  MessageSquareText, 
  Bot, 
  Activity, 
  UserCircle, 
  Settings, 
  LogOut, 
  Sun, 
  Moon, 
  Palette, 
  ChevronLeft, 
  ChevronRight,
  ShieldAlert,
  Flame,
  Radio,
  X
} from 'lucide-react';
import { NavigationMenu, DesignArchetype, ThemeMode, UserProfile } from '../../types';

interface SidebarProps {
  currentMenu: NavigationMenu;
  onNavigate: (menu: NavigationMenu) => void;
  user: UserProfile;
  archetype: DesignArchetype;
  themeMode: ThemeMode;
  onToggleTheme: () => void;
  onOpenDesignModal: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar = ({
  currentMenu,
  onNavigate,
  user,
  archetype,
  themeMode,
  onToggleTheme,
  onOpenDesignModal,
  isCollapsed,
  onToggleCollapse,
  isMobileOpen = false,
  onCloseMobile
}: SidebarProps) => {
  interface MenuItem {
    id: NavigationMenu;
    label: string;
    icon: any;
    badge?: string;
    pulse?: boolean;
    description?: string;
  }

  const mainMenu: MenuItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'broadcast', label: 'Broadcast', icon: Send },
    { id: 'scheduled', label: 'Broadcast Terjadwal', icon: CalendarClock },
    { id: 'customer', label: 'Customer', icon: Users },
  ];

  const toolsMenu: MenuItem[] = [
    { id: 'calculator', label: 'Kalkulator', icon: Calculator },
    { id: 'history', label: 'History', icon: History },
    { id: 'inbox', label: 'Inbox', icon: MessageSquareText, badge: '2 Baru' },
    { id: 'ai_guide', label: 'Panduan AI', icon: Bot },
    { id: 'worker_monitor', label: 'Worker Monitor', icon: Activity, pulse: true },
  ];

  const adminMenu: MenuItem[] = [
    { id: 'settings', label: 'Settings (Profil MCE)', icon: UserCircle, description: 'Akun & Target' },
    { id: 'pengaturan', label: 'Pengaturan (Sistem WA)', icon: Settings, description: 'Engine Baileys' },
  ];

  const handleNavClick = (id: NavigationMenu) => {
    onNavigate(id);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  const renderSidebarContent = (isMobileView: boolean) => {
    const collapsed = isMobileView ? false : isCollapsed;

    return (
      <div className="flex flex-col justify-between h-full">
        <div>
          {/* Top Brand / Logo */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200/80 dark:border-slate-800/80">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white font-extrabold shadow-md shadow-blue-500/20 shrink-0">
                <span className="text-base tracking-tighter font-black">CRM</span>
              </div>
              {!collapsed && (
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-extrabold text-sm tracking-tight text-slate-900 dark:text-white truncate">
                      BROADCAST
                    </span>
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                      PRO
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate">
                    WhatsApp &amp; CRM Engine
                  </span>
                </div>
              )}
            </div>

            {isMobileView ? (
              <button
                onClick={onCloseMobile}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
                title="Tutup Menu"
              >
                <X className="w-5 h-5" />
              </button>
            ) : (
              <button
                id="toggle-sidebar-collapse-btn"
                onClick={onToggleCollapse}
                aria-label="Toggle Sidebar"
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
            )}
          </div>

          {/* Design Switcher Ribbon Pill */}
          <div className="px-3 pt-3">
            <button
              id={isMobileView ? 'mobile-design-trigger' : 'quick-design-archetype-trigger'}
              onClick={() => {
                onOpenDesignModal();
                if (isMobileView && onCloseMobile) onCloseMobile();
              }}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-all text-xs font-semibold ${
                collapsed ? 'justify-center px-2' : ''
              } bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-violet-500/10 hover:from-blue-500/20 hover:via-indigo-500/20 hover:to-violet-500/20 border-blue-500/20 text-blue-600 dark:text-blue-400 cursor-pointer min-h-[40px]`}
              title="Ganti Tema & Rekomendasi Desain"
            >
              <div className="flex items-center gap-2 truncate">
                <Palette className="w-4 h-4 text-blue-500 shrink-0" />
                {!collapsed && <span className="truncate">3 Desain Rekomendasi</span>}
              </div>
              {!collapsed && (
                <span className="px-1.5 py-0.5 text-[10px] uppercase font-bold rounded bg-blue-600 text-white">
                  Pilih
                </span>
              )}
            </button>
          </div>

          {/* Navigation Sections */}
          <div className="px-3 py-3 space-y-6 overflow-y-auto max-h-[calc(100vh-280px)]">
            {/* Menu Utama */}
            <div>
              {!collapsed && (
                <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Menu Utama
                </div>
              )}
              <div className="space-y-1">
                {mainMenu.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`nav-${item.id}${isMobileView ? '-mobile' : ''}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group cursor-pointer min-h-[44px] ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20 font-bold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                      }`}
                      title={collapsed ? item.label : undefined}
                    >
                      <Icon className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'scale-105' : 'group-hover:scale-110'}`} />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Alat & Laporan */}
            <div>
              {!collapsed && (
                <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Alat &amp; Laporan
                </div>
              )}
              <div className="space-y-1">
                {toolsMenu.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`nav-${item.id}${isMobileView ? '-mobile' : ''}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group cursor-pointer min-h-[44px] ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20 font-bold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                      }`}
                      title={collapsed ? item.label : undefined}
                    >
                      <div className="flex items-center gap-3 truncate">
                        <Icon className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'scale-105' : 'group-hover:scale-110'}`} />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </div>
                      {!collapsed && item.badge && (
                        <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500 text-white">
                          {item.badge}
                        </span>
                      )}
                      {!collapsed && item.pulse && (
                        <span className="flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Administrasi (Distinguished Settings vs Pengaturan) */}
            <div>
              {!collapsed && (
                <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Administrasi &amp; Sistem
                </div>
              )}
              <div className="space-y-1">
                {adminMenu.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`nav-${item.id}${isMobileView ? '-mobile' : ''}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group cursor-pointer min-h-[44px] ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20 font-bold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                      }`}
                      title={collapsed ? item.label : undefined}
                    >
                      <div className="flex items-center gap-3 truncate">
                        <Icon className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'scale-105' : 'group-hover:scale-110'}`} />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </div>
                      {!collapsed && item.description && (
                        <span className="text-[9px] text-slate-400 dark:text-slate-500 font-medium">
                          {item.description}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Profile & Mode Actions */}
        <div className="p-3 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2 bg-slate-50/50 dark:bg-[#0a0e1a]/50">
          {/* User Card */}
          <div
            id={`user-profile-sidebar-card${isMobileView ? '-mobile' : ''}`}
            onClick={() => handleNavClick('settings')}
            className={`flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors ${
              collapsed ? 'justify-center p-1.5' : ''
            }`}
            title={`${user.name} (${user.role})`}
          >
            <div className="relative shrink-0">
              <img
                src={user.avatarUrl}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-xl object-cover border border-slate-300 dark:border-slate-700 shadow-2xs"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900" />
            </div>
            {!collapsed && (
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xs text-slate-900 dark:text-white truncate">
                    {user.name}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  <span className="px-1 py-0.2 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-[9px]">
                    MCE
                  </span>
                  <span className="truncate">{user.kios.split(' ')[0]}</span>
                </div>
              </div>
            )}
          </div>

          {/* Theme and Logout Controls */}
          <div className="grid grid-cols-2 gap-1 pt-1">
            <button
              id={`sidebar-theme-toggle${isMobileView ? '-mobile' : ''}`}
              onClick={onToggleTheme}
              className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[40px] cursor-pointer"
              title={themeMode === 'dark' ? 'Ganti ke Light Mode' : 'Ganti ke Dark Mode'}
            >
              {themeMode === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  {!collapsed && <span>Light</span>}
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-blue-500" />
                  {!collapsed && <span>Dark</span>}
                </>
              )}
            </button>

            <button
              id={`sidebar-logout-btn${isMobileView ? '-mobile' : ''}`}
              onClick={() => alert('Sesi tersimpan aman. Untuk keluar aplikasi hubungi Admin Sistem.')}
              className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors min-h-[40px] cursor-pointer"
              title="Keluar / Logout"
            >
              <LogOut className="w-3.5 h-3.5" />
              {!collapsed && <span>Keluar</span>}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar (Sticky & Collapsible) */}
      <aside
        id="main-desktop-sidebar"
        className={`hidden md:flex flex-col justify-between transition-all duration-300 z-30 select-none ${
          isCollapsed ? 'w-20' : 'w-64'
        } border-r border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0c1222] min-h-screen shrink-0 sticky top-0 h-screen`}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Drawer (Visible when isMobileOpen is true) */}
      {isMobileOpen && (
        <div id="mobile-sidebar-drawer-container" className="fixed inset-0 z-50 md:hidden">
          {/* Dark Overlay Backdrop */}
          <div
            id="mobile-drawer-backdrop"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
          />

          {/* Slide-out Drawer Panel */}
          <div
            id="mobile-drawer-panel"
            className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-white dark:bg-[#0c1222] shadow-2xl border-r border-slate-200/80 dark:border-slate-800/80 z-50 animate-in slide-in-from-left duration-250 flex flex-col"
          >
            {renderSidebarContent(true)}
          </div>
        </div>
      )}
    </>
  );
};
