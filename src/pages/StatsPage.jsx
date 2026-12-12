import { BookOpen, Flame, PenTool, Smile, Coffee, Leaf } from 'lucide-react';
import { formatIndoDate, MOODS } from '../utils/journalHelpers';
import {
  ArtNouveauCornerFiligree,
  MoodIcon,
} from '../components/ArtNouveauMotifs';

export default function StatsPage({ journals, streak }) {
  const totalJournals = journals.length;
  const totalWords = journals.reduce((sum, j) => sum + (j.word_count || 0), 0);

  const moodCounts = MOODS.map((m) => {
    const count = journals.filter((j) => j.mood === m.id).length;
    const pct = totalJournals ? Math.round((count / totalJournals) * 100) : 0;
    return { ...m, count, pct };
  });

  const dominantMood = [...moodCounts].sort((a, b) => b.count - a.count)[0];
  const moodDisplayOrder = ['tenang', 'bahagia', 'biasa', 'lelah', 'gelisah'];
  const displayMoodCounts = [...moodCounts].sort(
    (a, b) => moodDisplayOrder.indexOf(a.id) - moodDisplayOrder.indexOf(b.id)
  );

  let chartAngle = 0;
  const moodChart = totalJournals
    ? `conic-gradient(${displayMoodCounts
        .map((mood) => {
          const start = chartAngle;
          chartAngle += (mood.count / totalJournals) * 360;
          return `${mood.barColor} ${start}deg ${chartAngle}deg`;
        })
        .join(', ')})`
    : '#EFECE0';

  const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const weeklyData = Array.from({ length: 7 }).map((_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - idx));
    const iso = d.toISOString().split('T')[0];
    const count = journals.filter((j) => j.entry_date === iso).length;
    return {
      day: dayNames[d.getDay()],
      count,
    };
  });
  const maxWeekly = Math.max(1, ...weeklyData.map((d) => d.count));

  const badges = [
    {
      title: 'Penulis Pagi',
      desc: 'Menulis catatan pertama',
      unlocked: totalJournals >= 1,
      featured: true,
    },
    {
      title: 'Konsisten 7 Hari',
      desc: 'Menulis 7 hari beruntun',
      unlocked: streak >= 7,
      featured: false,
    },
    {
      title: 'Penjaga Cerita',
      desc: 'Mengumpulkan 10+ jurnal',
      unlocked: totalJournals >= 10,
      featured: false,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="journal-panel--cream an-ornate-frame relative overflow-hidden p-5 sm:px-7 sm:py-6">
        <ArtNouveauCornerFiligree className="pointer-events-none absolute right-2 top-2 h-11 w-11 opacity-75" flipX />
        <h1 className="relative font-display text-2xl font-bold text-[#1E2421] sm:text-3xl">
          Jejak Cerita & Suasana Hatimu
        </h1>
        <p className="relative mt-1 max-w-[64ch] text-sm text-[#525A55]">
          Merangkum kebiasaan menulis dan perasaan yang sudah kamu catat dari
          hari ke hari.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="journal-panel--cream an-ornate-frame p-5 md:col-span-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#756547]">
            <span>Streak Menulis & Mood Dominan</span>
            <Flame className="h-4 w-4 text-[#800020]" aria-hidden="true" />
          </div>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-3xl font-bold text-[#1E2421]">
                {streak} Hari
              </p>
              <p className="mt-1 text-xs text-[#525A55]">
                Rangkaian menulis beruntun saat ini
              </p>
            </div>
            <div className="rounded-xl border border-[#8A7C58]/40 bg-[#FFFFF0] px-3.5 py-2">
              <span className="block font-mono text-[11px] text-[#756547]">
                Mood dominan
              </span>
              {totalJournals ? (
                <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#1E2421]">
                  <MoodIcon moodId={dominantMood.id} className="h-4 w-4 text-[#008080]" />
                  <span>
                    {dominantMood.short} ({dominantMood.pct}%)
                  </span>
                </span>
              ) : (
                <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#525A55]">
                  <Smile className="h-4 w-4" aria-hidden="true" />
                  <span>Belum ada data</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="journal-panel border p-5 md:col-span-4">
          <div className="flex items-center justify-between text-xs font-semibold text-[#756547]">
            <span>Total Cerita</span>
            <BookOpen className="h-4 w-4 text-[#008080]" aria-hidden="true" />
          </div>
          <p className="mt-3 font-mono text-2xl font-bold text-[#1E2421]">
            {totalJournals} Jurnal
          </p>
          <p className="mt-1 text-xs text-[#525A55]">
            {journals[0]
              ? `Terakhir ditulis ${formatIndoDate(journals[0].entry_date)}`
              : 'Belum ada catatan tersimpan'}
          </p>
        </div>

        <div className="journal-panel border p-5 md:col-span-3">
          <div className="flex items-center justify-between text-xs font-semibold text-[#756547]">
            <span>Total Kata</span>
            <PenTool className="h-4 w-4 text-[#4A5200]" aria-hidden="true" />
          </div>
          <p className="mt-3 font-mono text-2xl font-bold text-[#1E2421]">
            {totalWords.toLocaleString('id-ID')}
          </p>
          <p className="mt-1 font-mono text-xs text-[#525A55]">
            ~{totalJournals ? Math.round(totalWords / totalJournals) : 0} kata/cerita
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="journal-panel an-ornate-frame p-5 sm:p-6 lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-[#1E2421] sm:text-2xl">
            Peta Suasana Hati
          </h2>
          <div className="mt-5 grid items-center gap-6 sm:grid-cols-[190px_1fr]">
            <div
              className="mx-auto flex h-44 w-44 items-center justify-center rounded-full border border-[#8A7C58]/35 p-3"
              style={{ background: moodChart }}
              role="img"
              aria-label={`Diagram suasana hati dari ${totalJournals} cerita`}
            >
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#FFFFF0] text-center shadow-inner">
                <span className="font-mono text-lg font-bold text-[#1E2421]">
                  {totalJournals}
                </span>
                <span className="text-xs text-[#525A55]">Total Jurnal</span>
              </div>
            </div>
            <div className="space-y-3">
              {displayMoodCounts.map((m) => (
                <div key={m.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="inline-flex items-center gap-1.5 text-[#1E2421]">
                      <MoodIcon moodId={m.id} className="h-3.5 w-3.5" />
                      <span>{m.label}</span>
                    </span>
                    <span className="font-mono text-[#1E2421]">{m.pct}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFECE0]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${m.pct}%`, backgroundColor: m.barColor }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 flex items-center gap-2 rounded-xl border border-[#8A7C58]/35 bg-[#FFFDD0] px-3.5 py-2.5 text-xs text-[#1E2421]">
            <Leaf className="h-4 w-4 shrink-0 text-[#4A5200]" aria-hidden="true" />
            <span>
              {totalJournals
                ? `Kamu paling sering menulis saat merasa ${dominantMood.short.toLowerCase()}.`
                : 'Belum ada cerita. Mulai menulis satu catatan untuk melihat peta suasana hatimu.'}
            </span>
          </p>
        </div>

        <div className="journal-panel border p-5 sm:p-6 lg:col-span-5">
          <h2 className="font-display text-xl font-bold text-[#1E2421] sm:text-2xl">
            Ritme Menulis & Lencana
          </h2>

          <p className="mt-3 text-sm font-medium text-[#525A55]">
            Aktivitas Mingguan
          </p>
          <div className="mt-2">
            <div className="grid h-[100px] grid-cols-7 items-end gap-2 border-b border-[#8A7C58]/35 pb-2 sm:gap-3">
              {weeklyData.map((d, i) => (
                <div key={i} className="flex h-full flex-col items-center justify-end gap-1">
                  <span className="font-mono text-[11px] font-semibold text-[#525A55]">
                    {d.count}
                  </span>
                  <div
                    className="w-full max-w-[32px] rounded-t-lg bg-[#008080] transition-all duration-500"
                    style={{
                      height: `${Math.max(4, (d.count / maxWeekly) * 64)}px`,
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-1.5 grid grid-cols-7 gap-2 sm:gap-3">
              {weeklyData.map((d) => (
                <span key={d.day} className="text-center font-mono text-xs text-[#525A55]">
                  {d.day}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <h3 className="text-sm font-semibold text-[#1E2421]">
              Koleksi Lencana Penyemangat
            </h3>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {badges.map((b) => (
                <div
                  key={b.title}
                  className={`flex items-center gap-3 rounded-xl border p-3 transition ${
                    b.featured ? 'sm:col-span-2' : ''
                  } ${
                    b.unlocked
                      ? 'border-[#8A7C58]/60 bg-[#FFFDD0]'
                      : 'border-[#8A7C58]/25 bg-[#FFFFF0] opacity-65'
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8A7C58]/50 bg-[#FFFFF0] text-[#008080]">
                    {b.title === 'Penulis Pagi' ? (
                      <Coffee className="h-5 w-5" aria-hidden="true" />
                    ) : b.title === 'Konsisten 7 Hari' ? (
                      <Flame className="h-5 w-5 text-[#800020]" aria-hidden="true" />
                    ) : (
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-[#1E2421]">
                      {b.title}
                    </p>
                    <p className="text-xs text-[#525A55]">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
