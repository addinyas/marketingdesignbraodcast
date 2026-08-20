import { useState } from 'react';
import { Search, Plus, Calculator, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export const CalculatorView = () => {
  const [sisaAngsuran, setSisaAngsuran] = useState<number>(1);
  const [angsuranAktif, setAngsuranAktif] = useState<number>(123);
  const [pelunasanNego, setPelunasanNego] = useState<string>('');
  const [dendaHarian, setDendaHarian] = useState(false);
  const [admin, setAdmin] = useState(true);
  const [plafon, setPlafon] = useState<number>(33333);
  const [nopol, setNopol] = useState('DSA');
  const [rate] = useState<number>(46);
  const [copied, setCopied] = useState(false);

  // Calculations
  const angsuranKurang = sisaAngsuran * angsuranAktif;
  const pelunasan = pelunasanNego ? Number(pelunasanNego) : angsuranKurang;
  const terima = plafon - pelunasan;

  const tenors = [
    { months: 12, amount: 115000 },
    { months: 18, amount: 80000 },
    { months: 24, amount: 60000 },
    { months: 30, amount: 50000 },
    { months: 36, amount: 45000 },
  ];

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('id-ID').format(num);
  };

  const handleCopy = () => {
    setCopied(true);
    confetti({
      particleCount: 35,
      spread: 50,
      origin: { y: 0.7 }
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Kalkulator
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Hitung angsuran dan simulasi pinjaman
        </p>
      </div>

      {/* Top Bar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari nama atau no kontrak..."
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-900 dark:text-white shadow-2xs transition-shadow"
          />
        </div>
        <button className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-2xs transition-colors group">
          <Plus className="w-5 h-5 group-hover:text-blue-500 transition-colors" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* INPUT PANEL */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-4 bg-blue-600 rounded-full"></div>
            <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">Input</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                Sisa Angsuran (kali) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={sisaAngsuran}
                  onChange={(e) => setSisaAngsuran(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1a2235] border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none transition-shadow cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(num => (
                    <option key={num} value={num}>{num}x</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                Angsuran Kontrak Aktif / Bulan <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={angsuranAktif}
                onChange={(e) => setAngsuranAktif(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1a2235] border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                Pelunasan Nego
              </label>
              <input
                type="text"
                placeholder="Rp (opsional)"
                value={pelunasanNego}
                onChange={(e) => setPelunasanNego(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1a2235] border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
              />
            </div>

            <div className="flex items-center gap-6 py-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center justify-center w-4 h-4 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 group-hover:border-blue-500 transition-colors">
                  <input
                    type="checkbox"
                    checked={dendaHarian}
                    onChange={(e) => setDendaHarian(e.target.checked)}
                    className="absolute opacity-0 w-full h-full cursor-pointer"
                  />
                  {dendaHarian && <Check className="w-3 h-3 text-blue-600 dark:text-blue-400" />}
                </div>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300 select-none group-hover:text-slate-900 dark:group-hover:text-white transition-colors">Denda Harian</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center justify-center w-4 h-4 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 group-hover:border-blue-500 transition-colors">
                  <input
                    type="checkbox"
                    checked={admin}
                    onChange={(e) => setAdmin(e.target.checked)}
                    className="absolute opacity-0 w-full h-full cursor-pointer"
                  />
                  {admin && <Check className="w-3 h-3 text-blue-600 dark:text-blue-400" />}
                </div>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300 select-none group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                  Admin <span className="text-blue-600 dark:text-blue-400 ml-1">Rp 5.000</span>
                </span>
              </label>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                Plafon / Pinjaman <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={plafon}
                onChange={(e) => setPlafon(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1a2235] border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                Nopol <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={nopol}
                onChange={(e) => setNopol(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1a2235] border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
              />
            </div>
          </div>
        </div>

        {/* HASIL PANEL */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs flex flex-col h-full">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-4 bg-emerald-400 rounded-full"></div>
            <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">Hasil</h3>
          </div>

          <div className="space-y-3 mb-8">
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-[#1a2235] border border-slate-200 dark:border-slate-700 transition-colors">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Angsuran Kurang</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {sisaAngsuran}x{angsuranAktif} = {formatNumber(angsuranKurang)}
              </span>
            </div>
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-[#1a2235] border border-slate-200 dark:border-slate-700 transition-colors">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Pelunasan</span>
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                {formatNumber(pelunasan)}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20">
              <span className="text-sm font-bold">Terima</span>
              <span className="text-lg font-extrabold">
                {formatNumber(terima)}
              </span>
            </div>
          </div>

          <div className="mt-auto">
            <div className="mb-6">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">Tenor Angsuran</p>
              <div className="grid grid-cols-5 gap-2">
                {tenors.map((t, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-center py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1a2235] hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-pointer transition-all duration-200 group">
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400 mb-0.5">{t.months}</span>
                    <span className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300">Rp {formatNumber(t.amount)}</span>
                  </div>
                ))}
              </div>
              <p className="text-[9px] text-slate-400 mt-2.5 text-center">Klik angka tenor untuk mengubah</p>
            </div>

            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 text-center">Rate</p>
              <div className="flex justify-center">
                <div className="w-32 py-2 text-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1a2235]">
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{rate}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SUMMARY / SALIN CARD */}
      <div className="rounded-3xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-blue-600 text-white">
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4" />
            <span className="text-xs font-bold">-</span>
          </div>
          <button 
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors text-xs font-bold backdrop-blur-sm"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>Salin</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-5">
            Unit {nopol} thn
          </p>

          <div className="space-y-4">
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-slate-600 dark:text-slate-400">Angsuran Kurang</span>
              <span className="text-slate-900 dark:text-white">{sisaAngsuran}x{angsuranAktif} = {formatNumber(angsuranKurang)}</span>
            </div>
            
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-slate-600 dark:text-slate-400">Pinjaman Maksimal</span>
              <span className="text-slate-900 dark:text-white">{formatNumber(plafon)}</span>
            </div>

            <div className="flex justify-between items-center text-xs font-semibold pb-4 border-b border-dashed border-slate-200 dark:border-slate-700">
              <span className="text-slate-600 dark:text-slate-400">Pelunasan</span>
              <span className="text-blue-600 dark:text-blue-400">{formatNumber(pelunasan)}</span>
            </div>
          </div>

          <div className="pt-4 pb-6">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Diterima</p>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{formatNumber(terima)}</p>
          </div>

          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">Tenor Angsuran</p>
            <div className="grid grid-cols-5 gap-2">
                {tenors.map((t, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-center py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1a2235]">
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-0.5">{t.months}x</span>
                    <span className="text-[9px] font-semibold text-slate-500 dark:text-slate-400">Rp {formatNumber(t.amount)}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
