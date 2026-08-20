import { useState, useEffect } from 'react';
import { 
  Bell, 
  Search, 
  Palette, 
  Wifi, 
  WifiOff, 
  Smartphone, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertTriangle,
  QrCode,
  RefreshCw,
  ExternalLink,
  ChevronDown,
  Sparkles,
  Zap,
  Info,
  Menu
} from 'lucide-react';
import { NavigationMenu, DesignArchetype, ThemeMode, NotificationItem } from '../../types';
import { designArchetypes } from '../../data/mockData';

interface NavbarProps {
  currentMenu: NavigationMenu;
  onNavigate: (menu: NavigationMenu) => void;
  archetype: DesignArchetype;
  onSelectArchetype: (archetype: DesignArchetype) => void;
  onOpenDesignModal: () => void;
  notifications: NotificationItem[];
  onMarkNotificationRead: (id: string) => void;
  onQuickBroadcast: () => void;
  onToggleMobileSidebar?: () => void;
}

export const Navbar = ({
  currentMenu,
  onNavigate,
  archetype,
  onSelectArchetype,
  onOpenDesignModal,
  notifications,
  onMarkNotificationRead,
  onQuickBroadcast,
  onToggleMobileSidebar
}: NavbarProps) => {
  const [currentDateStr, setCurrentDateStr] = useState<string>(() => {
    const now = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
  });
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [waConnected, setWaConnected] = useState(true);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const currentArchInfo = designArchetypes.find((a) => a.id === archetype) || designArchetypes[0];

  const getMenuTitle = (menu: NavigationMenu) => {
    switch (menu) {
      case 'dashboard':
        return { title: 'Dashboard Ringkasan', desc: 'Pantau progress broadcast WhatsApp Anda secara real-time' };
      case 'broadcast':
        return { title: 'Broadcast Pesan', desc: 'Buat template dan kirim pesan promosi & tagihan ke customer' };
      case 'scheduled':
        return { title: 'Broadcast Terjadwal & Auto Reply', desc: 'Atur jadwal otomatis dan aturan anti-spam Meta AI' };
      case 'customer':
        return { title: 'Customer Management', desc: 'Kelola data prospek, NMC, REFI, dan plafon kredit' };
      case 'calculator':
        return { title: 'Kalkulator Angsuran & Simulasi', desc: 'Hitung angsuran, pelunasan nego, dan format pesan WhatsApp' };
      case 'history':
        return { title: 'Broadcast History', desc: 'Riwayat pengiriman broadcast WhatsApp dan status audit' };
      case 'inbox':
        return { title: 'Inbox Chat Customer', desc: 'Dua arah percakapan WhatsApp & rekomendasi balasan AI' };
      case 'ai_guide':
        return { title: 'Panduan & Engine AI', desc: 'Konfigurasi Ollama, auto-reply cerdas & lead scoring' };
      case 'worker_monitor':
        return { title: 'Monitor Worker & Queue', desc: 'Pantau antrian latar belakang dan health status worker WA' };
      case 'settings':
        return { title: 'Profil Petugas MCE/NPO', desc: 'Kelola akun, Kios Pasar Telo 40272, dan kredensial' };
      case 'pengaturan':
        return { title: 'Pengaturan Sistem & WhatsApp', desc: 'Koneksi WhatsApp Web, notifikasi putus, dan parameter' };
      default:
        return { title: 'Broadcast & CRM Pro', desc: 'Sistem Pembiayaan & Automasi Pesan' };
    }
  };

  const { title, desc } = getMenuTitle(currentMenu);

  return (
    <>
      <header
        id="top-navbar"
        className="sticky top-0 z-20 h-16 bg-white/90 dark:bg-[#0c1222]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 transition-colors"
      >
        {/* Left Title & Breadcrumb + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {/* Mobile Hamburger Toggle Button */}
          {onToggleMobileSidebar && (
            <button
              id="mobile-hamburger-btn"
              onClick={onToggleMobileSidebar}
              className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              title="Buka Menu Navigasi"
              aria-label="Buka Menu Navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate">
                {title}
              </h1>
              <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                <Clock className="w-3 h-3 text-blue-500" />
                {currentDateStr}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate hidden sm:block">
              {desc}
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* WhatsApp Connection Status Pill (Desktop & Tablet only to avoid crowding mobile menu) */}
          <button
            id="wa-connection-status-pill"
            onClick={() => setIsQrModalOpen(true)}
            className={`hidden md:flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              waConnected
                ? 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                : 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border-rose-500/20'
            }`}
            title="Klik untuk melihat status / hubungkan ulang WhatsApp Web"
          >
            {waConnected ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>WA Terhubung (0855...)</span>
              </>
            ) : (
              <>
                <WifiOff className="w-3.5 h-3.5 text-rose-500" />
                <span>WA Terputus</span>
              </>
            )}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              id="navbar-notifications-btn"
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
              title="Notifikasi Sistem"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                </span>
              )}
            </button>

            {isNotifOpen && (
              <div
                id="notifications-dropdown-menu"
                className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-[#0f172a] rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
              >
                <div className="px-4 pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">Notifikasi Aktivitas</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    {unreadCount} Baru
                  </span>
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => onMarkNotificationRead(n.id)}
                      className={`p-3 text-xs transition-colors cursor-pointer ${
                        !n.read
                          ? 'bg-blue-50/40 dark:bg-blue-950/20'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {n.type === 'warning' ? (
                          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        ) : n.type === 'success' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        ) : (
                          <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-slate-900 dark:text-slate-100">{n.title}</p>
                          <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">{n.message}</p>
                          <span className="text-[10px] text-slate-400 mt-1 inline-block">{n.timestamp}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Broadcast Button */}
          <button
            id="navbar-quick-broadcast-btn"
            onClick={onQuickBroadcast}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-sm shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Kirim Broadcast</span>
          </button>
        </div>
      </header>

      {/* WhatsApp Web Reconnect Modal */}
      {isQrModalOpen && (
        <div id="wa-qr-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white dark:bg-[#0f172a] rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Status WhatsApp Web Baileys</h3>
                  <p className="text-xs text-slate-500">Kios Pasar Telo (40272)</p>
                </div>
              </div>
              <button
                onClick={() => setIsQrModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-center mb-4">
              <div className="inline-flex p-3 rounded-2xl bg-white dark:bg-slate-800 shadow-xs border border-slate-200 dark:border-slate-700 mb-3">
                <QrCode className="w-36 h-36 text-slate-900 dark:text-white" />
              </div>
              <div className="flex items-center justify-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                Sesi Aktif: +62 855-2626-2970
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Engine WA otomatis menjaga koneksi tetap hidup (Keep-Alive WebSocket) untuk pengiriman broadcast tanpa delay.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setWaConnected(!waConnected);
                  alert(waConnected ? 'Koneksi WA diputus untuk simulasi reconnect.' : 'Koneksi WA berhasil dihubungkan ulang!');
                }}
                className="flex-1 py-2 px-3 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                {waConnected ? 'Simulasi Putus' : 'Hubungkan Ulang'}
              </button>
              <button
                onClick={() => setIsQrModalOpen(false)}
                className="flex-1 py-2 px-3 text-xs font-bold rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
