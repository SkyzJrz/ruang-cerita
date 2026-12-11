import React, { useState } from 'react';
import { ArrowLeft, RefreshCw, Check, Plus, X, Sparkles } from 'lucide-react';
import { MOODS, WRITING_PROMPTS, countWords } from '../utils/journalHelpers';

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
    if (!title.trim() || !content.trim()) return;
    setSaving(true);
    await onSave({
      id: editingJournal?.id,
      title: title.trim(),
      content: content.trim(),
      mood,
      tags,
      word_count: words,
      entry_date: entryDate,
    });
    setSaving(false);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-3">
      <button
        onClick={onCancel}
        className="inline-flex min-h-[30px] items-center gap-2 text-sm font-medium text-[#6B5747] transition hover:text-[#3B2C24]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Kembali ke Beranda</span>
      </button>

      <div className="journal-panel relative rounded-2xl border p-4 sm:p-5">
        <div className="washi-tape absolute -top-2.5 left-6 h-5 w-20 -rotate-3 rounded-sm sm:left-8 sm:w-24" />
        <div className="washi-tape absolute -top-2.5 right-6 h-5 w-20 rotate-3 rounded-sm sm:right-8 sm:w-24" />
        <img
          src="/images/open-journal.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 hidden h-20 w-20 object-contain opacity-70 mix-blend-multiply sm:block"
        />

        <h2 className="font-serif text-2xl font-bold text-[#3B2C24] sm:text-[30px]">
          {editingJournal ? 'Sunting Cerita' : 'Tulis Cerita Hari Ini'}
        </h2>

        <div className="journal-panel mt-3 flex flex-col justify-between gap-3 rounded-xl border border-dashed px-3.5 py-2.5 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-[#5C493D] sm:text-sm">
            <Sparkles className="mr-2 inline h-4 w-4 text-[#B86B4B]" />
            <strong className="text-[#8C583A]">Pemantik Cerita:</strong>{' '}
            {WRITING_PROMPTS[promptIdx]}
          </p>
          <button
            type="button"
            onClick={() => setPromptIdx((promptIdx + 1) % WRITING_PROMPTS.length)}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-lg border border-[#DCCDBD] bg-[#FFFCF7] px-3 py-1.5 text-xs font-medium text-[#5C493D] transition hover:bg-[#EFE4D6] sm:self-auto"
          >
            <RefreshCw className="h-3 w-3" />
            Ganti Ide
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#3B2C24]">
                Judul Cerita
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Beri judul singkat untuk harimu..."
                className="min-h-[38px] w-full rounded-lg border border-[#DCCDBD] bg-[#FFFCF7] px-3 py-2 text-sm text-[#3B2C24] outline-none transition focus:border-[#B86B4B]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#3B2C24]">
                Tanggal Cerita
              </label>
              <input
                type="date"
                required
                value={entryDate}
                onChange={(e) => setEntryDate(e.target.value)}
                className="min-h-[38px] w-full rounded-lg border border-[#DCCDBD] bg-[#FFFCF7] px-3 py-2 text-sm text-[#3B2C24] outline-none transition focus:border-[#B86B4B]"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#3B2C24]">
              Bagaimana suasana hatimu?
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {MOODS.map((item, idx) => {
                const selected = mood === item.id;
                const isLastOdd = idx === MOODS.length - 1;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMood(item.id)}
                    className={`relative flex min-h-[82px] flex-col items-center justify-center rounded-lg border p-2 text-center transition ${
                      isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                    } ${item.bg} ${
                      selected
                        ? 'border-2 border-[#B86B4B] shadow-sm'
                        : `${item.border} opacity-85 hover:opacity-100`
                    }`}
                  >
                    {selected && (
                      <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#B86B4B] text-white">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    )}
                    <span className="text-[26px]">{item.emoji}</span>
                    <span className="mt-1 text-[11px] font-medium text-[#3B2C24]">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#3B2C24]">
              Kategori / Tag
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F2E7DC] px-3 py-1 text-xs font-medium text-[#5C493D]"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="text-[#8A7768] hover:text-[#3B2C24]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}

              <div className="inline-flex items-center gap-1.5">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddTag(e)}
                  placeholder="Tambah tag..."
                  className="w-28 rounded-full border border-dashed border-[#C9B7A5] bg-transparent px-3 py-1.5 text-xs text-[#3B2C24] outline-none focus:border-[#B86B4B]"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  aria-label="Tambah tag"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EFE4D6] text-[#5C493D] hover:bg-[#E2D5C5]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#3B2C24]">
              Isi Jurnal
            </label>
            <textarea
              required
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Mulai tuliskan ceritamu di sini dengan tenang..."
              className="lined-paper w-full rounded-lg border border-[#DCCDBD] px-3 py-2 text-sm text-[#3B2C24] outline-none transition focus:border-[#B86B4B] sm:px-3"
            />
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-[#E8DED2] pt-3 sm:flex-row sm:items-center">
            <div className="w-full space-y-1.5 sm:w-auto">
              <div className="flex items-center justify-between gap-2 text-xs text-[#6B5747] sm:justify-start">
                <span>
                  <strong>{words}</strong> / {target} kata
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#B86B4B]">
                  <Sparkles className="h-3.5 w-3.5" />
                  +1 Stempel Harian
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EDE3D7] sm:w-36">
                <div
                  className="h-full rounded-full bg-[#B86B4B] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
              <button
                type="button"
                onClick={onCancel}
                className="min-h-[40px] rounded-lg border border-[#DCCDBD] bg-[#FFFDF9] px-5 py-2 text-sm font-medium text-[#5C493D] hover:bg-[#EFE4D6]"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="min-h-[40px] rounded-lg bg-[#B86B4B] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#9E5638] disabled:opacity-60"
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