import React, { useState } from 'react';
import { Flame, BookOpen, Check, Download, Leaf } from 'lucide-react';
import ProfileAvatar from '../components/ProfileAvatar';

export default function ProfilePage({
  user,
  profile,
  journalsCount,
  streak,
  todayWords,
  onSaveProfile,
}) {
  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [nickname, setNickname] = useState(profile?.nickname || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [dailyTarget, setDailyTarget] = useState(profile?.daily_word_target || 150);
  const [reminderEnabled, setReminderEnabled] = useState(
    profile?.reminder_enabled ?? true
  );
  const [savedNotice, setSavedNotice] = useState(false);

  const progressPct = Math.min(100, Math.round((todayWords / dailyTarget) * 100));

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSaveProfile({
      full_name: fullName,
      nickname,
      bio,
      daily_word_target: Number(dailyTarget),
      reminder_enabled: reminderEnabled,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-5">
      <div className="journal-panel relative flex flex-col items-center overflow-hidden rounded-2xl border p-5 text-center sm:flex-row sm:items-center sm:p-6 sm:text-left">
        <Leaf className="pointer-events-none absolute -right-1 -top-3 h-16 w-16 rotate-45 text-[#B89B7D]/30" />
        <Leaf className="pointer-events-none absolute -bottom-3 left-0 h-12 w-12 -rotate-45 text-[#B89B7D]/25" />

        <div className="relative flex w-full flex-col items-center gap-4 sm:flex-row sm:gap-5">
          <ProfileAvatar
            gender={user?.user_metadata?.gender}
            name={nickname || fullName || 'Teman'}
            className="h-24 w-24 border-4 border-[#FFFDF9] shadow-sm"
            fallbackClassName="bg-[#EBD9C5] font-serif text-3xl font-bold text-[#7A452E]"
          />
          <div className="min-w-0 flex-1">
            <h2 className="font-serif text-2xl font-bold text-[#3B2C24]">
              {fullName || 'Penulis Jurnal'}
            </h2>
            <p className="mt-1 max-w-xl text-sm text-[#5C493D]">
              {bio || 'Ruang pribadi untuk merawat cerita dan momen kecil setiap hari.'}
            </p>

            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9EBDD] px-3 py-1 text-xs font-medium text-[#704B34]">
                <Flame className="h-3.5 w-3.5 text-[#D97724]" />
                {streak} Hari Beruntun
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EAE0] px-3 py-1 text-xs font-medium text-[#5C493D]">
                <BookOpen className="h-3.5 w-3.5 text-[#B86B4B]" />
                {journalsCount} Cerita Tersimpan
              </span>
            </div>
          </div>
          <div className="hidden shrink-0 text-sm text-[#7D6B5D] md:block">
            @{profile?.username || user?.user_metadata?.username}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="journal-panel rounded-xl border p-5">
          <h3 className="font-serif text-lg font-bold text-[#3B2C24] sm:text-xl">
            Informasi Pribadi
          </h3>

          <div className="mt-4 space-y-3.5">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#5C493D]">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#E2D5C5] bg-[#FAF5EE] px-4 py-2.5 text-sm text-[#3B2C24] outline-none focus:border-[#B86B4B]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#5C493D]">
                Nama Panggilan
              </label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#E2D5C5] bg-[#FAF5EE] px-4 py-2.5 text-sm text-[#3B2C24] outline-none focus:border-[#B86B4B]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#5C493D]">
                Bio Singkat
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full rounded-xl border border-[#E2D5C5] bg-[#FAF5EE] px-4 py-2.5 text-sm text-[#3B2C24] outline-none focus:border-[#B86B4B]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#B86B4B] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#9E5638]"
            >
              <Check className="h-4 w-4" />
              <span>{savedNotice ? 'Perubahan Tersimpan!' : 'Simpan Perubahan'}</span>
            </button>
          </div>
        </div>

        <div className="journal-panel relative flex flex-col justify-between rounded-xl border p-5">
          <div className="washi-tape absolute -right-1 -top-2 h-5 w-20 rotate-2 rounded-sm" />
          <div className="space-y-5">
            <h3 className="font-serif text-lg font-bold text-[#3B2C24] sm:text-xl">
              Kenyamanan & Target Menulis
            </h3>

            <div>
              <div>
                <span className="block text-sm text-[#3B2C24]">
                  Target Kata Harian
                </span>
                <span className="mt-2 block font-serif text-3xl font-bold text-[#3B2C24]">
                  {dailyTarget} <span className="text-base">kata / hari</span>
                </span>
              </div>
              <input
                type="range"
                min={50}
                max={500}
                step={25}
                value={dailyTarget}
                onChange={(e) => setDailyTarget(e.target.value)}
                className="mt-2 h-2 w-full cursor-pointer accent-[#B86B4B]"
              />
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#EDE3D7]">
                <div
                  className="h-full rounded-full bg-[#B86B4B] transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="mt-1.5 text-xs text-[#7D6B5D]">
                {progressPct}% tercapai hari ini ({todayWords} / {dailyTarget} kata)
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#E8DED2] pt-4">
              <div>
                <p className="text-sm text-[#3B2C24]">
                  Pengingat Menulis Harian (20:00 WIB)
                </p>
              </div>
              <button
                type="button"
                aria-label="Aktifkan pengingat menulis"
                onClick={() => setReminderEnabled(!reminderEnabled)}
                className={`h-7 w-12 shrink-0 rounded-full p-1 transition ${
                  reminderEnabled ? 'bg-[#B86B4B]' : 'bg-[#D8C7B4]'
                }`}
              >
                <div
                  className={`h-5 w-5 rounded-full bg-white transition-transform ${
                    reminderEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="mt-6 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#B88A70] bg-transparent py-2.5 text-sm font-semibold text-[#965E43] transition hover:bg-[#F7EAE0]"
          >
            <Download className="h-4 w-4" />
            <span>Unduh Buku Jurnal (PDF)</span>
          </button>
        </div>
      </form>
    </div>
  );
}