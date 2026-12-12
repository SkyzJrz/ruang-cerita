import { useState } from 'react';
import { Flame, BookOpen, Check, Download, AlertCircle } from 'lucide-react';
import ProfileAvatar from '../components/ProfileAvatar';
import { ArtNouveauCornerFiligree } from '../components/ArtNouveauMotifs';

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
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [saveError, setSaveError] = useState('');

  const progressPct = Math.min(100, Math.round((todayWords / dailyTarget) * 100));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveError('');
    try {
      await onSaveProfile({
        full_name: fullName,
        nickname,
        bio,
        daily_word_target: Number(dailyTarget),
        reminder_enabled: reminderEnabled,
      });
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 3000);
    } catch (err) {
      setSaveError(
        err instanceof Error
          ? err.message
          : 'Gagal menyimpan perubahan profil.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="journal-panel--cream an-ornate-frame relative flex flex-col items-center overflow-hidden p-5 text-center sm:flex-row sm:items-center sm:p-6 sm:text-left">
        <ArtNouveauCornerFiligree className="pointer-events-none absolute right-2 top-2 h-11 w-11 opacity-75" flipX />

        <div className="relative z-10 flex w-full flex-col items-center gap-4 sm:flex-row sm:gap-5">
          <ProfileAvatar
            gender={user?.user_metadata?.gender}
            name={nickname || fullName || 'Teman'}
            className="h-24 w-24 border-4 border-[#FFFFF0] shadow-sm"
            fallbackClassName="bg-[#EBF4F3] font-display text-3xl font-bold text-[#005959]"
          />
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl font-bold text-[#1E2421] sm:text-3xl">
              {fullName || 'Penulis Jurnal'}
            </h1>
            <p className="mt-1 max-w-xl text-sm text-[#525A55]">
              {bio || 'Ruang pribadi untuk merawat cerita dan momen kecil setiap hari.'}
            </p>

            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#8A7C58]/50 bg-[#FFFFF0] px-3 py-1 font-mono text-xs font-medium text-[#5A480D]">
                <Flame className="h-3.5 w-3.5 text-[#800020]" aria-hidden="true" />
                <span>{streak} Hari Beruntun</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#6F7A29]/45 bg-[#EFF3DE] px-3 py-1 font-mono text-xs font-medium text-[#4A5200]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{journalsCount} Cerita Tersimpan</span>
              </span>
            </div>
          </div>
          <div className="hidden shrink-0 font-mono text-sm text-[#756547] md:block">
            @{profile?.username || user?.user_metadata?.username}
          </div>
        </div>
      </div>

      {saveError && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl border border-[#800020]/35 bg-[#F8EAEF] px-4 py-3 text-sm text-[#800020]"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{saveError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="journal-panel border p-5 sm:p-6">
          <h2 className="font-display text-xl font-bold text-[#1E2421]">
            Informasi Pribadi
          </h2>

          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="profile-fullname"
                className="mb-1.5 block text-sm font-medium text-[#1E2421]"
              >
                Nama Lengkap
              </label>
              <input
                id="profile-fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="an-input px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="profile-nickname"
                className="mb-1.5 block text-sm font-medium text-[#1E2421]"
              >
                Nama Panggilan
              </label>
              <input
                id="profile-nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="an-input px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="profile-bio"
                className="mb-1.5 block text-sm font-medium text-[#1E2421]"
              >
                Bio Singkat
              </label>
              <textarea
                id="profile-bio"
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full rounded-xl border border-[#8A7C58] bg-[#FFFFF0] px-4 py-2.5 text-sm text-[#1E2421] focus:border-[#008080]"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="an-btn-primary w-full text-sm"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>
                {saving
                  ? 'Menyimpan...'
                  : savedNotice
                  ? 'Perubahan Tersimpan'
                  : 'Simpan Perubahan'}
              </span>
            </button>
          </div>
        </div>

        <div className="journal-panel an-ornate-frame relative flex flex-col justify-between p-5 sm:p-6">
          <div className="space-y-5">
            <h2 className="font-display text-xl font-bold text-[#1E2421]">
              Kenyamanan & Target Menulis
            </h2>

            <div>
              <label
                htmlFor="profile-daily-target"
                className="block text-sm font-medium text-[#1E2421]"
              >
                Target Kata Harian
              </label>
              <span className="mt-2 block font-mono text-3xl font-bold text-[#1E2421]">
                {dailyTarget}{' '}
                <span className="font-sans text-base font-normal text-[#525A55]">
                  kata / hari
                </span>
              </span>
              <input
                id="profile-daily-target"
                type="range"
                min={50}
                max={500}
                step={25}
                value={dailyTarget}
                onChange={(e) => setDailyTarget(e.target.value)}
                className="mt-3 h-2 w-full accent-[#008080]"
              />
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#EFECE0]">
                <div
                  className="h-full rounded-full bg-[#008080] transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="mt-2 font-mono text-xs text-[#525A55]">
                {progressPct}% tercapai hari ini ({todayWords} / {dailyTarget} kata)
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#8A7C58]/35 pt-4">
              <div>
                <p id="reminder-label" className="text-sm font-medium text-[#1E2421]">
                  Pengingat Menulis Harian (20:00 WIB)
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={reminderEnabled}
                aria-labelledby="reminder-label"
                onClick={() => setReminderEnabled(!reminderEnabled)}
                className={`flex h-11 w-14 shrink-0 items-center rounded-full p-1 transition ${
                  reminderEnabled ? 'bg-[#008080]' : 'bg-[#8A7C58]/45'
                }`}
              >
                <span
                  className={`h-7 w-7 rounded-full bg-[#FFFFF0] shadow-sm transition-transform ${
                    reminderEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="an-btn-secondary mt-6 w-full text-sm"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Unduh Buku Jurnal (PDF)</span>
          </button>
        </div>
      </form>
    </div>
  );
}
