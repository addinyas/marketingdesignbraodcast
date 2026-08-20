import { useState } from 'react';
import { 
  Users, 
  Send, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  BarChart3, 
  ArrowUpRight, 
  Layers, 
  Calendar,
  MessageSquare,
  Sparkles,
  Zap,
  Info
} from 'lucide-react';
import { DesignArchetype } from '../../types';

interface DesktopBroadcastAnalyticsProps {
  archetype: DesignArchetype;
  onNavigate: (menu: any) => void;
}

interface HourlyData {
  time: string;
  today: number;
  yesterday: number;
  label: string;
}

interface DailyData {
  day: string;
  date: string;
  sent: number;
  target: number;
  isToday?: boolean;
}

export const DesktopBroadcastAnalytics = ({
  archetype,
  onNavigate
}: DesktopBroadcastAnalyticsProps) => {
  const [viewMode, setViewMode] = useState<'hourly' | 'daily'>('hourly');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Status Data
  const totalDitugaskan = 1457;
  const sudahBroadcast = 620;
  const belumBroadcast = totalDitugaskan - sudahBroadcast; // 837
  const percentSudah = ((sudahBroadcast / totalDitugaskan) * 100).toFixed(1); // 42.5%
  const percentBelum = ((belumBroadcast / totalDitugaskan) * 100).toFixed(1); // 57.5%

  // Comparison Metrics: Today vs Yesterday
  const todayTotal = 620;
  const yesterdayTotal = 485;
  const diffCount = todayTotal - yesterdayTotal; // +135
  const diffPercent = (((todayTotal - yesterdayTotal) / yesterdayTotal) * 100).toFixed(1); // +27.8%
  
  const todayResponseRate = 78.4;
  const yesterdayResponseRate = 68.2;
  const responseDiff = (todayResponseRate - yesterdayResponseRate).toFixed(1); // +10.2%

  const todayDeliveryRate = 98.4;

  // Hourly Breakdown Data
  const hourlyData: HourlyData[] = [
    { time: '08:00', today: 45, yesterday: 30, label: 'Pagi Awal' },
    { time: '10:00', today: 110, yesterday: 85, label: 'Puncak Pagi' },
    { time: '12:00', today: 95, yesterday: 70, label: 'Siang Istirahat' },
    { time: '14:00', today: 140, yesterday: 105, label: 'Puncak Siang' },
    { time: '16:00', today: 125, yesterday: 110, label: 'Sore Nego' },
    { time: '18:00', today: 75, yesterday: 55, label: 'Senja Follow-up' },
    { time: '20:00', today: 30, yesterday: 30, label: 'Malam Closing' }
  ];

  // Daily Breakdown Data (7 Hari Terakhir)
  const dailyData: DailyData[] = [
    { day: 'Kam', date: '14 Agu', sent: 380, target: 500 },
    { day: 'Jum', date: '15 Agu', sent: 420, target: 500 },
    { day: 'Sab', date: '16 Agu', sent: 290, target: 400 },
    { day: 'Min', date: '17 Agu', sent: 180, target: 300 },
    { day: 'Sen', date: '18 Agu', sent: 410, target: 500 },
    { day: 'Sel', date: '19 Agu', sent: 485, target: 500 },
    { day: 'Rab', date: '20 Agu', sent: 620, target: 700, isToday: true }
  ];

  const maxHourlyVal = Math.max(...hourlyData.map(d => Math.max(d.today, d.yesterday)), 150);
  const maxDailyVal = Math.max(...dailyData.map(d => d.sent), 700);

  return (
    <div 
      id="desktop-broadcast-analytics-card"
      className="p-5 lg:p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/90 dark:border-slate-800/90 shadow-xs space-y-6"
    >
      {/* Header & View Switcher */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-600 text-white shadow-xs">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Analisis &amp; Perbandingan Broadcast
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                LIVE METRICS
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Distribusi status nasabah dan tren pengiriman pesan hari ini dibanding hari sebelumnya
            </p>
          </div>
        </div>

        {/* Action & Toggle Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 flex items-center gap-1 text-xs">
            <button
              onClick={() => setViewMode('hourly')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
                viewMode === 'hourly'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              Per Jam (Hari Ini vs Kemarin)
            </button>
            <button
              onClick={() => setViewMode('daily')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
                viewMode === 'daily'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              Tren 7 Hari Terakhir
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Status Distribution Cards (Ditugaskan, Sudah Broadcast, Belum Broadcast) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Ditugaskan */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 transition-all hover:border-blue-300 dark:hover:border-blue-700">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
              1. Total Ditugaskan
            </span>
            <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white tracking-tight">
              {totalDitugaskan.toLocaleString('id-ID')}
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400">
              100% Target
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            Total database kontak nasabah aktif
          </p>
        </div>

        {/* 2. Sudah Broadcast */}
        <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/40 transition-all hover:border-emerald-400">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              2. Sudah Broadcast
            </span>
            <div className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400 tracking-tight">
              {sudahBroadcast.toLocaleString('id-ID')}
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
              {percentSudah}% Selesai
            </span>
          </div>
          <p className="mt-1 text-[11px] text-emerald-700/80 dark:text-emerald-400/80">
            Pesan terkirim sukses via WhatsApp
          </p>
        </div>

        {/* 3. Belum Broadcast */}
        <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 transition-all hover:border-amber-400">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              3. Belum Broadcast
            </span>
            <div className="p-1.5 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold font-mono text-amber-600 dark:text-amber-400 tracking-tight">
              {belumBroadcast.toLocaleString('id-ID')}
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300">
              {percentBelum}% Antrian
            </span>
          </div>
          <p className="mt-1 text-[11px] text-amber-700/80 dark:text-amber-400/80">
            Siap untuk pengiriman batch selanjutnya
          </p>
        </div>
      </div>

      {/* Visual Status Progress Multi-Segment Bar */}
      <div className="p-4 rounded-xl bg-slate-50/70 dark:bg-slate-900/40 border border-slate-200/70 dark:border-slate-800">
        <div className="flex items-center justify-between text-xs font-semibold mb-2 text-slate-700 dark:text-slate-300">
          <span>Progres Distribusi Keseluruhan Kontak</span>
          <span className="font-mono text-slate-500">{sudahBroadcast} dari {totalDitugaskan} Kontak Selesai ({percentSudah}%)</span>
        </div>
        
        {/* Progress bar */}
        <div className="h-3.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden flex p-0.5 gap-1">
          <div 
            style={{ width: `${percentSudah}%` }} 
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-700 relative group cursor-pointer"
            title={`Sudah Broadcast: ${sudahBroadcast} (${percentSudah}%)`}
          />
          <div 
            style={{ width: `${percentBelum}%` }} 
            className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-700 relative group cursor-pointer"
            title={`Belum Broadcast: ${belumBroadcast} (${percentBelum}%)`}
          />
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between text-[11px] mt-2.5 pt-1 text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              Sudah Broadcast ({percentSudah}%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              Belum Broadcast ({percentBelum}%)
            </span>
          </div>
          <span className="font-medium text-blue-600 dark:text-blue-400">
            Sisa antrian: {belumBroadcast} nasabah
          </span>
        </div>
      </div>

      {/* Main Comparison Section: Hari Ini vs Hari Sebelumnya */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        {/* Left Column: Metrics Comparison Box (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-4 rounded-xl bg-gradient-to-br from-blue-50/80 via-indigo-50/40 to-slate-50 dark:from-slate-900/90 dark:via-blue-950/20 dark:to-slate-900 border border-blue-100 dark:border-blue-900/50">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Perbandingan Broadcast
              </span>
              <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                <TrendingUp className="w-3.5 h-3.5" />
                +{diffPercent}%
              </span>
            </div>

            {/* Volume Stats */}
            <div className="space-y-3">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700">
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Hari Ini (Aktif)
                  </div>
                  <div className="text-xl font-extrabold font-mono text-blue-600 dark:text-blue-400">
                    {todayTotal} <span className="text-xs font-sans text-slate-500 font-normal">Pesan</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                    Sukses {todayDeliveryRate}%
                  </div>
                  <div className="text-[11px] text-slate-500">
                    610 Terkirim
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/60 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Hari Sebelumnya (Kemarin)
                  </div>
                  <div className="text-lg font-bold font-mono text-slate-700 dark:text-slate-300">
                    {yesterdayTotal} <span className="text-xs font-sans text-slate-500 font-normal">Pesan</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-500 font-semibold">
                    Sukses 96.9%
                  </div>
                  <div className="text-[11px] text-slate-400">
                    470 Terkirim
                  </div>
                </div>
              </div>
            </div>

            {/* Growth Difference Badge */}
            <div className="mt-3 pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-400">Peningkatan Volume:</span>
              <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                +{diffCount} Pesan (+{diffPercent}%)
              </span>
            </div>
          </div>

          {/* Response Rate Comparison Box */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-blue-500" />
                Tingkat Respon Nasabah
              </span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                +{responseDiff}%
              </span>
            </div>
            
            <div className="flex items-baseline justify-between mt-1">
              <div>
                <span className="text-xl font-extrabold font-mono text-slate-900 dark:text-white">
                  {todayResponseRate}%
                </span>
                <span className="text-[11px] text-slate-500 ml-1.5">(486 respon)</span>
              </div>
              <span className="text-[11px] text-slate-500">Kemarin: {yesterdayResponseRate}%</span>
            </div>

            {/* Response Rate Progress Bar */}
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full mt-2 overflow-hidden">
              <div 
                style={{ width: `${todayResponseRate}%` }} 
                className="h-full bg-blue-600 rounded-full transition-all duration-500"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Visual Comparison Chart (8 cols) */}
        <div className="lg:col-span-8 p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
          <div>
            {/* Chart Title & Legend */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  {viewMode === 'hourly' ? 'Distribusi Pengiriman Per Jam (Hari Ini vs Kemarin)' : 'Tren Harian Broadcast (7 Hari Terakhir)'}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {viewMode === 'hourly' 
                    ? 'Arahkan kursor pada batang grafik untuk rincian per jam'
                    : 'Performa pengiriman harian terhadap target operasional'}
                </p>
              </div>

              {/* Chart Legend */}
              <div className="flex items-center gap-3 text-[11px] font-semibold">
                {viewMode === 'hourly' ? (
                  <>
                    <span className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
                      <span className="w-3 h-3 rounded-xs bg-blue-600"></span>
                      Hari Ini ({todayTotal})
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                      <span className="w-3 h-3 rounded-xs bg-slate-300 dark:bg-slate-700"></span>
                      Kemarin ({yesterdayTotal})
                    </span>
                  </>
                ) : (
                  <>
                    <span className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
                      <span className="w-3 h-3 rounded-xs bg-blue-600"></span>
                      Realisasi Pesan
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span className="w-3 h-1 border-t-2 border-dashed border-slate-400"></span>
                      Target Harian
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Interactive SVG / Bar Visualization */}
            {viewMode === 'hourly' ? (
              <div className="space-y-2 mt-4">
                <div className="h-44 w-full flex items-end justify-between gap-2 sm:gap-4 pt-6 px-2 border-b border-slate-200 dark:border-slate-800 relative">
                  {/* Background grid lines */}
                  <div className="absolute inset-x-0 top-6 border-b border-dashed border-slate-200 dark:border-slate-800/80 pointer-events-none" />
                  <div className="absolute inset-x-0 top-24 border-b border-dashed border-slate-200 dark:border-slate-800/80 pointer-events-none" />

                  {hourlyData.map((item, idx) => {
                    const todayHeight = (item.today / maxHourlyVal) * 100;
                    const yesterdayHeight = (item.yesterday / maxHourlyVal) * 100;
                    const diff = item.today - item.yesterday;
                    const isHovered = hoveredIndex === idx;

                    return (
                      <div 
                        key={item.time} 
                        className="flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer"
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                      >
                        {/* Hover Tooltip */}
                        {isHovered && (
                          <div className="absolute -top-12 z-20 px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-[10px] font-mono whitespace-nowrap shadow-lg animate-in fade-in zoom-in-95 pointer-events-none">
                            <div className="font-bold font-sans text-blue-300">{item.time} &bull; {item.label}</div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span>Hari Ini: <strong className="text-white">{item.today}</strong></span>
                              <span>Kemarin: <strong className="text-slate-300">{item.yesterday}</strong></span>
                              <span className={diff >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                                ({diff >= 0 ? `+${diff}` : diff})
                              </span>
                            </div>
                          </div>
                        )}

                        {/* Dual Bars */}
                        <div className="w-full flex items-end justify-center gap-1 sm:gap-1.5 h-full pb-1">
                          {/* Yesterday Bar */}
                          <div 
                            style={{ height: `${yesterdayHeight}%` }}
                            className="w-2.5 sm:w-4 rounded-t-sm bg-slate-300 dark:bg-slate-700/80 transition-all duration-500 group-hover:opacity-80"
                          />
                          {/* Today Bar */}
                          <div 
                            style={{ height: `${todayHeight}%` }}
                            className="w-2.5 sm:w-4 rounded-t-sm bg-blue-600 dark:bg-blue-500 transition-all duration-500 group-hover:bg-blue-500 shadow-2xs"
                          />
                        </div>

                        {/* Hour Label */}
                        <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-1 font-semibold">
                          {item.time}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* Daily Breakdown View */
              <div className="space-y-2 mt-4">
                <div className="h-44 w-full flex items-end justify-between gap-2 sm:gap-4 pt-6 px-2 border-b border-slate-200 dark:border-slate-800 relative">
                  {dailyData.map((item, idx) => {
                    const heightPercent = (item.sent / maxDailyVal) * 100;
                    const isHovered = hoveredIndex === idx;

                    return (
                      <div 
                        key={item.date} 
                        className="flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer"
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                      >
                        {/* Tooltip */}
                        {isHovered && (
                          <div className="absolute -top-12 z-20 px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-[10px] font-mono whitespace-nowrap shadow-lg animate-in fade-in zoom-in-95 pointer-events-none">
                            <div className="font-bold font-sans text-blue-300">{item.day}, {item.date}</div>
                            <div>Pesan Terkirim: <strong className="text-white">{item.sent}</strong> / Target: {item.target}</div>
                          </div>
                        )}

                        <div className="w-full flex items-end justify-center h-full pb-1">
                          <div 
                            style={{ height: `${heightPercent}%` }}
                            className={`w-5 sm:w-7 rounded-t-md transition-all duration-500 ${
                              item.isToday 
                                ? 'bg-gradient-to-t from-blue-600 to-indigo-500 shadow-md ring-2 ring-blue-400/40' 
                                : 'bg-slate-300 dark:bg-slate-700/80 hover:bg-slate-400 dark:hover:bg-slate-600'
                            }`}
                          />
                        </div>

                        <span className={`text-[10px] mt-1 font-semibold ${item.isToday ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-500'}`}>
                          {item.day}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Footer Highlights */}
          <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0" />
              <span>Jam puncak efektivitas pengiriman tercatat pada pukul <strong>14:00 - 16:00</strong> WIB</span>
            </div>
            <button
              onClick={() => onNavigate('history')}
              className="text-blue-600 dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
            >
              Lihat Riwayat Lengkap
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
