import { useState } from 'react';
import {
  PenLine,
  Search,
  Flame,
  BookOpen,
  Feather,
  Pencil,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import { MOODS, formatIndoDate, getGreeting } from '../utils/journalHelpers';
import {
  ArtNouveauCornerFiligree,
  MoodIcon,
} from '../components/ArtNouveauMotifs';

export default function HomePage({
  profile,
  journals,
  streak,
  todayWords,
  onNewJournal,
  onEditJournal,
  onDeleteJournal,
}) {
  const [search, setSearch] = useState('');
  const [selectedMood, setSelectedMood] = useState('semua');
  const [emptyImgOk, setEmptyImgOk] = useState(true);

  const targetWords = profile?.daily_word_target || 150;

  const flashbackJournal =
    journals.length > 2 ? journals[journals.length - 1] : journals[0];

  const filteredJournals = journals.filter((item) => {
    const matchesMood = selectedMood === 'semua' || item.mood === selectedMood;
    const keyword = search.toLowerCase();
    const matchesSearch =
      item.title.toLowerCase().includes(keyword) ||
      item.content.toLowerCase().includes(keyword) ||
      (item.tags || []).some((t) => t.toLowerCase().includes(keyword));
    return matchesMood && matchesSearch;
  });

  const hasActiveFilters = Boolean(search.trim()) || selectedMood !== 'semua';

  return (
    <div className="space-y-6">
      <section className="journal-panel--cream an-ornate-frame relative overflow-hidden p-5 sm:px-7 sm:py-6">
        <ArtNouveauCornerFiligree className="pointer-events-none absolute right-2 top-2 h-11 w-11 opacity-75" flipX />
        <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-bold leading-tight text-[#1E2421] sm:text-4xl">
              {getGreeting()}, {profile?.nickname || 'Teman'}
            </h1>
            <p className="max-w-[64ch] text-sm leading-relaxed text-[#525A55] sm:text-base">
              Hal-hal kecil yang disyukuri hari ini akan menjadi kenangan
              hangat ketika dibaca kembali esok hari.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#8A7C58]/50 bg-[#FFFFF0] px-3 py-1.5 font-mono text-xs font-medium text-[#5A480D]">
                <Flame className="h-3.5 w-3.5 shrink-0 text-[#800020]" aria-hidden="true" />
                <span>{streak} Hari Beruntun</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#6F7A29]/45 bg-[#EFF3DE] px-3 py-1.5 font-mono text-xs font-medium text-[#4A5200]">
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {todayWords} / {targetWords} Kata Hari Ini
                </span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onNewJournal}
            className="an-btn-primary w-full shrink-0 text-sm md:w-auto"
          >
            <PenLine className="h-4 w-4" aria-hidden="true" />
            <span>Tulis Cerita Baru</span>
          </button>
        </div>
      </section>

      {flashbackJournal && (
        <div className="journal-panel flex flex-col justify-between gap-3 border border-dashed border-[#8A7C58]/60 px-4 py-3 text-sm text-[#525A55] sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5 sm:items-center">
            <Feather className="mt-0.5 h-4 w-4 shrink-0 text-[#008080] sm:mt-0" aria-hidden="true" />
            <span className="leading-relaxed">
              <strong className="text-[#1E2421]">Kilas Balik:</strong> Pada{' '}
              <span className="font-mono text-xs text-[#756547]">
                {formatIndoDate(flashbackJournal.entry_date)}
              </span>{' '}
              kamu menulis tentang{' '}
              <span className="font-semibold text-[#1E2421]">
                “{flashbackJournal.title}”
              </span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => onEditJournal(flashbackJournal)}
            className="inline-flex min-h-[44px] items-center self-end rounded-xl px-3 text-sm font-semibold text-[#008080] transition hover:bg-[#FFFDD0] sm:self-auto"
          >
            Baca kembali
          </button>
        </div>
      )}

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative w-full lg:w-[34%] lg:shrink-0">
          <label htmlFor="journal-search" className="sr-only">
            Cari judul, tag, atau isi cerita
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#756547]"
            aria-hidden="true"
          />
          <input
            id="journal-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul, tag, atau cerita..."
            className="an-input py-2 pl-10 pr-4 text-sm"
          />
        </div>

        <div
          role="group"
          aria-label="Filter suasana hati"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:flex-1 lg:flex-wrap lg:justify-start lg:overflow-visible lg:pb-0"
        >
          <button
            type="button"
            aria-pressed={selectedMood === 'semua'}
            onClick={() => setSelectedMood('semua')}
            className={`min-h-[44px] shrink-0 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              selectedMood === 'semua'
                ? 'border-[#008080] bg-[#008080] text-[#FFFFF0]'
                : 'border-[#8A7C58]/55 bg-[#FFFFF0] text-[#1E2421] hover:bg-[#FFFDD0]'
            }`}
          >
            Semua
          </button>
          {MOODS.map((m) => {
            const isSelected = selectedMood === m.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedMood(m.id)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                  isSelected
                    ? 'border-[#008080] bg-[#008080] font-semibold text-[#FFFFF0]'
                    : 'border-[#8A7C58]/55 bg-[#FFFFF0] text-[#1E2421] hover:bg-[#FFFDD0]'
                }`}
              >
                <MoodIcon moodId={m.id} className="h-3.5 w-3.5" />
                <span>{m.short}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredJournals.length === 0 ? (
        <div className="journal-panel an-ornate-frame flex min-h-[clamp(300px,46vh,520px)] w-full flex-col items-center justify-center px-4 py-10 text-center sm:px-8">
          {emptyImgOk ? (
            <img
              src="/images/closed-journal.png"
              alt="Buku jurnal tertutup"
              width={768}
              height={768}
              onError={() => setEmptyImgOk(false)}
              className="mb-4 h-36 w-36 rounded-xl object-contain mix-blend-multiply"
            />
          ) : (
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl border border-[#8A7C58]/50 bg-[#FFFDD0] text-[#008080]">
              <BookOpen className="h-7 w-7" aria-hidden="true" />
            </div>
          )}

          <h2 className="font-display text-2xl font-bold text-[#1E2421]">
            {hasActiveFilters
              ? 'Tidak ada cerita yang cocok dengan filter ini'
              : 'Belum ada cerita di halaman ini'}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#525A55]">
            {hasActiveFilters
              ? 'Coba bersihkan kata kunci pencarian atau pilih suasana hati lain untuk menampilkan catatanmu.'
              : 'Mulai tuangkan pikiranmu hari ini, sekecil apa pun ceritanya.'}
          </p>

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedMood('semua');
              }}
              className="an-btn-secondary mt-5 text-sm"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Tampilkan Semua Cerita</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onNewJournal}
              className="an-btn-primary mt-5 text-sm"
            >
              <PenLine className="h-4 w-4" aria-hidden="true" />
              <span>Tulis Jurnal Pertama</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredJournals.map((journal, idx) => {
            const moodObj = MOODS.find((m) => m.id === journal.mood) || MOODS[1];
            const readMinutes = Math.max(1, Math.ceil((journal.word_count || 0) / 150));
            const isLeadEntry = idx === 0 && filteredJournals.length > 1;

            return (
              <article
                key={journal.id}
                className={`an-card-hover relative flex flex-col justify-between border p-5 sm:p-6 ${
                  isLeadEntry
                    ? 'journal-panel--cream an-ornate-frame md:col-span-2'
                    : 'journal-panel'
                }`}
              >
                {isLeadEntry && (
                  <ArtNouveauCornerFiligree
                    className="pointer-events-none absolute right-2 top-2 h-10 w-10 opacity-70"
                    flipX
                  />
                )}

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="font-mono text-[#756547]">
                      {formatIndoDate(journal.entry_date)}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-0.5 font-semibold ${moodObj.bg} ${moodObj.border} ${moodObj.text}`}
                    >
                      <MoodIcon moodId={moodObj.id} className="h-3.5 w-3.5" />
                      <span>{moodObj.short}</span>
                    </span>
                  </div>

                  <h2
                    className={`mt-2.5 break-words font-display font-bold text-[#1E2421] ${
                      isLeadEntry ? 'text-2xl sm:text-[1.75rem]' : 'text-xl'
                    }`}
                  >
                    {journal.title}
                  </h2>

                  <p
                    className={`mt-2 break-words leading-relaxed text-[#525A55] ${
                      isLeadEntry ? 'line-clamp-3 max-w-[72ch] text-base' : 'line-clamp-2 text-sm'
                    }`}
                  >
                    {journal.content}
                  </p>

                  {journal.tags?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {journal.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-xl border border-[#8A7C58]/35 bg-[#FFFDD0] px-2.5 py-0.5 font-mono text-xs text-[#525A55]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#8A7C58]/30 pt-3 text-xs text-[#756547]">
                  <span className="font-mono">
                    {journal.word_count} kata · {readMinutes} mnt baca
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEditJournal(journal)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 font-semibold text-[#008080] transition hover:bg-[#EBF4F3]"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteJournal(journal)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 font-semibold text-[#800020] transition hover:bg-[#F8EAEF]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
