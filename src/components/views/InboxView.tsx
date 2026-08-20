import { useState } from 'react';
import { 
  MessageSquareText, 
  Search, 
  Send, 
  Sparkles, 
  Smartphone, 
  User, 
  Phone, 
  CheckCheck, 
  Clock, 
  Tag, 
  Paperclip, 
  Smile,
  Bot
} from 'lucide-react';
import { Customer } from '../../types';
import { mockCustomers } from '../../data/mockData';

interface ChatMessage {
  id: string;
  sender: 'CUSTOMER' | 'OFFICER';
  text: string;
  time: string;
}

export const InboxView = () => {
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('c1');
  const [inputText, setInputText] = useState('');
  const [chatThreads, setChatThreads] = useState<Record<string, ChatMessage[]>>({
    c1: [
      { id: 'm1', sender: 'OFFICER', text: 'Halo Ibu DESI KARTIKA, kami dari Layanan Pasar Telo. Info promo top-up dana tunai untuk unit SUPRA X 125 CW Anda tersedia hingga Rp 11.000.000.', time: '21:10' },
      { id: 'm2', sender: 'CUSTOMER', text: 'Malam mas, kalau saya ambil plafon 8 juta angsuran 1 tahun berapa ya?', time: '21:14' },
    ],
    c2: [
      { id: 'm3', sender: 'OFFICER', text: 'Halo Ibu NITA SITI FATIMAH, BPKB PCX 160 ABS Anda memiliki plafon pre-approved Rp 20.550.000.', time: '20:45' },
      { id: 'm4', sender: 'CUSTOMER', text: 'Syaratnya apa saja ya pak? Apakah motor harus ditahan di kantor?', time: '20:50' },
    ],
    c3: [
      { id: 'm5', sender: 'OFFICER', text: 'Halo Ibu TRI MULYANI, kontrak BEAT SPORTY Anda sisa 3 bulan lagi. Berminat renewal?', time: '19:30' },
      { id: 'm6', sender: 'CUSTOMER', text: 'Boleh pak, besok saya mampir ke Kios Pasar Telo.', time: '19:42' },
    ]
  });

  const selectedCustomer = mockCustomers.find((c) => c.id === selectedCustomerId) || mockCustomers[0];
  const messages = chatThreads[selectedCustomer.id] || [
    { id: 'def1', sender: 'OFFICER', text: `Halo ${selectedCustomer.name}, ada yang bisa kami bantu seputar kontrak ${selectedCustomer.contractNo}?`, time: '20:00' }
  ];

  const aiSuggestions = [
    `Halo Ibu ${selectedCustomer.name}, untuk plafon 8 Juta tenor 12 bulan angsurannya sekitar Rp 810.000/bln. Motor tetap bisa dipakai harian!`,
    `Syaratnya hanya KTP, KK, dan BPKB Asli bu. Motor tidak ditahan, proses 30 menit langsung cair ke rekening.`,
    `Baik Bu, saya tunggu di Kios Pasar Telo besok. Mohon bawa KTP & BPKB asli ya!`
  ];

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'OFFICER',
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatThreads((prev) => ({
      ...prev,
      [selectedCustomer.id]: [...(prev[selectedCustomer.id] || []), newMsg]
    }));

    setInputText('');
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquareText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Inbox Chat WhatsApp Customer
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Kelola respon dua arah, rekomendasi balasan cerdas AI, dan konversi prospek nasabah MCE.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            Engine WhatsApp Live: 3 Percakapan Aktif
          </span>
        </div>
      </div>

      {/* Main Inbox Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
        {/* Left 4 cols: Contacts List */}
        <div className="lg:col-span-4 p-4 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs flex flex-col">
          <div className="relative mb-3">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari chat nasabah..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          <div className="space-y-1.5 overflow-y-auto flex-1 max-h-[520px]">
            {mockCustomers.slice(0, 7).map((c) => {
              const isSelected = selectedCustomer.id === c.id;
              const hasChat = !!chatThreads[c.id];
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCustomerId(c.id)}
                  className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'bg-blue-50 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/60'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40 border border-transparent'
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {c.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900 dark:text-white truncate">
                        {c.name}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">21:14</span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {c.motorType} &bull; Plafon Rp {c.plafon.toLocaleString('id-ID')}
                    </p>
                    {hasChat && (
                      <span className="inline-block mt-1 px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-500/10 text-emerald-600">
                        Respon Diterima
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 8 cols: Active Chat & AI Assist */}
        <div className="lg:col-span-8 p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs flex flex-col justify-between">
          {/* Chat Header */}
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center">
                {selectedCustomer.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  {selectedCustomer.name}
                  <span className="px-2 py-0.2 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-600">
                    {selectedCustomer.type}
                  </span>
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  {selectedCustomer.phone} &bull; Kontrak: {selectedCustomer.contractNo}
                </p>
              </div>
            </div>
            <div className="text-right text-xs">
              <div className="font-bold text-emerald-600">Plafon: Rp {selectedCustomer.plafon.toLocaleString('id-ID')}</div>
              <div className="text-[11px] text-slate-400">CORI: {selectedCustomer.cori}</div>
            </div>
          </div>

          {/* Chat Messages Body */}
          <div className="py-4 space-y-3 flex-1 overflow-y-auto max-h-[380px] p-2">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === 'OFFICER' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'OFFICER'
                      ? 'bg-blue-600 text-white rounded-br-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-bl-xs'
                  }`}
                >
                  <p>{m.text}</p>
                  <div
                    className={`text-[9px] mt-1 text-right font-mono ${
                      m.sender === 'OFFICER' ? 'text-blue-200' : 'text-slate-400'
                    }`}
                  >
                    {m.time} {m.sender === 'OFFICER' && '✓✓'}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* AI Quick Response Suggestions */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400">
              <Bot className="w-3.5 h-3.5 text-blue-500" />
              <span>Rekomendasi Balasan AI Cerdas (Klik untuk Kirim Langsung):</span>
            </div>
            <div className="space-y-1">
              {aiSuggestions.map((sug, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(sug)}
                  className="w-full text-left p-2 rounded-xl text-xs bg-slate-50 hover:bg-blue-50/60 dark:bg-slate-900/60 dark:hover:bg-blue-950/40 border border-slate-200/60 dark:border-slate-800/60 text-slate-700 dark:text-slate-300 transition-colors flex items-center justify-between group"
                >
                  <span className="truncate pr-2">{sug}</span>
                  <Send className="w-3 h-3 text-blue-500 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="flex items-center gap-2 pt-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ketik balasan pesan ke nasabah..."
                className="flex-1 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => handleSendMessage()}
                className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-colors flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
