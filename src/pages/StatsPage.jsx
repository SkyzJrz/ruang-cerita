import React from 'react';
import { BookOpen, Flame, PenTool, Smile, Coffee, Leaf } from 'lucide-react';
import { formatIndoDate, MOODS } from '../utils/journalHelpers';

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
    : '#F3E9DC';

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
    },
    {
      title: 'Konsisten 7 Hari',
      desc: 'Menulis 7 hari beruntun',
      unlocked: streak >= 7,
    },
    {
      title: 'Penjaga Cerita',
      desc: 'Mengumpulkan 10+ jurnal',
      unlocked: totalJournals >= 10,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="journal-panel relative overflow-hidden rounded-2xl border p-5 sm:px-7 sm:py-6">
        <Leaf className="pointer-events-none absolute -right-1 -top-3 h-16 w-16 rotate-45 text-[#B89B7D]/30" />
        <h2 className="relative font-serif text-2xl font-bold text-[#3B2C24] sm:text-[30px]">
          Jejak Cerita & Suasana Hatimu
        </h2>
        <p className="relative mt-1 text-sm text-[#6B5747]">
          Merayakan setiap langkah kecil dan perasaan yang sudah kamu tulis.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
        <div className="journal-panel relative rounded-xl border p-4 sm:p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[#7D6B5D]">
            <span>Total Cerita</span>
            <BookOpen className="h-4 w-4 text-[#B86B4B]" />
          </div>
          <p className="mt-2 font-serif text-xl font-bold text-[#3B2C24] sm:text-2xl">
            {totalJournals} Jurnal
          </p>
          <p className="mt-1 text-[11px] text-[#8A7768] sm:text-xs">
            {journals[0] ? `Terakhir ditulis ${formatIndoDate(journals[0].entry_date)}` : 'Belum ada catatan'}
          </p>
        </div>

        <div className="journal-panel rounded-xl border p-4 sm:p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[#7D6B5D]">
            <span>Streak Menulis</span>
            <Flame className="h-4 w-4 text-[#D97724]" />
          </div>
          <p className="mt-2 font-serif text-xl font-bold text-[#3B2C24] sm:text-2xl">
            {streak} Hari
          </p>
          <p className="mt-1 text-[11px] text-[#8A7768] sm:text-xs">
            Pertahankan terus!
          </p>
        </div>

        <div className="journal-panel rounded-xl border p-4 sm:p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[#7D6B5D]">
            <span>Total Kata</span>
            <PenTool className="h-4 w-4 text-[#6D8F6B]" />
          </div>
          <p className="mt-2 font-serif text-xl font-bold text-[#3B2C24] sm:text-2xl">
            {totalWords.toLocaleString('id-ID')} Kata
          </p>
          <p className="mt-1 text-[11px] text-[#8A7768] sm:text-xs">
            ~{totalJournals ? Math.round(totalWords / totalJournals) : 0} kata/cerita
          </p>
        </div>

        <div className="journal-panel rounded-xl border p-4 sm:p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[#7D6B5D]">
            <span>Mood Dominan</span>
            <Smile className="h-4 w-4 text-[#B86B4B]" />
          </div>
          <p className="mt-2 font-serif text-lg font-bold text-[#3B2C24] sm:text-xl">
            {totalJournals ? `${dominantMood.emoji} ${dominantMood.short}` : '-'}
          </p>
          <p className="mt-1 text-[11px] text-[#8A7768] sm:text-xs">
            {totalJournals ? `${dominantMood.pct}% catatan` : 'Belum ada data'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="journal-panel relative rounded-xl border p-5 sm:p-5">
          <div className="washi-tape absolute -top-2.5 left-8 h-5 w-20 -rotate-2 rounded-sm" />
          <h3 className="font-serif text-lg font-bold text-[#3B2C24] sm:text-xl">
            Peta Suasana Hati
          </h3>
          <div className="mt-4 grid items-center gap-5 sm:grid-cols-[190px_1fr]">
            <div
              className="mx-auto flex h-44 w-44 items-center justify-center rounded-full p-3"
              style={{ background: moodChart }}
              role="img"
              aria-label={`Diagram suasana hati dari ${totalJournals} cerita`}
            >
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#FFFCF7] text-center shadow-inner">
                <span className="font-serif text-lg font-bold text-[#3B2C24]">
                  {totalJournals} Jurnal
                </span>
                <span className="text-xs text-[#7D6B5D]">Total</span>
              </div>
            </div>
            <div className="space-y-2.5">
              {displayMoodCounts.map((m) => (
                <div key={m.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-[#3B2C24]">
                      {m.emoji} {m.label}
                    </span>
                    <span className="font-semibold text-[#3B2C24]">{m.pct}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3E9DC]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${m.pct}%`, backgroundColor: m.barColor }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 rounded-lg bg-[#F5ECE2] px-3 py-2 text-xs text-[#5C493D]">
            <Leaf className="mr-1 inline h-3.5 w-3.5 text-[#8B785C]" />
            {totalJournals
              ? `Kamu paling sering bercerita saat merasa ${dominantMood.short.toLowerCase()} dan damai.`
              : 'Mulai menulis untuk melihat peta suasana hatimu.'}
          </p>
        </div>

        <div className="journal-panel relative rounded-xl border p-5 sm:p-5">
          <div className="washi-tape absolute -top-2.5 right-8 h-5 w-20 rotate-2 rounded-sm" />
          <h3 className="font-serif text-lg font-bold text-[#3B2C24] sm:text-xl">
            Ritme Menulis & Lencana
          </h3>

          <p className="mt-3 text-sm text-[#5C493D]">Aktivitas Mingguan</p>
          <div className="mt-2">
            <div className="grid h-[94px] grid-cols-7 items-end gap-2 border-b border-[#F0E6D8] pb-2 sm:gap-3">
              {weeklyData.map((d, i) => (
                <div key={i} className="flex h-full flex-col items-center justify-end gap-1">
                  <span className="text-[11px] font-semibold text-[#7D6B5D]">
                    {d.count}
                  </span>
                  <div
                    className="w-full max-w-[34px] rounded-t-md bg-[#B86B4B] transition-all duration-500"
                    style={{
                      height: `${Math.max(4, (d.count / maxWeekly) * 62)}px`,
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-7 gap-2 sm:gap-3">
              {weeklyData.map((d) => (
                <span key={d.day} className="text-center text-xs font-medium text-[#5C493D]">
                  {d.day}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <h4 className="text-sm font-medium text-[#3B2C24]">
              Koleksi Lencana Penyemangat
            </h4>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {badges.map((b) => (
                <div
                  key={b.title}
                  className={`flex flex-col items-center gap-2 rounded-lg border p-2 text-center transition ${
                    b.unlocked
                      ? 'border-[#DFC5A7] bg-[#FAF1E4]'
                      : 'border-[#EDE4D8] bg-[#FAF7F2] opacity-60'
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#CDAF8D] bg-[#F5E6D1] text-[#9A674A]">
                    {b.title === 'Penulis Pagi' ? <Coffee className="h-5 w-5" /> : b.title === 'Konsisten 7 Hari' ? <Flame className="h-5 w-5" /> : <BookOpen className="h-5 w-5" />}
                  </div>
                  <div>
                    <p className="font-serif text-xs font-bold text-[#3B2C24]">
                      {b.title}
                    </p>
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