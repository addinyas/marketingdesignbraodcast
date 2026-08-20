import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Check, 
  Layout, 
  Palette, 
  Layers, 
  TrendingUp, 
  Zap, 
  Eye, 
  X,
  Sliders,
  ShieldCheck
} from 'lucide-react';
import { DesignArchetype, ThemeMode } from '../../types';
import { designArchetypes } from '../../data/mockData';

interface DesignComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentArchetype: DesignArchetype;
  onSelectArchetype: (archetype: DesignArchetype) => void;
  themeMode: ThemeMode;
  onToggleTheme: () => void;
}

export const DesignComparisonModal = ({
  isOpen,
  onClose,
  currentArchetype,
  onSelectArchetype,
  themeMode,
  onToggleTheme
}: DesignComparisonModalProps) => {
  const [selectedTab, setSelectedTab] = useState<DesignArchetype>(currentArchetype);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="design-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-5xl bg-white dark:bg-[#0f172a] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8"
        >
          {/* Modal Header */}
          <div className="flex items-start justify-between p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                3 Rekomendasi Desain Modern & Profesional
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                Pilihan Konsep Desain Dashboard FIF Broadcast
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
                Kami merancang 3 arketipe desain modern yang jauh lebih ergonomis, minim kelelahan mata, responsif, dan meningkatkan efisiensi operasional petugas MCE/NPO.
              </p>
            </div>
            <button
              id="close-design-modal-btn"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Archetype Selector Cards */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {designArchetypes.map((arch) => {
                const isSelected = currentArchetype === arch.id;
                const isViewing = selectedTab === arch.id;

                return (
                  <div
                    key={arch.id}
                    id={`arch-card-${arch.id}`}
                    onClick={() => {
                      setSelectedTab(arch.id);
                      onSelectArchetype(arch.id);
                    }}
                    className={`relative p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/30 dark:bg-blue-950/20 shadow-md ring-2 ring-blue-500/20'
                        : isViewing
                        ? 'border-slate-400 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/40'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-3 right-3 flex items-center justify-center w-5 h-5 rounded-full bg-blue-600 text-white text-xs font-bold shadow-xs">
                        <Check className="w-3 h-3" />
                      </span>
                    )}

                    <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
                      {arch.badge}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                      {arch.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                      {arch.description}
                    </p>

                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/60 p-2 rounded-lg border border-slate-200/50 dark:border-slate-700/50 mb-3">
                      🎨 Palet: {arch.paletteNotes}
                    </div>

                    <button
                      id={`apply-arch-${arch.id}`}
                      className={`w-full py-2 px-3 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
                        isSelected
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Sedang Aktif
                        </>
                      ) : (
                        <>
                          <Zap className="w-3.5 h-3.5" /> Terapkan Desain Ini
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* In-Depth Comparison Breakdown */}
            <div className="bg-slate-50 dark:bg-slate-900/60 rounded-xl p-5 border border-slate-200 dark:border-slate-800">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                <Sliders className="w-4 h-4 text-blue-500" />
                Mengapa Desain Baru Ini Jauh Lebih Baik dari Tampilan Lama?
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-slate-300">
                <div className="space-y-1.5 p-3 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
                  <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    1. Eliminasi &quot;Slop&quot; &amp; Kelelahan Visual
                  </div>
                  <p className="text-slate-500 dark:text-slate-400">
                    Menghilangkan gradien ungu generik dan border berlebih di tampilan lama. Digantikan dengan kontras netral terkalibrasi matematis (WCAG AA/AAA).
                  </p>
                </div>

                <div className="space-y-1.5 p-3 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
                  <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-blue-500" />
                    2. Hierarki Data Finansial Presisi
                  </div>
                  <p className="text-slate-500 dark:text-slate-400">
                    Plafon, OTR, dan Sisa Angsuran diformat dengan font tabular (JetBrains Mono) yang mempermudah pembacaan nominal uang secara instan.
                  </p>
                </div>

                <div className="space-y-1.5 p-3 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
                  <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-500" />
                    3. Alur Kerja Cepat &amp; Ergonomis
                  </div>
                  <p className="text-slate-500 dark:text-slate-400">
                    Tombol aksi cepat, live preview WhatsApp di sisi kanan kalkulator/broadcast, serta integrasi AI engine yang jelas dan interaktif.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 px-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 dark:text-slate-400">Mode Tampilan:</span>
              <button
                id="modal-toggle-theme-btn"
                onClick={onToggleTheme}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex items-center gap-1.5"
              >
                {themeMode === 'dark' ? '🌙 Dark Mode Aktif' : '☀️ Light Mode Aktif'}
              </button>
            </div>
            <button
              id="confirm-design-modal-btn"
              onClick={onClose}
              className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors"
            >
              Tutup &amp; Gunakan Desain
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
