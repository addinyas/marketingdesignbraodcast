import { useState } from 'react';
import { 
  History, 
  Search, 
  Filter, 
  RotateCcw, 
  CheckCircle2, 
  AlertOctagon, 
  Clock, 
  Download,
  Calendar,
  MessageSquareText
} from 'lucide-react';
import { BroadcastHistoryItem } from '../../types';
import { mockBroadcastHistory } from '../../data/mockData';
import confetti from 'canvas-confetti';

export const HistoryView = () => {
  const [historyList, setHistoryList] = useState<BroadcastHistoryItem[]>(mockBroadcastHistory);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'DELIVERED' | 'FAILED' | 'PENDING'>('ALL');
  const [retryingId, setRetryingId] = useState<string | null>(null);

  const filteredHistory = historyList.filter((item) => {
    const matchSearch =
      item.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.contractNo.includes(searchQuery) ||
      item.phone.includes(searchQuery) ||
      item.motorType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === 'ALL' || item.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleRetry = (id: string) => {
    setRetryingId(id);
    setTimeout(() => {
      setHistoryList((prev) =>
        prev.map((h) =>
          h.id === id
            ? { ...h, status: 'DELIVERED', sentAt: 'Baru saja', failureReason: undefined }
            : h
        )
      );
      setRetryingId(null);
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 }
      });
    }, 700);
  };

  const handleRetryAll = () => {
    setHistoryList((prev) =>
      prev.map((h) =>
        h.status === 'FAILED'
          ? { ...h, status: 'DELIVERED', sentAt: 'Baru saja', failureReason: undefined }
          : h
      )
    );
    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <History className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Riwayat Broadcast WhatsApp
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Log pengiriman pesan broadcast lengkap dengan alasan kegagalan dan opsi kirim ulang instan.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRetryAll}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 border border-rose-500/20 transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Kirim Ulang Semua Gagal
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari riwayat penerima, motor, kontrak..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex rounded-xl p-0.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
            {(['ALL', 'DELIVERED', 'FAILED', 'PENDING'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  statusFilter === s
                    ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {s === 'ALL' ? 'Semua Status' : s === 'DELIVERED' ? 'Terkirim' : s === 'FAILED' ? 'Gagal' : 'Pending'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3 px-3">No. Contract</th>
                <th className="pb-3 px-3">Pelanggan</th>
                <th className="pb-3 px-3">Tipe Motor</th>
                <th className="pb-3 px-3">Template</th>
                <th className="pb-3 px-3">Status</th>
                <th className="pb-3 px-3">Waktu</th>
                <th className="pb-3 px-3">Keterangan</th>
                <th className="pb-3 px-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredHistory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-slate-900 dark:text-white">
                    {item.contractNo}
                  </td>
                  <td className="py-3 px-3">
                    <div className="font-bold text-slate-900 dark:text-white">{item.customerName}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{item.phone}</div>
                  </td>
                  <td className="py-3 px-3 text-slate-700 dark:text-slate-300 font-medium">
                    {item.motorType}
                  </td>
                  <td className="py-3 px-3 text-slate-500">
                    {item.templateName}
                  </td>
                  <td className="py-3 px-3">
                    {item.status === 'DELIVERED' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" /> Terkirim
                      </span>
                    ) : item.status === 'FAILED' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                        <AlertOctagon className="w-3 h-3" /> Gagal
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        <Clock className="w-3 h-3" /> Pending
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-slate-500 font-mono">
                    {item.sentAt}
                  </td>
                  <td className="py-3 px-3">
                    {item.failureReason ? (
                      <span className="text-[11px] text-rose-500 font-mono">{item.failureReason}</span>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-mono">2 Ticks Read</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right">
                    {item.status === 'FAILED' ? (
                      <button
                        onClick={() => handleRetry(item.id)}
                        disabled={retryingId === item.id}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors inline-flex items-center gap-1"
                      >
                        <RotateCcw className={`w-3 h-3 ${retryingId === item.id ? 'animate-spin' : ''}`} />
                        Kirim Ulang
                      </button>
                    ) : (
                      <span className="text-[11px] text-emerald-600 font-semibold">Tersampaikan</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
