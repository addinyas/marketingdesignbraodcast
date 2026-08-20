import { useState, useEffect } from 'react';
import { 
  Activity, 
  Cpu, 
  HardDrive, 
  Zap, 
  Radio, 
  RefreshCw, 
  Play, 
  Pause, 
  CheckCircle2, 
  AlertTriangle,
  Server,
  Layers,
  Clock
} from 'lucide-react';
import { mockWorkerMetrics } from '../../data/mockData';

export const WorkerMonitorView = () => {
  const [metrics, setMetrics] = useState(mockWorkerMetrics);
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        ...prev,
        completedJobs: prev.completedJobs + Math.floor(Math.random() * 2),
        rateLimitRemaining: Math.max(10, prev.rateLimitRemaining - Math.floor(Math.random() * 2)),
        memoryUsageMb: 142 + Math.floor(Math.random() * 8),
      }));
    }, 2500);
    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Worker Monitor &amp; Background Queue
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Pantau status antrian background worker WhatsApp Baileys, penggunaan memori, dan rate-limiter anti-blokir.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsLive(!isLive)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                isLive
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {isLive ? (
                <>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Live Telemetry
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" /> Jeda Monitor
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <span>Status Worker</span>
            <Server className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xl font-black text-slate-900 dark:text-white">{metrics.status}</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2 font-mono">Uptime: {metrics.uptime}</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <span>Antrian Aktif</span>
            <Layers className="w-4 h-4 text-blue-500" />
          </div>
          <div className="mt-3 text-2xl font-black font-mono text-slate-900 dark:text-white">
            {metrics.activeJobs} Jobs
          </div>
          <p className="text-[11px] text-slate-500 mt-2 font-mono">Pending: {metrics.pendingJobs} di antrian</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <span>Rate Limit Guard</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-3 text-2xl font-black font-mono text-amber-600 dark:text-amber-400">
            {metrics.rateLimitRemaining} / 120
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Maksimum 2 pesan per detik</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <span>Memory Usage</span>
            <Cpu className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="mt-3 text-2xl font-black font-mono text-slate-900 dark:text-white">
            {metrics.memoryUsageMb} MB
          </div>
          <p className="text-[11px] text-emerald-600 mt-2 font-semibold">Normal Heap</p>
        </div>
      </div>

      {/* Logs Console */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Clock className="w-4 h-4 text-blue-500" />
          Realtime Engine Logs
        </h3>

        <div className="p-4 rounded-xl bg-slate-950 text-slate-200 font-mono text-xs space-y-1.5 max-h-64 overflow-y-auto">
          <p className="text-emerald-400">[21:30:01] [Baileys] WhatsApp Socket connected securely via WebSocket.</p>
          <p className="text-slate-400">[21:30:05] [Queue] Processing batch #40291 (35 customers)...</p>
          <p className="text-blue-400">[21:30:08] [Dispatcher] Rotated template variant #2 to 088233024212 (DESI KARTIKA).</p>
          <p className="text-blue-400">[21:30:12] [Dispatcher] Rotated template variant #1 to 081219722609 (NITA SITI FATIMAH).</p>
          <p className="text-emerald-400">[21:30:15] [RateLimiter] Cooldown enforced: 3500ms delay applied safely.</p>
          <p className="text-amber-400">[21:30:20] [Worker] Auto-reply engine ready for incoming customer responses.</p>
        </div>
      </div>
    </div>
  );
};
