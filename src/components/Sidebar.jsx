import { useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Home,
  PenLine,
  BarChart3,
  User,
  Flame,
  LogOut,
} from 'lucide-react';
import ProfileAvatar from './ProfileAvatar';
import { ArtNouveauArchCrest } from './ArtNouveauMotifs';

export default function Sidebar({
  isOpen,
  onToggle,
  activePage,
  onNavigate,
  profile,
  gender,
  streak,
  onLogout,
}) {
  const isEditorPage = activePage === 'tulis';
  const closeButtonRef = useRef(null);

  const navItems = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'tulis', label: 'Tulis Jurnal', icon: PenLine },
    { id: 'statistik', label: 'Statistik & Mood', icon: BarChart3 },
    { id: 'profil', label: 'Profil', icon: User },
  ];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && window.innerWidth < 1024) {
        onToggle();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onToggle]);

  return (
    <>
      {!isEditorPage && (
        <header className="fixed inset-x-0 top-0 z-[100] flex h-16 items-center justify-between border-b border-[#8A7C58]/35 bg-[#FFFFF0]/95 px-4 backdrop-blur-sm lg:hidden no-print">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isOpen}
              aria-controls="workspace-sidebar"
              aria-label="Buka menu navigasi"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8A7C58]/60 bg-[#FFFFF0] text-[#1E2421] transition hover:bg-[#FFFDD0]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className="flex min-h-[44px] items-center gap-2 rounded-xl px-1.5 text-left"
            >
              <ArtNouveauArchCrest className="h-8 w-8 shrink-0" />
              <span className="font-display text-2xl font-bold leading-none text-[#1E2421]">
                Ruang Cerita
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('tulis')}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#008080] px-4 py-2 text-xs font-semibold text-[#FFFFF0] shadow-sm transition hover:bg-[#006B6B]"
          >
            <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tulis</span>
          </button>
        </header>
      )}

      {!isOpen && !isEditorPage && (
        <div className="fixed left-5 top-5 z-[100] hidden items-center gap-3 lg:flex no-print">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={false}
            aria-controls="workspace-sidebar"
            aria-label="Tampilkan menu samping"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8A7C58]/60 bg-[#FFFFF0] text-[#1E2421] shadow-card transition hover:bg-[#FFFDD0]"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            className="journal-panel flex min-h-[44px] items-center gap-2.5 border px-3.5 py-2 text-left transition hover:bg-[#FFFDD0]"
          >
            <ArtNouveauArchCrest className="h-7 w-7 shrink-0" />
            <span className="font-display text-2xl font-bold leading-none text-[#1E2421]">
              Ruang Cerita
            </span>
          </button>
        </div>
      )}

      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onToggle}
          className="fixed inset-0 z-[200] bg-[#1E2421]/35 backdrop-blur-[1px] transition-opacity lg:hidden no-print"
        />
      )}

      <aside
        id="workspace-sidebar"
        aria-label="Menu utama aplikasi"
        className={`fixed inset-y-0 left-0 z-[300] flex w-72 max-w-[85vw] flex-col justify-between border-r border-[#8A7C58]/40 bg-[#FFFDD0] p-4 shadow-xl transition-transform duration-300 ease-in-out lg:z-[100] lg:w-[268px] lg:shadow-none no-print ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="-mx-4 -mt-4 mb-5 flex h-[84px] items-center justify-between border-b border-[#8A7C58]/35 bg-[#FFFFF0] px-4">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onToggle}
                aria-expanded={isOpen}
                aria-controls="workspace-sidebar"
                aria-label="Sembunyikan menu"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8A7C58]/55 bg-[#FFFFF0] text-[#1E2421] transition hover:bg-[#FFFDD0]"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
              <div>
                <p className="font-display text-2xl font-bold leading-tight text-[#1E2421]">
                  Ruang Cerita
                </p>
                <p className="text-xs font-medium text-[#756547]">
                  Ruang Tenang untuk Ceritamu
                </p>
              </div>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onToggle}
              aria-label="Tutup menu"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8A7C58]/55 bg-[#FFFFF0] text-[#1E2421] lg:hidden"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mb-2 px-3 font-mono text-[11px] font-medium text-[#756547]">
            Navigasi Jurnal
          </p>

          <nav aria-label="Halaman jurnal" className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigate(item.id)}
                  className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-sm transition ${
                    isActive
                      ? 'border-[#008080] bg-[#008080] font-semibold text-[#FFFFF0] shadow-sm'
                      : 'border-transparent text-[#1E2421] font-medium hover:border-[#8A7C58]/35 hover:bg-[#FFFFF0]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2.5 pt-4">
          <button
            type="button"
            onClick={() => onNavigate('profil')}
            className="journal-panel w-full border p-3.5 text-left transition hover:border-[#008080]"
          >
            <div className="flex items-center gap-3">
              <ProfileAvatar
                gender={gender}
                name={profile?.nickname || 'Teman'}
                className="h-10 w-10"
                fallbackClassName="bg-[#EBF4F3] font-display text-base font-bold text-[#005959]"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-[#1E2421]">
                  {profile?.full_name || 'Penulis Jurnal'}
                </p>
                <div className="mt-1 inline-flex items-center gap-1 rounded-xl border border-[#8A7C58]/45 bg-[#FFF9DC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#5A480D]">
                  <Flame className="h-3 w-3 shrink-0 text-[#800020]" aria-hidden="true" />
                  <span>{streak} Hari Beruntun</span>
                </div>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#8A7C58]/55 bg-[#FFFFF0] px-3 py-2 text-xs font-semibold text-[#525A55] transition hover:border-[#800020]/50 hover:bg-[#F8EAEF] hover:text-[#800020]"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Keluar Akun</span>
          </button>
        </div>
      </aside>
    </>
  );
}
