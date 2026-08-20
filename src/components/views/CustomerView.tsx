import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  Eye, 
  MessageSquare, 
  Phone, 
  Car, 
  Calendar, 
  DollarSign, 
  X,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Share2
} from 'lucide-react';
import { Customer, CoriRating } from '../../types';
import { mockCustomers } from '../../data/mockData';

export const CustomerView = () => {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'ALL' | 'NMC' | 'REFI'>('ALL');
  const [selectedCori, setSelectedCori] = useState<'ALL' | 'HIGH' | 'MEDIUM' | 'LOW'>('ALL');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const filteredCustomers = customers.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.contractNo.includes(searchQuery) ||
      c.phone.includes(searchQuery) ||
      c.motorType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchType = selectedType === 'ALL' || c.type === selectedType;
    const matchCori = selectedCori === 'ALL' || c.cori === selectedCori;
    return matchSearch && matchType && matchCori;
  });

  const handleUpdateCori = (id: string, newCori: CoriRating) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, cori: newCori } : c))
    );
  };

  const handleExportCsv = () => {
    const headers = 'No Kontrak,Nama,Tipe,Tipe Motor,V Code,Tahun,OTR,Plafon,CORI,Phone,Sisa Angsuran\n';
    const rows = filteredCustomers
      .map(
        (c) =>
          `${c.contractNo},${c.name},${c.type},${c.motorType},${c.vCode},${c.motorYear},${c.otrPrice},${c.plafon},${c.cori},${c.phone},${c.remainingInstallments}`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Customers_Data_${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Customer Management &amp; Skor Kredit
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Kelola data nasabah aktif, NMC (New Motorcycle), REFI (Refinancing BPKB), dan assignment kios.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <button
              onClick={handleExportCsv}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
            <button
              onClick={() => alert('Fitur impor data dari Core FIFGROUP MCE dibuka.')}
              className="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              Tarik Data MCE
            </button>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nomor kontrak, nama nasabah, motor, atau no HP..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Type Filter */}
          <div className="flex rounded-xl p-0.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
            {(['ALL', 'NMC', 'REFI'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  selectedType === t
                    ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {t === 'ALL' ? 'Semua Tipe' : t}
              </button>
            ))}
          </div>

          {/* CORI Filter */}
          <div className="flex rounded-xl p-0.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
            {(['ALL', 'HIGH', 'MEDIUM', 'LOW'] as const).map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCori(c)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  selectedCori === c
                    ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {c === 'ALL' ? 'Semua CORI' : c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Customers Table */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3 px-3">No. Contract</th>
                <th className="pb-3 px-3">Nama</th>
                <th className="pb-3 px-3">Tipe</th>
                <th className="pb-3 px-3">Tipe Motor</th>
                <th className="pb-3 px-3">V Code</th>
                <th className="pb-3 px-3">Tahun</th>
                <th className="pb-3 px-3">OTR / Harga Pasar</th>
                <th className="pb-3 px-3">Plafon Cair</th>
                <th className="pb-3 px-3">CORI Rating</th>
                <th className="pb-3 px-3">No. Telepon</th>
                <th className="pb-3 px-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredCustomers.map((cust) => (
                <tr
                  key={cust.id}
                  className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="py-3 px-3 font-mono font-bold text-slate-900 dark:text-white">
                    {cust.contractNo}
                  </td>
                  <td className="py-3 px-3">
                    <div className="font-bold text-slate-900 dark:text-white">{cust.name}</div>
                    <div className="text-[10px] text-slate-400">Sisa {cust.remainingInstallments} bln</div>
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                        cust.type === 'NMC'
                          ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                          : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                      }`}
                    >
                      {cust.type}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-700 dark:text-slate-300 font-medium">
                    {cust.motorType}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-500">
                    {cust.vCode}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-600 dark:text-slate-400">
                    {cust.motorYear}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-700 dark:text-slate-300 font-semibold">
                    Rp {cust.otrPrice.toLocaleString('id-ID')}
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-blue-600 dark:text-blue-400">
                    Rp {cust.plafon.toLocaleString('id-ID')}
                  </td>
                  <td className="py-3 px-3">
                    <select
                      value={cust.cori}
                      onChange={(e) => handleUpdateCori(cust.id, e.target.value as CoriRating)}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                        cust.cori === 'HIGH'
                          ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/30'
                          : cust.cori === 'MEDIUM'
                          ? 'bg-amber-500/10 text-amber-600 border-amber-500/30'
                          : 'bg-rose-500/10 text-rose-600 border-rose-500/30'
                      }`}
                    >
                      <option value="HIGH">HIGH</option>
                      <option value="MEDIUM">MEDIUM</option>
                      <option value="LOW">LOW</option>
                    </select>
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-600 dark:text-slate-400">
                    {cust.phone}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setSelectedCustomer(cust)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title="Lihat Detail Nasabah"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <a
                        href={`https://wa.me/${cust.phone.replace(/^0/, '62')}?text=Halo%20${encodeURIComponent(cust.name)}%2C%20kami%20dari%20FIFGROUP%20Pasar%20Telo...`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
                        title="Direct WhatsApp"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Detail Drawer Modal */}
      <AnimatePresence>
        {selectedCustomer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-white dark:bg-[#0f172a] rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    {selectedCustomer.type} &bull; Kontrak: {selectedCustomer.contractNo}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">
                    {selectedCustomer.name}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Unit Motor</span>
                  <span className="font-bold text-slate-900 dark:text-white mt-0.5 block">
                    {selectedCustomer.motorType} ({selectedCustomer.motorYear})
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">V-Code: {selectedCustomer.vCode}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Plafon Dana Tunai</span>
                  <span className="font-extrabold text-blue-600 dark:text-blue-400 text-sm font-mono mt-0.5 block">
                    Rp {selectedCustomer.plafon.toLocaleString('id-ID')}
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">OTR: Rp {selectedCustomer.otrPrice.toLocaleString('id-ID')}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Sisa Angsuran</span>
                  <span className="font-bold text-amber-600 font-mono mt-0.5 block">
                    {selectedCustomer.remainingInstallments} Kali Lagi
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">Rp {selectedCustomer.monthlyInstallment.toLocaleString('id-ID')}/bln</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">CORI Score &amp; Phone</span>
                  <span className="font-bold text-emerald-600 mt-0.5 block">
                    Rating {selectedCustomer.cori} (Lancar)
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">{selectedCustomer.phone}</span>
                </div>
              </div>

              {selectedCustomer.notes && (
                <div className="p-3 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 text-xs text-blue-800 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/40">
                  <span className="font-bold block mb-0.5">Catatan MCE:</span>
                  {selectedCustomer.notes}
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <a
                  href={`https://wa.me/${selectedCustomer.phone.replace(/^0/, '62')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs text-center flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" /> Buka WhatsApp
                </a>
                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="py-2 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
