import { useEffect, useState } from 'react';
import { Menu, Trash2 } from 'lucide-react';
import { supabase, isSupabaseConfigured } from './lib/supabaseClient';
import { calculateStreak } from './utils/journalHelpers';
import Sidebar from './components/Sidebar';
import ProfileAvatar from './components/ProfileAvatar';
import BackgroundDecorations from './components/BackgroundDecorations';
import { ArtNouveauArchCrest } from './components/ArtNouveauMotifs';
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import EditorPage from './pages/EditorPage';
import StatsPage from './pages/StatsPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  const [session, setSession] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [activePage, setActivePage] = useState('beranda');
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  const [profile, setProfile] = useState(null);
  const [journals, setJournals] = useState([]);
  const [editingJournal, setEditingJournal] = useState(null);
  const [journalToDelete, setJournalToDelete] = useState(null);
  const [deletingJournal, setDeletingJournal] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoadingAuth(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoadingAuth(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !session?.user) return;
    fetchUserData(session.user.id);
  }, [session]);

  useEffect(() => {
    if (!journalToDelete) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !deletingJournal) {
        setJournalToDelete(null);
        setDeleteError('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [journalToDelete, deletingJournal]);

  const fetchUserData = async (userId) => {
    const [{ data: profileData }, { data: journalData }] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', userId).single(),
      supabase
        .from('journals')
        .select('*')
        .eq('user_id', userId)
        .order('entry_date', { ascending: false })
        .order('created_at', { ascending: false }),
    ]);

    if (profileData) setProfile(profileData);
    if (journalData) setJournals(journalData);
  };

  const handleNavigate = (page) => {
    setActivePage(page);
    if (page === 'tulis') {
      setEditingJournal(null);
      setSidebarOpen(false);
    } else if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  const handleSaveJournal = async (payload) => {
    const userId = session.user.id;
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;

    if (payload.id) {
      const { error } = await supabase
        .from('journals')
        .update({
          title: payload.title,
          content: payload.content,
          mood: payload.mood,
          tags: payload.tags,
          word_count: payload.word_count,
          entry_date: payload.entry_date,
          updated_at: new Date().toISOString(),
        })
        .eq('id', payload.id);

      if (error) throw error;

      await fetchUserData(userId);
      setEditingJournal(null);
      setActivePage('beranda');
      setSidebarOpen(isDesktop);
    } else {
      const { error } = await supabase.from('journals').insert([
        {
          user_id: userId,
          title: payload.title,
          content: payload.content,
          mood: payload.mood,
          tags: payload.tags,
          word_count: payload.word_count,
          entry_date: payload.entry_date,
        },
      ]);

      if (error) throw error;

      await fetchUserData(userId);
      setActivePage('beranda');
      setSidebarOpen(isDesktop);
    }
  };

  const handleDeleteJournal = (journal) => {
    setJournalToDelete(journal);
    setDeleteError('');
  };

  const confirmDeleteJournal = async () => {
    if (!journalToDelete || deletingJournal) return;

    setDeletingJournal(true);
    setDeleteError('');

    try {
      const { error } = await supabase
        .from('journals')
        .delete()
        .eq('id', journalToDelete.id);

      if (error) {
        setDeleteError(error.message);
        return;
      }

      setJournals((prev) =>
        prev.filter((item) => item.id !== journalToDelete.id)
      );
      setJournalToDelete(null);
    } catch (error) {
      setDeleteError(
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan saat menghapus catatan.'
      );
    } finally {
      setDeletingJournal(false);
    }
  };

  const handleSaveProfile = async (updates) => {
    const { data, error } = await supabase
      .from('profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', session.user.id)
      .select()
      .single();

    if (error) throw error;
    if (data) {
      setProfile(data);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-[#FFFFF0] p-6 text-[#1E2421]">
        <div className="journal-panel an-ornate-frame max-w-md p-7">
          <h1 className="font-display text-2xl font-bold text-[#800020]">
            Konfigurasi Belum Lengkap
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#525A55]">
            Periksa kembali pengaturan koneksi pada file{' '}
            <code className="font-mono text-xs">.env</code> di folder utama
            proyek, lalu mulai ulang server pengembangan.
          </p>
        </div>
      </div>
    );
  }

  if (loadingAuth) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="landing-background flex min-h-[100dvh] items-center justify-center px-6 py-12"
      >
        <div className="journal-panel an-ornate-frame w-full max-w-md space-y-4 p-7">
          <div className="flex items-center gap-3">
            <ArtNouveauArchCrest className="h-9 w-9 shrink-0" />
            <p className="font-display text-lg font-bold text-[#1E2421]">
              Menyiapkan buku jurnalmu...
            </p>
          </div>
          <div className="an-skeleton h-5 w-3/4" />
          <div className="an-skeleton h-11 w-full" />
          <div className="an-skeleton h-11 w-full" />
        </div>
      </div>
    );
  }

  if (!session) {
    return <LandingPage />;
  }

  const streak = calculateStreak(journals);
  const todayIso = new Date().toISOString().split('T')[0];
  const todayWords = journals
    .filter((j) => j.entry_date === todayIso)
    .reduce((sum, j) => sum + (j.word_count || 0), 0);

  return (
    <div className="min-h-[100dvh] bg-[#FFFFF0] text-[#1E2421]">
      {activePage === 'tulis' && (
        <header className="relative z-[100] flex min-h-[76px] items-center justify-between border-b border-[#8A7C58]/35 bg-[#FFFFF0]/95 px-4 backdrop-blur-sm sm:px-8">
          <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Buka menu navigasi"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8A7C58]/55 bg-[#FFFFF0] text-[#1E2421] transition hover:bg-[#FFFDD0]"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="flex items-center gap-2.5">
                <ArtNouveauArchCrest className="h-8 w-8 shrink-0" />
                <div>
                  <p className="font-display text-2xl font-bold leading-tight text-[#1E2421]">
                    Ruang Cerita
                  </p>
                  <p className="text-[11px] leading-tight text-[#756547]">
                    Ruang Tenang untuk Ceritamu
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1E2421]">
              <ProfileAvatar
                gender={session.user.user_metadata?.gender}
                name={profile?.nickname || 'Teman'}
                className="h-9 w-9"
                fallbackClassName="bg-[#EBF4F3] text-xs font-bold text-[#005959]"
              />
              <span className="hidden sm:inline">
                {profile?.full_name || profile?.nickname || 'Penulis Jurnal'}
              </span>
            </div>
          </div>
        </header>
      )}

      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        activePage={activePage}
        onNavigate={handleNavigate}
        profile={profile}
        gender={session.user.user_metadata?.gender}
        streak={streak}
        onLogout={handleLogout}
      />

      <main
        className={`journal-workspace relative ${
          activePage === 'tulis' ? 'min-h-[calc(100dvh-76px)]' : 'min-h-[100dvh]'
        } transition-all duration-300 ${
          sidebarOpen && activePage !== 'tulis' ? 'lg:pl-[268px]' : 'lg:pl-0'
        }`}
        data-page={activePage}
      >
        <BackgroundDecorations />
        <div
          className={`relative z-10 mx-auto px-6 pb-12 ${
            activePage === 'tulis'
              ? 'max-w-[820px] pt-6'
              : `max-w-[1280px] pt-24 ${sidebarOpen ? 'lg:pt-10' : 'lg:pt-20'}`
          }`}
        >
          {activePage === 'beranda' && (
            <HomePage
              profile={profile}
              journals={journals}
              streak={streak}
              todayWords={todayWords}
              onNewJournal={() => handleNavigate('tulis')}
              onEditJournal={(journal) => {
                setEditingJournal(journal);
                setActivePage('tulis');
                setSidebarOpen(false);
              }}
              onDeleteJournal={handleDeleteJournal}
            />
          )}

          {activePage === 'tulis' && (
            <EditorPage
              editingJournal={editingJournal}
              profile={profile}
              onSave={handleSaveJournal}
              onCancel={() => {
                setEditingJournal(null);
                setActivePage('beranda');
                setSidebarOpen(
                  typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
                );
              }}
            />
          )}

          {activePage === 'statistik' && (
            <StatsPage journals={journals} streak={streak} />
          )}

          {activePage === 'profil' && (
            <ProfilePage
              user={session.user}
              profile={profile}
              journalsCount={journals.length}
              streak={streak}
              todayWords={todayWords}
              onSaveProfile={handleSaveProfile}
            />
          )}
        </div>
      </main>

      {journalToDelete && (
        <div
          className="fixed inset-0 z-[300] flex items-center justify-center bg-[#1E2421]/45 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget && !deletingJournal) {
              setJournalToDelete(null);
              setDeleteError('');
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-journal-title"
            aria-describedby="delete-journal-description"
            className="journal-panel an-ornate-frame w-full max-w-md p-6 shadow-2xl sm:p-8"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8EAEF] text-[#800020]">
              <Trash2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2
              id="delete-journal-title"
              className="mt-4 text-center font-display text-2xl font-bold text-[#1E2421]"
            >
              Hapus cerita ini?
            </h2>
            <p
              id="delete-journal-description"
              className="mt-2 text-center text-sm leading-relaxed text-[#525A55]"
            >
              Catatan “{journalToDelete.title}” akan dihapus permanen dan tidak
              dapat dipulihkan.
            </p>

            {deleteError && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-[#800020]/35 bg-[#F8EAEF] px-4 py-3 text-sm text-[#800020]"
              >
                {deleteError}
              </p>
            )}

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                autoFocus
                disabled={deletingJournal}
                onClick={() => {
                  setJournalToDelete(null);
                  setDeleteError('');
                }}
                className="an-btn-secondary text-sm"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={deletingJournal}
                onClick={confirmDeleteJournal}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#800020] px-5 py-2.5 text-sm font-semibold text-[#FFFFF0] transition hover:bg-[#640019] disabled:opacity-60"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>{deletingJournal ? 'Menghapus...' : 'Ya, Hapus'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
