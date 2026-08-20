import React, { useState, FormEvent } from 'react';
import { 
  Settings, 
  Smartphone, 
  Wifi, 
  WifiOff, 
  Bell, 
  Volume2, 
  VolumeX, 
  ShieldAlert, 
  Database, 
  Download, 
  Upload, 
  RefreshCw, 
  Save, 
  Check, 
  Trash2, 
  Radio, 
  Server,
  Zap,
  Sliders,
  QrCode
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const SystemSettingsView = () => {
  const [waSessionName, setWaSessionName] = useState('WA_BAILEYS_AUTH_KIOS40272');
  const [waPhoneNumber, setWaPhoneNumber] = useState('085526262970');
  const [isWaConnected, setIsWaConnected] = useState(true);
  const [disconnectAudioAlarm, setDisconnectAudioAlarm] = useState(true);
  const [browserPushNotif, setBrowserPushNotif] = useState(true);
  const [autoRetryFailed, setAutoRetryFailed] = useState(true);
  const [antiBanDelay, setAntiBanDelay] = useState(4); // seconds
  const [maxBatchSize, setMaxBatchSize] = useState(50);
  const [keepAliveInterval, setKeepAliveInterval] = useState(25); // seconds
  const [autoSyncMce, setAutoSyncMce] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const handleSaveSystemConfig = (e: FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleTestAudioAlarm = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
      alert('🔔 Test Audio Alarm WhatsApp Disconnect berbunyi normal!');
    } catch (e) {
      alert('Audio alert disimulasikan: [BEEP! Sesi WA Putus]');
    }
  };

  const handleClearCache = () => {
    if (confirm('Apakah Anda yakin ingin membersihkan log sementara broadcast? Data nasabah & kontak tidak akan terhapus.')) {
      setIsClearing(true);
      setTimeout(() => {
        setIsClearing(false);
        alert('Cache log antrian dan histori Baileys berhasil dibersihkan!');
      }, 800);
    }
  };

  const handleExportSystemBackup = () => {
    const backupData = {
      exportedAt: new Date().toISOString(),
      engine: 'Baileys-v6.7.0',
      kios: 'PASAR TELO (40272)',
      settings: {
        antiBanDelay,
        maxBatchSize,
        disconnectAudioAlarm,
        browserPushNotif,
        autoRetryFailed,
      }
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `System_Config_Backup_${Date.now()}.json`;
    a.click();
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                Menu Pengaturan
              </span>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Settings className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                Pengaturan Sistem &amp; WhatsApp Engine
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Konfigurasi sesi WhatsApp Web Baileys, parameter proteksi anti-blokir Meta, alarm diskoneksi, dan backup data.
            </p>
          </div>
          {isSaved && (
            <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
              <Check className="w-4 h-4" /> Pengaturan Sistem Disimpan
            </span>
          )}
        </div>
      </div>

      <form onSubmit={handleSaveSystemConfig} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 6 cols: WhatsApp Engine Configuration */}
        <div className="lg:col-span-6 space-y-4">
          {/* WA Gateway Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-emerald-500" />
                Status Gateway WhatsApp Web (Baileys)
              </h3>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1.5 ${
                isWaConnected
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                  : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
              }`}>
                {isWaConnected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                {isWaConnected ? 'Sesi Online' : 'Terputus'}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 space-y-3">
              <div>
                <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block mb-1">
                  Nomor Gateway Aktif
                </label>
                <input
                  type="text"
                  value={waPhoneNumber}
                  onChange={(e) => setWaPhoneNumber(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono font-bold"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block mb-1">
                  Auth Session Key ID
                </label>
                <input
                  type="text"
                  disabled
                  value={waSessionName}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-[11px] text-slate-500 font-mono"
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsWaConnected(!isWaConnected)}
                  className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors flex items-center justify-center gap-1.5 min-h-[40px]"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {isWaConnected ? 'Simulasi Putus' : 'Hubungkan Kembali'}
                </button>
                <button
                  type="button"
                  onClick={() => alert('QR Code Generator untuk pairing nomor baru dibuka!')}
                  className="flex-1 py-2 px-3 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white transition-colors flex items-center justify-center gap-1.5 min-h-[40px]"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  Scan QR Baru
                </button>
              </div>
            </div>

            {/* Anti-Ban Rate Limit Slider */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-bold text-slate-900 dark:text-white">
                <span>Jeda Anti-Ban Per Pesan (Detik)</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400">{antiBanDelay} Detik</span>
              </div>
              <input
                type="range"
                min={2}
                max={10}
                step={1}
                value={antiBanDelay}
                onChange={(e) => setAntiBanDelay(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Pemberian jeda acak 3-5 detik sangat disarankan agar broadcast tidak terdeteksi bot otomatis oleh WhatsApp.
              </p>
            </div>

            {/* Max Batch Slider */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-bold text-slate-900 dark:text-white">
                <span>Batas Ukuran Batch Sekali Kirim</span>
                <span className="font-mono text-blue-600 dark:text-blue-400">{maxBatchSize} Pesan / Batch</span>
              </div>
              <input
                type="range"
                min={20}
                max={200}
                step={10}
                value={maxBatchSize}
                onChange={(e) => setMaxBatchSize(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right 6 cols: Notifications, Alarm & Database Management */}
        <div className="lg:col-span-6 space-y-4">
          {/* Audio Alarm & Notifikasi Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Bell className="w-4 h-4 text-amber-500" />
              Notifikasi &amp; Alarm Diskoneksi
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Alarm Suara Saat WA Terputus
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Beri bunyi peringatan jika HP petugas mati / internet terputus
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTestAudioAlarm}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-amber-500 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                    title="Uji Bunyi Alarm"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <input
                    type="checkbox"
                    checked={disconnectAudioAlarm}
                    onChange={(e) => setDisconnectAudioAlarm(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Browser Push Notification
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Munculkan popup saat customer membalas pesan broadcast
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={browserPushNotif}
                  onChange={(e) => setBrowserPushNotif(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Auto-Retry Pesan Gagal
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Ulangi pengiriman otomatis untuk nomor yang sempat pending
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={autoRetryFailed}
                  onChange={(e) => setAutoRetryFailed(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Backup & System Maintenance Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-blue-500" />
              Pemeliharaan Data &amp; Backup Sistem
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleExportSystemBackup}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-800/60 text-left transition-colors flex items-center gap-3 min-h-[44px]"
              >
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0">
                  <Download className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Export Backup</div>
                  <div className="text-[10px] text-slate-500">Unduh file konfigurasi JSON</div>
                </div>
              </button>

              <button
                type="button"
                onClick={handleClearCache}
                disabled={isClearing}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 hover:bg-rose-50 dark:hover:bg-rose-950/20 border border-slate-200/60 dark:border-slate-800/60 text-left transition-colors flex items-center gap-3 min-h-[44px]"
              >
                <div className="p-2 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 shrink-0">
                  <Trash2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Bersihkan Cache</div>
                  <div className="text-[10px] text-slate-500">Hapus log antrian sementara</div>
                </div>
              </button>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20 transition-all cursor-pointer min-h-[44px]"
              >
                <Save className="w-4 h-4" /> Simpan Konfigurasi Sistem
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
