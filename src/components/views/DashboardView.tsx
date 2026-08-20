import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Send, 
  Clock, 
  CheckCircle2, 
  AlertOctagon, 
  Zap, 
  RefreshCw, 
  TrendingUp, 
  ArrowRight, 
  RotateCcw, 
  Sparkles, 
  Layers, 
  Share2, 
  Play, 
  Pause,
  Filter,
  Check,
  ChevronRight,
  Calculator,
  MessageSquareText,
  AlertTriangle,
  CalendarClock,
  History,
  Bot,
  Activity,
  UserCircle,
  Settings,
  Smartphone,
  Wifi,
  LayoutGrid,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { NavigationMenu, DesignArchetype, ThemeMode, UserProfile } from '../../types';
import { designArchetypes, mockBroadcastHistory } from '../../data/mockData';
import { DesktopBroadcastAnalytics } from '../dashboard/DesktopBroadcastAnalytics';
import confetti from 'canvas-confetti';

interface DashboardViewProps {
  user: UserProfile;
  archetype: DesignArchetype;
  themeMode: ThemeMode;
  onNavigate: (menu: NavigationMenu) => void;
  onOpenDesignModal: () => void;
}

export const DashboardView = ({
  user,
  archetype,
  themeMode,
  onNavigate,
  onOpenDesignModal
}: DashboardViewProps) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [broadcastProgress, setBroadcastProgress] = useState(40);
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [retryingId, setRetryingId] = useState<string | null>(null);
  const [recentActivities, setRecentActivities] = useState(mockBroadcastHistory);

  const currentArch = designArchetypes.find((a) => a.id === archetype) || designArchetypes[0];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  const handleRetrySingle = (id: string) => {
    setRetryingId(id);
    setTimeout(() => {
      setRecentActivities((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, status: 'DELIVERED', sentAt: 'Baru saja' }
            : item
        )
      );
      setRetryingId(null);
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 }
      });
    }, 800);
  };

  const handleRetryAllFailed = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setRecentActivities((prev) =>
        prev.map((item) =>
          item.status === 'FAILED'
            ? { ...item, status: 'DELIVERED', sentAt: 'Baru saja' }
            : item
        )
      );
      setIsRefreshing(false);
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.6 }
      });
    }, 1000);
  };

  const recentChatsWidget = (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <MessageSquareText className="w-4 h-4 text-amber-500" />
          Chat Belum Terbaca
        </h3>
        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400">
          3 Pesan Baru
        </span>
      </div>
      <div className="space-y-3 flex-1">
        {[
          { name: 'Budi Santoso', time: '10:42', msg: 'Baik pak, saya usahakan sore ini.', badge: 'Otomatis', colorClass: 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400' },
          { name: 'Siti Aminah', time: '09:15', msg: 'Bisa minta rincian pelunasannya?', badge: 'Nego', colorClass: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400' },
          { name: 'Agus Wijaya', time: 'Kemarin', msg: 'Maaf telat, besok pagi saya transfer.', badge: 'Janji Bayar', colorClass: 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400' },
        ].map((chat, idx) => (
          <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/50 dark:hover:bg-slate-800 transition-colors cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700" onClick={() => onNavigate('inbox')}>
            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center shrink-0">
              <UserCircle className="w-5 h-5 text-slate-500 dark:text-slate-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{chat.name}</p>
                <span className="text-[10px] font-medium text-slate-500">{chat.time}</span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 truncate mt-0.5">{chat.msg}</p>
              <div className="mt-1.5">
                <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-semibold ${chat.colorClass}`}>
                  {chat.badge}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button 
        onClick={() => onNavigate('inbox')}
        className="mt-4 w-full py-2 rounded-lg text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors"
      >
        Lihat Semua Chat
      </button>
    </div>
  );

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Hero Welcome Banner (Compact & Streamlined) */}
      <div
        id="hero-welcome-card"
        className={`relative overflow-hidden rounded-2xl p-4 sm:p-5 transition-all ${
          archetype === 'obsidian-fintech'
            ? 'bg-gradient-to-r from-[#0d1829] via-[#0f223a] to-[#0d1829] border border-zinc-800'
            : archetype === 'nordic-minimal'
            ? 'bg-gradient-to-r from-stone-900 via-neutral-800 to-zinc-900 text-white border border-stone-800'
            : 'bg-gradient-to-r from-blue-700 via-indigo-600 to-sky-600 text-white shadow-md shadow-blue-500/10'
        }`}
      >
        {/* Background glow lines */}
        <div className="absolute -right-16 -top-16 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold text-blue-100/90 mb-0.5">
              <span>🌙 Selamat Datang</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              {user.name}
            </h2>
            <p className="text-xs text-blue-100/90 mt-0.5">
              Kelola &amp; pantau antrian broadcast WhatsApp secara real-time.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              id="refresh-dashboard-btn"
              onClick={handleRefresh}
              className="py-2 px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white backdrop-blur-xs transition-all flex items-center gap-1.5 text-xs font-semibold"
              title="Perbarui Data"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              id="quick-start-broadcast-btn"
              onClick={() => onNavigate('broadcast')}
              className="py-2 px-3.5 rounded-xl bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs shadow-sm transition-all flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              Mulai Broadcast
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Broadcast Analytics & Recent Chats (Tampilan Desktop) */}
      <div className="hidden md:grid md:grid-cols-12 gap-6">
        <div className="md:col-span-8 lg:col-span-8">
          <DesktopBroadcastAnalytics 
            archetype={archetype}
            onNavigate={onNavigate}
          />
        </div>
        <div className="md:col-span-4 lg:col-span-4">
          {recentChatsWidget}
        </div>
      </div>

      {/* Mobile-First Quick Features Launcher Grid (Hanya Muncul di Tampilan Layar HP/Mobile) */}
      <div className="block md:hidden p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Menu Utama
          </h3>
          <div className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Terhubung</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 gap-2.5 sm:gap-3">
          {/* 1. Broadcast Pesan */}
          <button
            onClick={() => onNavigate('broadcast')}
            className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50/40 dark:from-slate-900/90 dark:to-blue-950/30 border border-blue-100 dark:border-blue-900/40 hover:border-blue-400 dark:hover:border-blue-700 text-left transition-all group cursor-pointer active:scale-95 shadow-2xs min-h-[76px]"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg bg-blue-600 text-white shadow-xs group-hover:scale-105 transition-transform">
                <Send className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-600 dark:text-blue-400">
                Kirim
              </span>
            </div>
            <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
              Broadcast Pesan
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
              Pesan WA massal
            </div>
          </button>

          {/* 2. Customer Management */}
          <button
            onClick={() => onNavigate('customer')}
            className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-violet-50 to-purple-50/40 dark:from-slate-900/90 dark:to-purple-950/30 border border-violet-100 dark:border-violet-900/40 hover:border-violet-400 dark:hover:border-violet-700 text-left transition-all group cursor-pointer active:scale-95 shadow-2xs min-h-[76px]"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg bg-violet-600 text-white shadow-xs group-hover:scale-105 transition-transform">
                <Users className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-violet-500/15 text-violet-600 dark:text-violet-400 font-mono">
                1,457
              </span>
            </div>
            <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-violet-600 transition-colors">
              Data Nasabah
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
              Skor CORI &amp; OTR
            </div>
          </button>

          {/* 3. Kalkulator Pinjaman */}
          <button
            onClick={() => onNavigate('calculator')}
            className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50/40 dark:from-slate-900/90 dark:to-emerald-950/30 border border-emerald-100 dark:border-emerald-900/40 hover:border-emerald-400 dark:hover:border-emerald-700 text-left transition-all group cursor-pointer active:scale-95 shadow-2xs min-h-[76px]"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg bg-emerald-600 text-white shadow-xs group-hover:scale-105 transition-transform">
                <Calculator className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                Hitung
              </span>
            </div>
            <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
              Kalkulator Pinjaman
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
              Simulasi &amp; pelunasan
            </div>
          </button>

          {/* 4. Inbox Chat */}
          <button
            onClick={() => onNavigate('inbox')}
            className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50/40 dark:from-slate-900/90 dark:to-amber-950/30 border border-amber-100 dark:border-amber-900/40 hover:border-amber-400 dark:hover:border-amber-700 text-left transition-all group cursor-pointer active:scale-95 shadow-2xs min-h-[76px]"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg bg-amber-500 text-white shadow-xs group-hover:scale-105 transition-transform">
                <MessageSquareText className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-400">
                3 Chat
              </span>
            </div>
            <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-amber-600 transition-colors">
              Inbox WhatsApp
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
              Chat 2-arah &amp; AI
            </div>
          </button>

        </div>
      </div>

      {/* Mobile Single Performance Summary Card (Hanya ditampilkan pada Mobile/Layar Kecil) */}
      <div className="block md:hidden p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Ringkasan Performa
          </h3>
          <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold bg-indigo-50 dark:bg-indigo-500/10 px-2 py-0.5 rounded-full flex items-center">
            <Zap className="w-3 h-3 mr-1" /> 63 Hari Ini
          </span>
        </div>
        
        <div className="flex items-end justify-between mb-2">
          <div>
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white leading-none">620</span>
            <span className="text-[10px] font-semibold text-slate-500 ml-1">/ 1.457 terkirim</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">42.5%</span>
            <span className="text-[9px] text-emerald-600 dark:text-emerald-400 flex items-center">
              <ArrowUpRight className="w-2.5 h-2.5 mr-0.5" /> +12.5%
            </span>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex mb-3 border border-slate-200/50 dark:border-slate-700/50">
          <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: '42.5%' }}></div>
        </div>
        
        <div className="flex items-center justify-between text-[10px]">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-amber-500 shadow-sm"></div>
            <span className="font-medium text-slate-600 dark:text-slate-400">874 Antrian</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-sm"></div>
            <span className="font-medium text-slate-600 dark:text-slate-400">Total Target</span>
          </div>
        </div>
      </div>

      {/* Mobile Recent Chats (Hanya Muncul di Tampilan Layar HP/Mobile) */}
      <div className="block md:hidden">
        {recentChatsWidget}
      </div>

      {/* Borrowed Data Announcement Banner (from screenshot) */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400">
            <Share2 className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>921 Data Dipinjam Siap Follow-Up</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Dialokasikan dari rekan: <span className="font-semibold text-slate-700 dark:text-slate-300">PUTRI YUNIATI, FIRTA DWI ANGGRAENI</span>
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('customer')}
          className="px-3 py-1.5 rounded-xl text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors flex items-center gap-1 shrink-0"
        >
          Lihat Nasabah <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Broadcast Progress Pipeline Section */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              Progress Broadcast Batch Saat Ini
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Simulasi pengiriman batch rotasi anti-spam WhatsApp
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold font-mono text-slate-900 dark:text-white">
              583 / 1,457 pelanggan
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400">
              {broadcastProgress}% Selesai
            </span>
          </div>
        </div>

        {/* Custom Modern Progress Bar with Segmented Gradient */}
        <div className="relative w-full h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-400 transition-all duration-500 shadow-sm"
            style={{ width: `${broadcastProgress}%` }}
          />
        </div>

        {/* Progress Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800/60">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> 583 Berhasil
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span> 50 Gagal
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-400"></span> 824 Menunggu
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setBroadcastProgress((prev) => Math.min(100, prev + 10));
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold"
            >
              + Simulasikan 10%
            </button>
            <button
              onClick={() => onNavigate('worker_monitor')}
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1"
            >
              Buka Worker Monitor <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Row 3: Broadcast Terakhir & Ringkasan Status Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Broadcast Terakhir */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Send className="w-4 h-4 text-blue-500" />
                Broadcast Terakhir
              </h3>
              <span className="text-[11px] font-semibold text-slate-400">Log Real-time</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/70">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    SRI UNTUNG
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-2">
                    <span>VARIO 125 CBS</span>
                    <span>&bull;</span>
                    <span>10 Agu 2026, 17.30</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 flex items-center gap-1">
                  <AlertOctagon className="w-3 h-3" />
                  Gagal
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-2 bg-white dark:bg-slate-800/80 p-2.5 rounded-lg border border-slate-200/60 dark:border-slate-700/60 font-mono">
                Penyebab: WhatsApp session disconnected. Nomor tidak aktif di sesi Baileys.
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex justify-end">
            <button
              onClick={() => handleRetrySingle('h1')}
              disabled={retryingId === 'h1'}
              className="px-4 py-1.5 rounded-xl text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 shadow-sm hover:bg-blue-100 dark:text-blue-400 dark:bg-blue-500/10 dark:border-blue-500/30 dark:hover:bg-blue-500/20 transition-all flex items-center gap-1.5"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${retryingId === 'h1' ? 'animate-spin' : ''}`} />
              Kirim Ulang Pesan
            </button>
          </div>
        </div>

        {/* Ringkasan Status (Circular Gauges / Donut) */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-500" />
              Ringkasan Status Pengiriman
            </h3>
            <span className="text-[11px] font-semibold text-slate-400">Total 1,457 Pesan</span>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center py-2">
            {/* Terkirim */}
            <div className="flex flex-col items-center">
              <div className="relative w-18 h-18 sm:w-20 sm:h-20 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100 dark:text-slate-800"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-emerald-500"
                    strokeDasharray="42.5, 100"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute text-xs sm:text-sm font-black font-mono text-slate-900 dark:text-white">
                  42.5%
                </span>
              </div>
              <span className="text-xs font-bold text-slate-900 dark:text-white mt-2">Terkirim</span>
              <span className="text-[11px] text-slate-500">620 pesan</span>
            </div>

            {/* Gagal */}
            <div className="flex flex-col items-center">
              <div className="relative w-18 h-18 sm:w-20 sm:h-20 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100 dark:text-slate-800"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-rose-500"
                    strokeDasharray="3.4, 100"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute text-xs sm:text-sm font-black font-mono text-slate-900 dark:text-white">
                  3.4%
                </span>
              </div>
              <span className="text-xs font-bold text-slate-900 dark:text-white mt-2">Gagal</span>
              <span className="text-[11px] text-slate-500">50 pesan</span>
            </div>

            {/* Belum Kirim */}
            <div className="flex flex-col items-center">
              <div className="relative w-18 h-18 sm:w-20 sm:h-20 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100 dark:text-slate-800"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-amber-500"
                    strokeDasharray="54.1, 100"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute text-xs sm:text-sm font-black font-mono text-slate-900 dark:text-white">
                  54.1%
                </span>
              </div>
              <span className="text-xs font-bold text-slate-900 dark:text-white mt-2">Belum Kirim</span>
              <span className="text-[11px] text-slate-500">874 tersisa</span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: Aktivitas Terbaru Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-500" />
              Aktivitas Pengiriman Terbaru
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Audit log pengiriman pesan WhatsApp secara realtime
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleRetryAllFailed}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 border border-rose-500/20 transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Kirim Ulang Semua Gagal (50)
            </button>
            <button
              onClick={() => onNavigate('history')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              Semua Riwayat
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3 px-3">Pelanggan</th>
                <th className="pb-3 px-3">Unit Kendaraan</th>
                <th className="pb-3 px-3">Status</th>
                <th className="pb-3 px-3">Waktu</th>
                <th className="pb-3 px-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {recentActivities.slice(0, 5).map((act) => (
                <tr key={act.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-3">
                    <div className="font-bold text-slate-900 dark:text-white">{act.customerName}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{act.phone}</div>
                  </td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-300 font-medium">
                    {act.motorType}
                  </td>
                  <td className="py-3 px-3">
                    {act.status === 'DELIVERED' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        Terkirim
                      </span>
                    ) : act.status === 'FAILED' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                        <AlertOctagon className="w-3 h-3" />
                        Gagal
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        <Clock className="w-3 h-3" />
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-slate-500 dark:text-slate-400">
                    {act.sentAt}
                  </td>
                  <td className="py-3 px-3 text-right">
                    {act.status === 'FAILED' ? (
                      <button
                        onClick={() => handleRetrySingle(act.id)}
                        disabled={retryingId === act.id}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors inline-flex items-center gap-1"
                      >
                        <RotateCcw className={`w-3 h-3 ${retryingId === act.id ? 'animate-spin' : ''}`} />
                        Retry
                      </button>
                    ) : (
                      <button
                        onClick={() => onNavigate('inbox')}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors inline-flex items-center gap-1"
                      >
                        <MessageSquareText className="w-3 h-3" />
                        Chat
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row 5: Response Rate 14 Hari Terakhir (from screenshot) */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              Response Rate Broadcast (14 Hari Terakhir)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tingkat konversi pesan broadcast yang dibalas oleh customer
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-900/60">
            14 Hari Terakhir
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Send className="w-3.5 h-3.5 text-blue-500" /> Terkirim
            </div>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-2">
              620
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Pesan sukses terkirim</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <MessageSquareText className="w-3.5 h-3.5 text-emerald-500" /> Dibalas Customer
            </div>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-2">
              48
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Respon aktif bertanya plafon / dana</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-indigo-500" /> Rata-rata Konversi
            </div>
            <div className="text-2xl font-black font-mono text-blue-600 dark:text-blue-400 mt-2">
              7.74%
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Sangat baik untuk kampanye REFI</p>
          </div>
        </div>
      </div>
    </div>
  );
};
