import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Sparkles, 
  Smartphone, 
  Copy, 
  Check, 
  Plus, 
  Trash2, 
  Save, 
  RefreshCw, 
  Search, 
  SlidersHorizontal, 
  CheckSquare, 
  Square,
  Users,
  Eye,
  AlertCircle,
  HelpCircle,
  Share2,
  X,
  CheckCircle2
} from 'lucide-react';
import { Customer, BroadcastTemplate, UserProfile } from '../../types';
import { mockCustomers, mockTemplates } from '../../data/mockData';
import confetti from 'canvas-confetti';

interface BroadcastViewProps {
  user: UserProfile;
}

export const BroadcastView = ({ user }: BroadcastViewProps) => {
  const [templates, setTemplates] = useState<BroadcastTemplate[]>(mockTemplates);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(mockTemplates[0].id);
  const [templateText, setTemplateText] = useState<string>(mockTemplates[0].content);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterType, setFilterType] = useState<'ALL' | 'NMC' | 'REFI'>('ALL');
  const [selectedCustomerIds, setSelectedCustomerIds] = useState<string[]>(['c1', 'c2', 'c3', 'c4', 'c5']);
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [previewCustomerIndex, setPreviewCustomerIndex] = useState(0);

  // Manual Send Tracking State
  const [manualSentLogs, setManualSentLogs] = useState<Record<string, { timestamp: Date, message: string, count: number }>>({});

  const variables = [
    { label: 'No Contract', token: '#no_kontrak' },
    { label: 'Nama Customer', token: '#nama' },
    { label: 'Nomor Kamu', token: '#no_wa_petugas' },
    { label: 'Nama Kamu', token: '#nama_petugas' },
    { label: 'Tipe Motor', token: '#tipe_motor' },
    { label: 'Tahun Motor', token: '#tahun_motor' },
    { label: 'Plafon', token: '#plafon' },
    { label: 'Sisa Angsuran', token: '#sisa_angsuran' },
    { label: 'Waktu', token: '#waktu' },
  ];

  const handleSelectTemplate = (templateId: string) => {
    setSelectedTemplateId(templateId);
    const tmpl = templates.find((t) => t.id === templateId);
    if (tmpl) {
      setTemplateText(tmpl.content);
    }
  };

  const handleInsertVariable = (token: string) => {
    setTemplateText((prev) => `${prev} ${token}`);
  };

  const filteredCustomers = mockCustomers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.contractNo.includes(searchQuery) ||
      c.phone.includes(searchQuery) ||
      c.motorType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'ALL' || c.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleToggleSelectAll = () => {
    if (selectedCustomerIds.length === filteredCustomers.length) {
      setSelectedCustomerIds([]);
    } else {
      setSelectedCustomerIds(filteredCustomers.map((c) => c.id));
    }
  };

  const handleToggleCustomer = (id: string) => {
    setSelectedCustomerIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const previewCustomer = filteredCustomers[previewCustomerIndex] || filteredCustomers[0] || mockCustomers[0];

  const renderMessage = (customer: Customer | undefined, text: string) => {
    if (!customer) return text;
    let res = text;
    res = res.replace(/#nama/g, customer.name);
    res = res.replace(/#no_kontrak/g, customer.contractNo);
    res = res.replace(/#tipe_motor/g, customer.motorType);
    res = res.replace(/#tahun_motor/g, String(customer.motorYear));
    res = res.replace(/#plafon/g, customer.plafon.toLocaleString('id-ID'));
    res = res.replace(/#sisa_angsuran/g, String(customer.remainingInstallments));
    res = res.replace(/#nama_petugas/g, user.name);
    res = res.replace(/#no_wa_petugas/g, user.phone);
    res = res.replace(/#waktu/g, 'Hari ini');
    return res;
  };

  const getRenderedPreview = () => {
    return renderMessage(previewCustomer, templateText);
  };

  const handleManualSend = (cust: Customer) => {
    const message = renderMessage(cust, templateText);
    
    // Update tracking state
    setManualSentLogs(prev => {
      const currentLog = prev[cust.id];
      return {
        ...prev,
        [cust.id]: {
          timestamp: new Date(),
          message: message,
          count: currentLog ? currentLog.count + 1 : 1
        }
      };
    });

    // Open WhatsApp directly
    const waUrl = `https://wa.me/${cust.phone.replace(/^0/, '62')}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  const handleSendBroadcast = () => {
    if (selectedCustomerIds.length === 0) {
      alert('Pilih minimal 1 customer untuk mengirim broadcast!');
      return;
    }

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSendSuccess(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      setTimeout(() => {
        setSendSuccess(false);
      }, 4000);
    }, 1200);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Send className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            Broadcast WhatsApp Interaktif
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Susun pesan promosi &amp; tagihan terpersonalisasi, preview di simulasi HP, lalu kirim massal dengan aman.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900">
            {selectedCustomerIds.length} Nasabah Dipilih
          </span>
          <button
            onClick={handleSendBroadcast}
            disabled={isSending || selectedCustomerIds.length === 0}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md shadow-blue-500/20 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isSending ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Mengirim...
              </>
            ) : sendSuccess ? (
              <>
                <Check className="w-3.5 h-3.5 text-white" /> Berhasil Dikirim!
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" /> Kirim Broadcast Sekarang
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editor and Phone Preview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Template Builder */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-4">
            {/* Template Dropdown */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Pilih Template Tersimpan
                </label>
                <button
                  onClick={() => alert('Template berhasil disimpan ke penyimpanan lokal FIF!')}
                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                  title="Simpan Template"
                >
                  <Save className="w-3.5 h-3.5" />
                </button>
              </div>
              <select
                value={selectedTemplateId}
                onChange={(e) => handleSelectTemplate(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                {templates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} {t.isDefault ? '(Default)' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Variable Pills / Tag Injector */}
            <div>
              <div className="text-[11px] font-bold text-slate-400 mb-2 flex items-center justify-between">
                <span>Klik Variabel untuk Menyisipkan ke Pesan:</span>
                <span className="text-[10px] text-blue-500">Auto-replace saat kirim</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {variables.map((v) => (
                  <button
                    key={v.token}
                    onClick={() => handleInsertVariable(v.token)}
                    className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200/80 dark:border-blue-900/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors cursor-pointer"
                  >
                    + {v.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Textarea Editor */}
            <div>
              <textarea
                rows={9}
                value={templateText}
                onChange={(e) => setTemplateText(e.target.value)}
                placeholder="Tulis template broadcast di sini... Contoh: Halo #nama, angsuran anda #plafon"
                className="w-full p-4 text-xs font-mono rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-blue-500 leading-relaxed resize-y"
              />
              <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                <span>Format tebal: *teks*, miring: _teks_</span>
                <span>{templateText.length} Karakter</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Live WhatsApp Smartphone Simulator */}
        <div className="lg:col-span-5">
          <div className="sticky top-20 p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
            <div className="flex flex-col gap-2 mb-4">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-emerald-500" />
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Target Preview
                </h3>
              </div>
              <select
                value={previewCustomerIndex}
                onChange={(e) => setPreviewCustomerIndex(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                {filteredCustomers.slice(0, 10).map((c, idx) => (
                  <option key={c.id} value={idx}>
                    {c.name} ({c.motorType})
                  </option>
                ))}
              </select>
            </div>

            {/* Smartphone Container Simulation */}
            <div className="rounded-2xl border-4 border-slate-800 dark:border-slate-700 bg-[#efeae2] dark:bg-[#0b141a] overflow-hidden shadow-lg">
              {/* WhatsApp App Bar */}
              <div className="px-3 py-2 bg-[#008069] text-white flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">
                    {previewCustomer?.name?.charAt(0) || 'D'}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">
                      {previewCustomer?.name || 'Nasabah FIF'}
                    </div>
                    <div className="text-[9px] text-emerald-100">Online</div>
                  </div>
                </div>
                <div className="text-[10px] text-white/80 font-mono">
                  {previewCustomer?.phone}
                </div>
              </div>

              {/* Chat Bubble Container */}
              <div className="p-3 min-h-[220px] max-h-[300px] overflow-y-auto space-y-2 text-xs">
                <div className="max-w-[90%] ml-auto bg-[#d9fdd3] dark:bg-[#005c4b] text-slate-900 dark:text-slate-100 p-3 rounded-xl rounded-tr-xs shadow-xs text-xs whitespace-pre-wrap leading-relaxed">
                  {getRenderedPreview()}
                  <div className="text-[9px] text-slate-500 dark:text-emerald-200 text-right mt-1 font-mono">
                    21:30 &bull; ✓✓
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Selection Table for Broadcast */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-500" />
              Pilih Target Penerima Broadcast ({selectedCustomerIds.length} Terpilih)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Data nasabah otomatis di-rolling sesuai hak akses kios Pasar Telo
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kontrak, nama, WA..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filter Tabs */}
            <div className="flex rounded-xl p-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
              <button
                onClick={() => setFilterType('ALL')}
                className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
                  filterType === 'ALL'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Semua
              </button>
              <button
                onClick={() => setFilterType('NMC')}
                className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
                  filterType === 'NMC'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                NMC
              </button>
              <button
                onClick={() => setFilterType('REFI')}
                className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
                  filterType === 'REFI'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                REFI
              </button>
            </div>

            {/* Rolling Data Trigger */}
            <button
              onClick={() => {
                alert('Rolling Data Berhasil! 50 data dialokasikan ulang untuk pemerataan broadcast.');
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-2xs flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" />
              Rolling Data
            </button>
          </div>
        </div>

        {/* Customers Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3 px-3 w-10">
                  <button onClick={handleToggleSelectAll} className="p-1">
                    {selectedCustomerIds.length === filteredCustomers.length && filteredCustomers.length > 0 ? (
                      <CheckSquare className="w-4 h-4 text-blue-600" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </th>
                <th className="pb-3 px-3">No. Contract</th>
                <th className="pb-3 px-3">Nama Nasabah</th>
                <th className="pb-3 px-3">Kepemilikan</th>
                <th className="pb-3 px-3">Tipe Motor</th>
                <th className="pb-3 px-3">Tahun</th>
                <th className="pb-3 px-3">Tipe</th>
                <th className="pb-3 px-3">Plafon Siap Cair</th>
                <th className="pb-3 px-3">Sisa Angsuran</th>
                <th className="pb-3 px-3 text-right">Kirim</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredCustomers.map((cust) => {
                const isSelected = selectedCustomerIds.includes(cust.id);
                return (
                  <tr
                    key={cust.id}
                    onClick={() => handleToggleCustomer(cust.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-blue-50/40 dark:bg-blue-950/20'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="py-3 px-3" onClick={(e) => e.stopPropagation()}>
                      <button onClick={() => handleToggleCustomer(cust.id)} className="p-1">
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-blue-600" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400" />
                        )}
                      </button>
                    </td>
                    <td className="py-3 px-3 font-mono font-bold text-slate-900 dark:text-white">
                      {cust.contractNo}
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900 dark:text-white">{cust.name}</div>
                      <div className="text-[11px] text-slate-400 font-mono">{cust.phone}</div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                        Anda
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-700 dark:text-slate-300 font-medium">
                      {cust.motorType}
                    </td>
                    <td className="py-3 px-3 text-slate-500 font-mono">
                      {cust.motorYear}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          cust.type === 'NMC'
                            ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                            : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {cust.type}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      Rp {cust.plafon.toLocaleString('id-ID')}
                    </td>
                    <td className="py-3 px-3 font-mono font-bold text-amber-600 dark:text-amber-400">
                      {cust.remainingInstallments}x
                    </td>
                    <td className="py-3 px-3 text-right" onClick={(e) => e.stopPropagation()}>
                      {manualSentLogs[cust.id] ? (
                        <div className="flex flex-col items-end gap-0.5">
                          <button
                            onClick={() => handleManualSend(cust)}
                            className="px-1.5 py-1 rounded-lg text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors inline-flex items-center gap-1"
                            title={`Terkirim: ${manualSentLogs[cust.id].timestamp.toLocaleTimeString('id-ID')}\nPesan:\n${manualSentLogs[cust.id].message}`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span className="text-[9px] font-bold">{manualSentLogs[cust.id].count}x</span>
                          </button>
                          <span className="text-[9px] text-slate-400 font-mono">
                            {manualSentLogs[cust.id].timestamp.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleManualSend(cust)}
                          className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors inline-flex"
                          title="Kirim Pesan Manual"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
