import { useState } from 'react';
import {
  ArrowLeft,
  RefreshCw,
  Check,
  Plus,
  X,
  Feather,
  AlertCircle,
} from 'lucide-react';
import { MOODS, WRITING_PROMPTS, countWords } from '../utils/journalHelpers';
import {
  ArtNouveauCornerFiligree,
  MoodIcon,
} from '../components/ArtNouveauMotifs';

export default function EditorPage({
  editingJournal,
  profile,
  onSave,
  onCancel,
}) {
  const [title, setTitle] = useState(editingJournal?.title || '');
  const [entryDate, setEntryDate] = useState(
    editingJournal?.entry_date || new Date().toISOString().split('T')[0]
  );
  const [mood, setMood] = useState(editingJournal?.mood || 'tenang');
  const [tags, setTags] = useState(editingJournal?.tags || ['Refleksi']);
  const [newTag, setNewTag] = useState('');
  const [content, setContent] = useState(editingJournal?.content || '');
  const [promptIdx, setPromptIdx] = useState(0);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const words = countWords(content);
  const target = profile?.daily_word_target || 150;
  const progressPct = Math.min(100, Math.round((words / target) * 100));

  const handleAddTag = (e) => {
    e.preventDefault();
    const clean = newTag.trim().replace(/^#/, '');
    if (clean && !tags.includes(clean)) {
      setTags([...tags, clean]);
    }
    setNewTag('');
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!title.trim() || !content.trim()) {
      setFormError('Judul cerita dan isi jurnal perlu diisi sebelum disimpan.');
      return;
    }

    setSaving(true);
    try {
      await onSave({
        id: editingJournal?.id,
        title: title.trim(),
        content: content.trim(),
        mood,
        tags,
        word_count: words,
        entry_date: entryDate,
      });
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Gagal menyimpan cerita. Coba ulangi sebentar lagi.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <button
        type="button"
        onClick={onCancel}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3 text-sm font-semibold text-[#008080] transition hover:bg-[#FFFDD0]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Beranda</span>
      </button>

      <div className="journal-panel an-ornate-frame relative p-5 sm:p-7">
        <ArtNouveauCornerFiligree className="pointer-events-none absolute left-2 top-2 h-10 w-10 opacity-70" />
        <img
          src="/images/open-journal.png"
          alt=""
          aria-hidden="true"
          width={768}
          height={768}
          className="pointer-events-none absolute right-5 top-5 hidden h-20 w-20 object-contain opacity-75 mix-blend-multiply sm:block"
        />

        <h1 className="relative z-10 font-display text-2xl font-bold text-[#1E2421] sm:text-3xl">
          {editingJournal ? 'Sunting Cerita' : 'Tulis Cerita Hari Ini'}
        </h1>

        <div className="journal-panel--cream relative z-10 mt-4 flex flex-col justify-between gap-3 border border-dashed border-[#8A7C58]/60 px-4 py-3 sm:flex-row sm:items-center">
          <p className="text-sm leading-relaxed text-[#1E2421]">
            <Feather className="mr-2 inline h-4 w-4 text-[#008080]" aria-hidden="true" />
            <strong className="font-semibold text-[#756547]">Pemantik Cerita:</strong>{' '}
            {WRITING_PROMPTS[promptIdx]}
          </p>
          <button
            type="button"
            onClick={() => setPromptIdx((promptIdx + 1) % WRITING_PROMPTS.length)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 self-start rounded-xl border border-[#8A7C58] bg-[#FFFFF0] px-3.5 py-2 text-xs font-semibold text-[#1E2421] transition hover:bg-[#EBF4F3] sm:self-auto"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ganti Ide</span>
          </button>
        </div>

        {formError && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-2.5 rounded-xl border border-[#800020]/35 bg-[#F8EAEF] px-4 py-3 text-sm text-[#800020]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="relative z-10 mt-5 space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="journal-title"
                className="mb-1.5 block text-sm font-medium text-[#1E2421]"
              >
                Judul Cerita
              </label>
              <input
                id="journal-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Beri judul singkat untuk harimu..."
                className="an-input px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="journal-date"
                className="mb-1.5 block text-sm font-medium text-[#1E2421]"
              >
                Tanggal Cerita
              </label>
              <input
                id="journal-date"
                type="date"
                required
                value={entryDate}
                onChange={(e) => setEntryDate(e.target.value)}
                className="an-input px-3.5 py-2.5 font-mono text-sm"
              />
            </div>
          </div>

          <fieldset>
            <legend className="mb-2 block text-sm font-medium text-[#1E2421]">
              Bagaimana suasana hatimu?
            </legend>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
              {MOODS.map((item, idx) => {
                const selected = mood === item.id;
                const isLastOdd = idx === MOODS.length - 1;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setMood(item.id)}
                    className={`relative flex min-h-[84px] flex-col items-center justify-center rounded-xl border p-3 text-center transition ${
                      isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                    } ${item.bg} ${item.text} ${
                      selected
                        ? 'border-2 border-[#008080] shadow-sm'
                        : `${item.border} opacity-90 hover:opacity-100`
                    }`}
                  >
                    {selected && (
                      <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#008080] text-[#FFFFF0]">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                    )}
                    <MoodIcon moodId={item.id} className="h-6 w-6" />
                    <span className="mt-1.5 text-xs font-semibold">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="journal-new-tag"
              className="mb-2 block text-sm font-medium text-[#1E2421]"
            >
              Kategori / Tag
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#8A7C58]/40 bg-[#FFFDD0] px-3 py-1 font-mono text-xs font-medium text-[#1E2421]"
                >
                  <span>#{tag}</span>
                  <button
                    type="button"
                    aria-label={`Hapus tag ${tag}`}
                    onClick={() => handleRemoveTag(tag)}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-lg text-[#525A55] hover:bg-[#F8EAEF] hover:text-[#800020]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </span>
              ))}

              <div className="inline-flex items-center gap-1.5">
                <input
                  id="journal-new-tag"
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleAddTag(e);
                    }
                  }}
                  placeholder="Tambah tag..."
                  className="min-h-[44px] w-32 rounded-xl border border-dashed border-[#8A7C58] bg-[#FFFFF0] px-3 py-1.5 font-mono text-xs text-[#1E2421] focus:border-[#008080]"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  aria-label="Tambah tag"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8A7C58]/60 bg-[#FFFDD0] text-[#1E2421] transition hover:bg-[#EBF4F3]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="journal-content"
              className="mb-2 block text-sm font-medium text-[#1E2421]"
            >
              Isi Jurnal
            </label>
            <textarea
              id="journal-content"
              required
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Mulai tuliskan ceritamu di sini dengan tenang..."
              className="lined-paper w-full rounded-xl border border-[#8A7C58] px-4 py-2 text-base text-[#1E2421] focus:border-[#008080]"
            />
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[#8A7C58]/35 pt-4 sm:flex-row sm:items-center">
            <div className="w-full space-y-1.5 sm:w-auto">
              <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#525A55] sm:justify-start">
                <span>
                  <strong className="text-[#1E2421]">{words}</strong> / {target} kata
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#4A5200]">
                  +1 Stempel Harian
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#EFECE0] sm:w-44">
                <div
                  className="h-full rounded-full bg-[#008080] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
              <button
                type="button"
                onClick={onCancel}
                className="an-btn-secondary text-sm"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="an-btn-primary text-sm"
              >
                {saving ? 'Menyimpan...' : 'Simpan Cerita'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
