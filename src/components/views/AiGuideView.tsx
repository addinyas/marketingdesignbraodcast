import { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  Zap, 
  Send, 
  Copy, 
  Check, 
  BookOpen, 
  Lightbulb,
  Cpu,
  ShieldAlert
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const AiGuideView = () => {
  const [promptQuery, setPromptQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const prompts = [
    {
      title: 'Prompt Follow-Up Nasabah Sisa 3 Bulan',
      query: 'Buatkan pesan WhatsApp ramah untuk nasabah motor Scoopy yang sisa angsurannya tinggal 3 bulan lagi, tawarkan promo top-up dana tunai dengan bunga khusus.',
      response: `Halo Bpk/Ibu [Nama], salam hangat dari Kantor Layanan Pasar Telo! 🏍️✨\n\nSelamat, pembayaran angsuran motor Honda Scoopy Anda tercatat sangat lancar dan kini tersisa *3 bulan lagi*! 🎉\n\nSebagai apresiasi, kami siapkan *Plafon Dana Tunai Pre-Approved s.d Rp 14.500.000* tanpa perlu survei ulang. Dana bisa langsung cair untuk modal usaha / kebutuhan keluarga.\n\nBerminat cek rincian angsuran ringannya? Balas *MAU* ya pak/bu! Terima kasih.`
    },
    {
      title: 'Prompt Nego Diskon Denda & BPKB',
      query: 'Buatkan pesan persuasif untuk nasabah yang ada tunggakan agar mau melunasi dengan iming-iming pemutihan denda 100% hari ini.',
      response: `Selamat Siang Bpk/Ibu [Nama],\nKabar baik! Khusus hari ini kami memberikan program *Penghapusan Denda 100%* untuk pelunasan kontrak [No_Kontrak].\n\nAnda cukup membayar sisa pokok pinjaman saja dan BPKB asli kendaraan Anda bisa langsung diambil di Kios Pasar Telo hari ini juga.\n\nApakah kami bisa bantu siapkan berkas pelunasannya? Balas pesan ini untuk konfirmasi ya!`
    },
    {
      title: 'Prompt Auto-Reply Pertanyaan Bunga Rendah',
      query: 'Respon otomatis ketika nasabah tanya "apakah ada bunga murah atau promo?".',
      response: `Halo! Kami saat ini memiliki program *Bunga Spesial Promo mulai 1.85% flat* dengan proses pencairan tercepat 30 menit. Motor tetap Anda gunakan harian. Mau kami buatkan simulasi nominal berapa?`
    }
  ];

  const handleTestPrompt = (p: typeof prompts[0]) => {
    setPromptQuery(p.query);
    setIsGenerating(true);
    setTimeout(() => {
      setAiResponse(p.response);
      setIsGenerating(false);
    }, 600);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(aiResponse);
    setCopied(true);
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.7 }
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Bot className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Panduan Prompt AI &amp; Generasi Konten
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Optimalkan konversi pesan broadcast WhatsApp dengan bantuan AI copywriter khusus produk pembiayaan &amp; angsuran.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            Engine AI: Ollama / Gemini Multi-Persona Ready
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 6 cols: Prompts library */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              Koleksi Template Prompt MCE Terbaik
            </h3>

            <div className="space-y-3">
              {prompts.map((p, idx) => (
                <div
                  key={idx}
                  onClick={() => handleTestPrompt(p)}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 hover:border-blue-500/40 cursor-pointer transition-all space-y-2 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                      {p.title}
                    </span>
                    <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">
                      Uji Coba →
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                    {p.query}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 6 cols: AI Playground */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-500" />
                AI Content Generator Playground
              </h3>
              {aiResponse && (
                <button
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200/80 dark:border-blue-900/60 flex items-center gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Tersalin' : 'Salin'}
                </button>
              )}
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Instruksi Prompt
              </label>
              <textarea
                rows={3}
                value={promptQuery}
                onChange={(e) => setPromptQuery(e.target.value)}
                placeholder="Tulis instruksi copywriting WhatsApp di sini..."
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500 font-sans"
              />
            </div>

            <button
              onClick={() => {
                if (!promptQuery) return;
                setIsGenerating(true);
                setTimeout(() => {
                  setAiResponse(
                    `Halo Bpk/Ibu [Nama],\n\nKabar gembira! Pengajuan dana tunai jaminan BPKB motor [Tipe_Motor] Anda berkesempatan cair hari ini s.d *Rp 18.000.000* dengan angsuran super ringan.\n\nProses aman, resmi diawasi OJK, motor tetap Anda kendarai. Mau kami bantu proseskan berkasnya? Balas pesan ini sekarang ya!`
                  );
                  setIsGenerating(false);
                }, 700);
              }}
              disabled={isGenerating || !promptQuery}
              className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all disabled:opacity-50"
            >
              {isGenerating ? (
                <span>Sedang Merancang Pesan...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Generate Format Broadcast WhatsApp
                </>
              )}
            </button>

            {aiResponse && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 text-xs font-mono text-slate-800 dark:text-slate-100 whitespace-pre-wrap leading-relaxed">
                {aiResponse}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
