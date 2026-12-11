import React, { useState } from 'react';
import {
  PenLine,
  Search,
  Flame,
  BookOpen,
  Sparkles,
  Pencil,
  Trash2,
  Leaf,
} from 'lucide-react';
import { MOODS, formatIndoDate, getGreeting } from '../utils/journalHelpers';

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

  return (
    <div className="space-y-5 sm:space-y-5">
      <section className="journal-panel relative overflow-hidden rounded-2xl border p-5 sm:px-7 sm:py-5">
        <Leaf className="pointer-events-none absolute -right-1 -top-2 h-16 w-16 rotate-45 text-[#B89B7D]/30" />
        <Leaf className="pointer-events-none absolute -bottom-3 left-0 h-12 w-12 -rotate-45 text-[#B89B7D]/25" />
        <div className="relative flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="space-y-1">
            <h2 className="font-display text-3xl leading-tight text-[#3B2C24] sm:text-4xl">
              {getGreeting()}, {profile?.nickname || 'Teman'}! ✨
            </h2>
            <p className="text-sm italic leading-snug text-[#4F3B30] sm:text-base">
              Hal-hal kecil yang disyukuri hari ini akan menjadi kenangan indah esok hari.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DACB] bg-[#F9EBDD] px-3 py-1 text-xs font-medium text-[#5C493D]">
                <Flame className="h-3.5 w-3.5 shrink-0 text-[#D97724]" />
                {streak} Hari Beruntun
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DACB] bg-[#F5ECE2] px-3 py-1 text-xs font-medium text-[#5C493D]">
                <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#B86B4B]" />
                {todayWords} / {targetWords} Kata Hari Ini
              </span>
            </div>
          </div>

          <button
            onClick={onNewJournal}
            className="inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#B86B4B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#9E5638] sm:w-auto"
          >
            <PenLine className="h-4 w-4" />
            <span>Tulis Cerita Baru</span>
          </button>
        </div>
      </section>

      {flashbackJournal && (
        <div className="journal-panel flex flex-col justify-between gap-2 rounded-xl border border-dashed px-4 py-2.5 text-xs text-[#6B5747] sm:flex-row sm:items-center">
          <div className="flex items-start gap-2 sm:items-center">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#B86B4B] sm:mt-0" />
            <span className="leading-relaxed">
              <strong>Kilas Balik:</strong> Pada {formatIndoDate(flashbackJournal.entry_date)}{' '}
              kamu menulis tentang{' '}
              <span className="font-semibold text-[#3B2C24]">
                “{flashbackJournal.title}”
              </span>
            </span>
          </div>
          <button
            onClick={() => onEditJournal(flashbackJournal)}
            className="self-end font-semibold text-[#B86B4B] hover:underline sm:self-auto"
          >
            Baca kembali →
          </button>
        </div>
      )}

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative w-full lg:w-[34%] lg:shrink-0">
          <Search className="absolute left-4 top-3.5 h-4 w-4 text-[#9B8879]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul, tag, atau cerita..."
            className="min-h-[38px] w-full rounded-lg border border-[#DCCDBD] bg-[#FFFCF7] py-2 pl-10 pr-4 text-sm text-[#3B2C24] outline-none transition focus:border-[#B86B4B]"
          />
        </div>

        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 lg:flex-1 lg:flex-wrap lg:justify-start lg:overflow-visible lg:pb-0">
          <button
            onClick={() => setSelectedMood('semua')}
            className={`shrink-0 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition ${
              selectedMood === 'semua'
                ? 'border-[#C98B71] bg-[#F4DED4] text-[#4B3328]'
                : 'border-[#DCCDBD] bg-[#FCF8F1] text-[#5C493D] hover:bg-[#EFE4D6]'
            }`}
          >
            Semua
          </button>
          {MOODS.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedMood(m.id)}
              className={`shrink-0 rounded-full border px-2.5 py-1.5 text-xs font-medium transition ${
                selectedMood === m.id
                  ? 'border-[#C98B71] bg-[#F4DED4] text-[#4B3328]'
                  : 'border-[#DCCDBD] bg-[#FCF8F1] text-[#5C493D] hover:bg-[#EFE4D6]'
              }`}
            >
              {m.emoji} {m.short}
            </button>
          ))}
        </div>
      </div>

      {filteredJournals.length === 0 ? (
        <div className="journal-panel flex min-h-[clamp(300px,48vh,560px)] w-full flex-col items-center justify-center rounded-3xl border px-4 py-8 text-center sm:px-8 sm:py-10">
          {emptyImgOk && (
            <img
              src="/images/closed-journal.png"
              alt="Buku jurnal tertutup"
              onError={() => setEmptyImgOk(false)}
              className="mb-4 h-36 w-36 rounded-2xl object-contain mix-blend-multiply"
            />
          )}
          <p className="font-serif text-xl font-bold text-[#3B2C24]">
            Belum ada cerita di halaman ini
          </p>
          <p className="mt-1 max-w-sm text-sm text-[#7D6B5D]">
            Mulai tuangkan pikiranmu hari ini, sekecil apa pun ceritanya.
          </p>
          <button
            onClick={onNewJournal}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#B86B4B] px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#9E5638]"
          >
            <PenLine className="h-3.5 w-3.5" />
            Tulis Jurnal Pertama
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filteredJournals.map((journal, idx) => {
            const moodObj = MOODS.find((m) => m.id === journal.mood) || MOODS[1];
            const readMinutes = Math.max(1, Math.ceil((journal.word_count || 0) / 150));

            return (
              <article
                key={journal.id}
                className="journal-panel relative flex min-h-[194px] flex-col justify-between rounded-xl border p-4 transition hover:-translate-y-0.5 hover:shadow-paper sm:p-4"
              >
                <div
                  className={`washi-tape absolute -top-2.5 h-5 w-20 rounded-sm ${
                    idx % 2 === 0 ? 'left-6 -rotate-2' : 'right-6 rotate-2'
                  }`}
                />

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6F5E50]">
                    <span className="font-medium">
                      {formatIndoDate(journal.entry_date)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium">
                      {moodObj.emoji} {moodObj.short}
                    </span>
                  </div>

                  <h3 className="mt-1 break-words font-serif text-lg font-semibold text-[#3B2C24] sm:text-[19px]">
                    {journal.title}
                  </h3>

                  <p className="mt-1 line-clamp-2 break-words text-[13px] leading-[1.4] text-[#3E352F]">
                    {journal.content}
                  </p>

                  {journal.tags?.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {journal.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F2E7DC] px-2.5 py-0.5 text-xs font-medium text-[#624D3E]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-2.5 flex items-center justify-between border-t border-[#E8DED2] pt-2 text-xs text-[#766657]">
                  <span>
                    {journal.word_count} kata • {readMinutes} mnt baca
                  </span>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => onEditJournal(journal)}
                      className="inline-flex min-h-[32px] items-center gap-1 font-medium text-[#5C493D] transition hover:text-[#B86B4B]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      onClick={() => onDeleteJournal(journal)}
                      className="inline-flex min-h-[32px] items-center gap-1 font-medium text-[#9E5849] transition hover:text-[#7A3527]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Hapus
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