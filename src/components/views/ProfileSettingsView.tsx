import React, { useState, FormEvent } from 'react';
import { 
  UserCircle, 
  Save, 
  Check, 
  Key, 
  ShieldCheck, 
  Briefcase, 
  Target, 
  Clock, 
  Phone, 
  Mail, 
  Building2, 
  Award,
  Sparkles,
  Camera
} from 'lucide-react';
import { UserProfile } from '../../types';
import confetti from 'canvas-confetti';

interface ProfileSettingsViewProps {
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
}

export const ProfileSettingsView = ({ user, onUpdateUser }: ProfileSettingsViewProps) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [kios, setKios] = useState(user.kios);
  const [nickname, setNickname] = useState(user.nickname);
  const [npoId, setNpoId] = useState(user.npoId);
  const [role, setRole] = useState(user.role);
  const [gender, setGender] = useState<'Laki-laki' | 'Perempuan'>(user.gender || 'Laki-laki');
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl);

  // Security / PIN
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [dutyStatus, setDutyStatus] = useState<'DINAS' | 'ISTIRAHAT' | 'OFF'>('DINAS');

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      name,
      email,
      phone,
      kios,
      nickname,
      npoId,
      role,
      gender,
      avatarUrl
    });
    setIsSaved(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase bg-blue-500/10 text-blue-600 dark:text-blue-400">
                Menu Settings
              </span>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <UserCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Profil &amp; Akun Petugas MCE
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Kelola informasi identitas dinas, kredensial NPO ID, kios penugasan, dan target bulanan Anda.
            </p>
          </div>
          {isSaved && (
            <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
              <Check className="w-4 h-4" /> Profil Berhasil Disimpan
            </span>
          )}
        </div>
      </div>

      <form onSubmit={handleSaveProfile} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 cols: Profile Details */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-500" />
              Identitas Petugas Lapangan
            </h3>

            {/* Avatar & Quick Info Header */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
              <div className="relative group">
                <img
                  src={avatarUrl}
                  alt={name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-white dark:border-slate-800 shadow-md"
                />
                <button
                  type="button"
                  onClick={() => {
                    const newUrl = prompt('Masukkan URL foto profil baru:', avatarUrl);
                    if (newUrl) setAvatarUrl(newUrl);
                  }}
                  className="absolute inset-0 bg-black/40 rounded-2xl opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity cursor-pointer"
                  title="Ganti Foto"
                >
                  <Camera className="w-5 h-5" />
                </button>
              </div>

              <div className="text-center sm:text-left min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    {name}
                  </h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-600 text-white">
                    {npoId}
                  </span>
                </div>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-0.5">
                  {role} &bull; {kios}
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-2">
                  <span className="text-[11px] text-slate-500">Status Tugas:</span>
                  <div className="flex rounded-lg p-0.5 bg-slate-200 dark:bg-slate-800 text-[11px] font-bold">
                    {(['DINAS', 'ISTIRAHAT', 'OFF'] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setDutyStatus(s)}
                        className={`px-2.5 py-0.5 rounded-md transition-all ${
                          dutyStatus === s
                            ? s === 'DINAS'
                              ? 'bg-emerald-600 text-white shadow-2xs'
                              : 'bg-slate-700 text-white shadow-2xs'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Nama Lengkap Sesuai KTP
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-semibold focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Nama Panggilan (Di Pesan Broadcast)
                </label>
                <input
                  type="text"
                  required
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-semibold focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  NPO ID / Kredensial Petugas
                </label>
                <input
                  type="text"
                  value={npoId}
                  onChange={(e) => setNpoId(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Jabatan / Role Operasional
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Nomor HP Pribadi Petugas
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Email Akun Petugas
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Kios / Pos Penugasan
                </label>
                <input
                  type="text"
                  value={kios}
                  onChange={(e) => setKios(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Jenis Kelamin
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-semibold"
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>
            </div>

            <div className="pt-3">
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all cursor-pointer min-h-[44px]"
              >
                <Save className="w-4 h-4" /> Simpan Profil Petugas
              </button>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Target & Security */}
        <div className="lg:col-span-5 space-y-4">
          {/* Target & KPI Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-500" />
              Target &amp; Pencapaian MCE Bulan Ini
            </h3>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-600 dark:text-slate-400">Kontak Selesai Di-broadcast</span>
                  <span className="font-mono text-blue-600 dark:text-blue-400">620 / 1,457 (42.5%)</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '42.5%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-600 dark:text-slate-400">Target Pencairan Dana Tunai</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">Rp 185 Jt / 250 Jt (74%)</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '74%' }} />
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-500/20 text-xs text-amber-800 dark:text-amber-300">
              <span className="font-bold block">🌟 Kios Pasar Telo Peringkat #2 Cabang:</span>
              Respons rate broadcast WhatsApp mencapai 7.74%, salah satu yang tertinggi di area Solo Raya.
            </div>
          </div>

          {/* Keamanan & PIN Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-500" />
              Keamanan Akun &amp; PIN Transaksi
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  PIN Lama
                </label>
                <input
                  type="password"
                  maxLength={6}
                  value={currentPin}
                  onChange={(e) => setCurrentPin(e.target.value)}
                  placeholder="******"
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono tracking-widest"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  PIN Baru (6 Angka)
                </label>
                <input
                  type="password"
                  maxLength={6}
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  placeholder="******"
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono tracking-widest"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  if (newPin.length < 6) {
                    alert('PIN baru harus 6 digit angka!');
                    return;
                  }
                  alert('PIN Transaksi MCE berhasil diperbarui!');
                  setCurrentPin('');
                  setNewPin('');
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors min-h-[44px]"
              >
                Update PIN Keamanan
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
