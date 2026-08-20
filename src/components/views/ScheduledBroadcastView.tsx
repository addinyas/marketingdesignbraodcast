import React, { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { 
  CalendarClock, 
  FileText, 
  Bot, 
  Plus, 
  AlertTriangle, 
  Clock, 
  CheckCircle2, 
  Play, 
  Pause, 
  Trash2, 
  Sparkles, 
  Shuffle, 
  MessageSquare,
  ShieldCheck,
  ChevronRight,
  Sliders
} from 'lucide-react';
import { ScheduledJob, AutoReplyRule, BroadcastTemplate } from '../../types';
import { mockScheduledJobs, mockAutoReplyRules, mockTemplates, mockCustomers } from '../../data/mockData';

export const ScheduledBroadcastView = () => {
  const [activeTab, setActiveTab] = useState<'jadwal' | 'template' | 'autoreply'>('jadwal');
  const [scheduledJobs, setScheduledJobs] = useState<ScheduledJob[]>(mockScheduledJobs);
  const [autoReplies, setAutoReplies] = useState<AutoReplyRule[]>(mockAutoReplyRules);
  const [templates, setTemplates] = useState<BroadcastTemplate[]>(mockTemplates);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('09:30 WIB');
  const [newRepeat, setNewRepeat] = useState<'Harian' | 'Hari Kerja' | 'Mingguan'>('Harian');
  
  // Edit Template State
  const [editingTemplate, setEditingTemplate] = useState<BroadcastTemplate | null>(null);

  const handleToggleJobStatus = (id: string) => {
    setScheduledJobs((prev) =>
      prev.map((job) =>
        job.id === id
          ? { ...job, status: job.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE' }
          : job
      )
    );
  };

  const handleToggleAutoReply = (id: string) => {
    setAutoReplies((prev) =>
      prev.map((ar) =>
        ar.id === id ? { ...ar, isActive: !ar.isActive } : ar
      )
    );
  };

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const newJob: ScheduledJob = {
      id: `sch-${Date.now()}`,
      title: newTitle,
      time: newTime,
      repeat: newRepeat,
      status: 'ACTIVE',
      templateIds: ['t1', 't2', 't3'],
      totalTarget: 450,
      completedCount: 0,
      failedCount: 0,
      category: 'Top Up Dana Tunai'
    };

    setScheduledJobs([newJob, ...scheduledJobs]);
    setNewTitle('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Header with 3 Tabs */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CalendarClock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Broadcast Terjadwal &amp; Automasi
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Atur broadcast otomatis sesuai jadwal dan balasan otomatis pesan masuk WhatsApp.
            </p>
          </div>

          {activeTab === 'jadwal' && (
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all flex items-center gap-1.5 shrink-0"
            >
              <Plus className="w-4 h-4" />
              Tambah Jadwal
            </button>
          )}
        </div>

        {/* Tab Navigation Pill */}
        <div className="flex flex-wrap p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
          <button
            onClick={() => setActiveTab('jadwal')}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'jadwal'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <CalendarClock className="w-3.5 h-3.5" />
            Jadwal ({scheduledJobs.length})
          </button>
          <button
            onClick={() => setActiveTab('template')}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'template'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Template (3)
          </button>
          <button
            onClick={() => setActiveTab('autoreply')}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'autoreply'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            Auto Reply ({autoReplies.length})
          </button>
        </div>
      </div>

      {/* TAB 1: Jadwal */}
      {activeTab === 'jadwal' && (
        <div className="space-y-6">
          {/* Full Month Calendar View */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CalendarClock className="w-5 h-5 text-blue-500" />
                Agustus 2026
              </h3>
              <div className="flex gap-1">
                <button className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <ChevronRight className="w-4 h-4 rotate-180" />
                </button>
                <button className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((day) => (
                <div key={day} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider py-2">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-2">
              {Array.from({ length: 35 }).map((_, i) => {
                const dayNumber = i - 5; // offset for Aug 2026 (Starts on Saturday)
                const isCurrentMonth = dayNumber > 0 && dayNumber <= 31;
                const isToday = dayNumber === 19;
                const hasTask = [1, 5, 10, 15, 19, 24, 28].includes(dayNumber);

                return (
                  <div
                    key={i}
                    className={`min-h-[60px] sm:min-h-[80px] p-1 sm:p-2 border rounded-xl flex flex-col justify-between transition-colors cursor-pointer ${
                      !isCurrentMonth 
                        ? 'opacity-30 border-transparent bg-transparent pointer-events-none'
                        : isToday
                          ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-500/10'
                          : 'border-slate-100 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className={`text-xs sm:text-sm font-semibold ${isToday ? 'text-blue-600 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'}`}>
                      {isCurrentMonth ? dayNumber : (dayNumber <= 0 ? 31 + dayNumber : dayNumber - 31)}
                    </span>
                    
                    {isCurrentMonth && hasTask && (
                      <div className="mt-1 flex flex-col gap-1">
                        <div className="w-full h-1.5 sm:h-2 rounded-full bg-blue-500/80"></div>
                        {dayNumber % 2 !== 0 && (
                          <div className="w-2/3 h-1.5 sm:h-2 rounded-full bg-amber-500/80"></div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4 text-[10px] text-slate-500">
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Top Up Dana</span>
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-amber-500"></div> Pengingat Bayar</span>
            </div>
          </div>

          {/* Job List Below Calendar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {scheduledJobs.map((job) => (
              <div
                key={job.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {job.title}
                      </h3>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                        <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{job.time}</span>
                        <span>&bull;</span>
                        <span>{job.repeat}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleJobStatus(job.id)}
                    className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors flex items-center gap-1.5 ${
                      job.status === 'ACTIVE'
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {job.status === 'ACTIVE' ? (
                      <>
                        <Play className="w-3 h-3 fill-current" /> Aktif
                      </>
                    ) : (
                      <>
                        <Pause className="w-3 h-3" /> Jeda
                      </>
                    )}
                  </button>
                </div>

                {/* Progress Mini Bar */}
                <div>
                  <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                    <span>Progress Hari Ini</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                      {job.completedCount} / {job.totalTarget} ({Math.round((job.completedCount / job.totalTarget) * 100)}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${(job.completedCount / job.totalTarget) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Shuffle className="w-3.5 h-3.5 text-blue-500" /> 3 Variasi Template Aktif
                  </span>
                  <span className="text-[11px] text-emerald-600 font-semibold">Anti-Ban Guard On</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Template Rotasi */}
      {activeTab === 'template' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-900/40">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Sistem secara otomatis mengacak 3 template ini ke tiap nomor customer agar algoritma WhatsApp tidak mencurigai pola teks yang sama.
            </p>
            <button className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm shrink-0 flex items-center gap-1.5 ml-4">
              <Plus className="w-3.5 h-3.5" />
              Buat Baru
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {templates.map((tmpl, idx) => {
              // Highlight [Variables]
              const renderText = (text: string) => {
                const parts = text.split(/(\[[^\]]+\])/g);
                return parts.map((part, i) => {
                  if (part.startsWith('[') && part.endsWith(']')) {
                    return (
                      <span key={i} className="px-1 py-0.5 rounded bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 font-bold">
                        {part}
                      </span>
                    );
                  }
                  // Bold handling (*text*)
                  const boldParts = part.split(/(\*[^*]+\*)/g);
                  return boldParts.map((bp, j) => {
                    if (bp.startsWith('*') && bp.endsWith('*')) {
                      return <strong key={`${i}-${j}`}>{bp.slice(1, -1)}</strong>;
                    }
                    return bp;
                  });
                });
              };

              return (
                <div
                  key={tmpl.id}
                  className="rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs overflow-hidden flex flex-col"
                >
                  <div className="p-4 border-b border-slate-100 dark:border-slate-800/60 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        {tmpl.name}
                      </h4>
                    </div>
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-black uppercase bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      Variasi #{idx + 1}
                    </span>
                  </div>
                  
                  {/* WhatsApp Bubble Preview */}
                  <div className="p-4 bg-[#e5ddd5] dark:bg-[#0b141a] flex-1 flex flex-col justify-end">
                    <div className="bg-[#d9fdd3] dark:bg-[#005c4b] text-slate-800 dark:text-slate-200 p-3 rounded-lg rounded-tr-none shadow-sm text-[11px] leading-relaxed max-h-48 overflow-y-auto whitespace-pre-wrap ml-6 relative">
                      {/* Tail triangle */}
                      <div className="absolute top-0 -right-2 w-0 h-0 border-t-[10px] border-t-[#d9fdd3] dark:border-t-[#005c4b] border-r-[10px] border-r-transparent"></div>
                      
                      {renderText(tmpl.content)}
                      
                      <div className="text-[9px] text-right mt-1 opacity-60">10:42 <span className="text-blue-500 font-bold ml-0.5">✓✓</span></div>
                    </div>
                  </div>

                  <div className="p-3 bg-white dark:bg-[#0f172a] border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 font-medium">~{tmpl.content.length} karakter</span>
                    <div className="flex items-center gap-2">
                      <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 dark:text-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors">
                        Salin
                      </button>
                      <button 
                        onClick={() => setEditingTemplate(tmpl)}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 dark:text-blue-400 dark:bg-blue-500/10 dark:border-blue-500/30 dark:hover:bg-blue-500/20 transition-colors"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: Auto Reply */}
      {activeTab === 'autoreply' && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Bot className="w-4 h-4 text-emerald-500" />
              Daftar Balasan Otomatis Berdasarkan Keyword
            </h3>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {autoReplies.map((ar) => (
                <div key={ar.id} className="py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg text-xs font-black font-mono bg-blue-600 text-white">
                        {ar.keyword}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        ({ar.matchType}) &bull; Dipicu {ar.triggerCount}x
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800/60">
                      {ar.replyMessage}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleToggleAutoReply(ar.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                        ar.isActive
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {ar.isActive ? 'Auto Reply Aktif' : 'Nonaktif'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Scheduled Job Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white dark:bg-[#0f172a] rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
              Buat Jadwal Broadcast Otomatis
            </h3>
            <form onSubmit={handleCreateJob} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Nama Jadwal Kampanye
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Contoh: Follow-up Nasabah Sisa 3 Bulan"
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Waktu Pengiriman
                  </label>
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="09:00 WIB"
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Pengulangan
                  </label>
                  <select
                    value={newRepeat}
                    onChange={(e) => setNewRepeat(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  >
                    <option value="Harian">Harian (Tiap Hari)</option>
                    <option value="Hari Kerja">Senin - Jumat</option>
                    <option value="Mingguan">Mingguan</option>
                  </select>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 text-[11px] text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/60">
                Sistem akan otomatis menggunakan 3 variasi template rotasi anti-spam saat jadwal berjalan.
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold"
                >
                  Simpan Jadwal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Edit Template Modal */}
      {editingTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-2xl bg-white dark:bg-[#0f172a] rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-6">
            
            {/* Left: Input Area */}
            <div className="flex-1 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-500" />
                  Edit Template Rotasi
                </h3>
                
                {/* Library Dropdown directly in header */}
                <select
                  className="text-[11px] p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 outline-none font-medium cursor-pointer"
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!val) return;
                    
                    const predefined = [
                      { name: 'Promo Dana Tunai', content: 'Halo [Nama], dapatkan penawaran spesial pinjaman tunai jaminan BPKB [Motor] hingga [Nominal]. Bunga ringan & proses cepat. Balas YA untuk info lanjut.' },
                      { name: 'Pengingat H-3', content: 'Yth. [Nama], sekadar mengingatkan bahwa angsuran [Motor] Anda sebesar [Angsuran] akan jatuh tempo pada [Tanggal]. Mohon pastikan dana tersedia.' },
                      { name: 'Penawaran Top Up', content: 'Kabar gembira [Nama]! Riwayat kredit Anda sangat baik. Anda berkesempatan melakukan Top Up dana segar hingga [Nominal] hari ini juga.' }
                    ];
                    
                    const selected = predefined[parseInt(val)];
                    if (selected) {
                      setEditingTemplate({ ...editingTemplate, name: selected.name, content: selected.content });
                    }
                    e.target.value = ""; // Reset dropdown
                  }}
                >
                  <option value="">Gunakan dari Pustaka...</option>
                  <option value="0">Promo Dana Tunai</option>
                  <option value="1">Pengingat H-3</option>
                  <option value="2">Penawaran Top Up</option>
                </select>
              </div>
              
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Nama Template
                </label>
                <input
                  type="text"
                  value={editingTemplate.name}
                  onChange={(e) => setEditingTemplate({...editingTemplate, name: e.target.value})}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Pesan WhatsApp
                </label>
                <textarea
                  value={editingTemplate.content}
                  onChange={(e) => setEditingTemplate({...editingTemplate, content: e.target.value})}
                  rows={8}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-[11px] leading-relaxed resize-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            {/* Right: Variables & Actions */}
            <div className="w-full md:w-56 space-y-4 flex flex-col">
              <div className="flex-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">
                  Variabel Dinamis
                </label>
                <p className="text-[10px] text-slate-500 mb-3 leading-relaxed">
                  Klik variabel di bawah untuk menyisipkannya ke dalam pesan.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {['[Nama]', '[Nominal]', '[Tenor]', '[Motor]', '[Tanggal]', '[Angsuran]'].map((vr) => (
                    <button 
                      key={vr}
                      onClick={() => setEditingTemplate({...editingTemplate, content: editingTemplate.content + ' ' + vr})}
                      className="px-2 py-1 rounded bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 text-[10px] font-bold hover:bg-blue-200 dark:hover:bg-blue-500/40 transition-colors"
                    >
                      {vr}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => {
                    setTemplates(prev => prev.map(t => t.id === editingTemplate.id ? editingTemplate : t));
                    setEditingTemplate(null);
                  }}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors shadow-md shadow-blue-500/20"
                >
                  Simpan Perubahan
                </button>
                <button
                  onClick={() => setEditingTemplate(null)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold transition-colors"
                >
                  Batal
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
