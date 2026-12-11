import React from 'react';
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
  const navItems = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'tulis', label: 'Tulis Jurnal', icon: PenLine },
    { id: 'statistik', label: 'Statistik & Mood', icon: BarChart3 },
    { id: 'profil', label: 'Profil', icon: User },
  ];

  return (
    <>
      {!isEditorPage && <header className="fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between border-b border-[#E6DACB] bg-[#FAF4EC]/95 px-4 backdrop-blur-md lg:hidden no-print">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggle}
            aria-label="Buka menu navigasi"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6DACB] bg-[#FFFDF9] text-[#3B2C24] active:scale-95"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div
            onClick={() => onNavigate('beranda')}
            className="flex cursor-pointer items-center"
          >
            <span className="font-display text-3xl leading-none text-[#3B2C24]">
              Ruang Cerita
            </span>
          </div>
        </div>

        <button
          onClick={() => onNavigate('tulis')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#B86B4B] px-3.5 py-2 text-xs font-semibold text-white shadow-sm active:scale-95"
        >
          <PenLine className="h-3.5 w-3.5" />
          <span>Tulis</span>
        </button>
      </header>}

      {!isOpen && !isEditorPage && (
        <div className="fixed top-5 left-5 z-30 hidden items-center gap-3 lg:flex no-print">
          <button
            onClick={onToggle}
            aria-label="Tampilkan menu samping"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E6DACB] bg-[#FFFDF9] text-[#3B2C24] shadow-card transition hover:bg-[#EFE4D6]"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div
            onClick={() => onNavigate('beranda')}
            className="journal-panel flex cursor-pointer items-center rounded-xl border px-3.5 py-2"
          >
            <span className="font-display text-3xl leading-none text-[#3B2C24]">
              Ruang Cerita
            </span>
          </div>
        </div>
      )}

      {isOpen && (
        <div
          onClick={onToggle}
          className="fixed inset-0 z-40 bg-[#3B2C24]/30 backdrop-blur-[1px] transition-opacity lg:hidden no-print"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[82vw] flex-col justify-between border-r border-[#E6DACB] bg-[#FAF4EC] p-4 shadow-xl transition-transform duration-300 ease-in-out lg:z-40 lg:w-[268px] lg:shadow-none no-print ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="-mx-4 -mt-4 mb-4 flex h-[82px] items-center justify-between border-b border-[#E6DACB] px-4">
            <div className="flex items-center gap-2.5">
              <button
                onClick={onToggle}
                aria-label="Sembunyikan menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6DACB] bg-[#FFFDF9] text-[#3B2C24] transition hover:bg-[#EFE4D6]"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="font-display text-3xl leading-tight text-[#3B2C24]">
                  Ruang Cerita
                </h1>
                <p className="font-hand text-sm leading-none text-[#8C583A]">
                  Ruang Tenang untuk Ceritamu
                </p>
              </div>
            </div>

            <button
              onClick={onToggle}
              aria-label="Tutup menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6DACB] bg-[#FFFDF9] text-[#5C493D] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#B86B4B] text-white shadow-sm'
                      : 'text-[#5C493D] hover:bg-[#EFE4D6]/80 hover:text-[#3B2C24]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2.5 pt-4">
          <div
            onClick={() => onNavigate('profil')}
            className="journal-panel cursor-pointer rounded-2xl border p-3.5 transition hover:border-[#B86B4B]/50"
          >
            <div className="flex items-center gap-3">
              <ProfileAvatar
                gender={gender}
                name={profile?.nickname || 'Teman'}
                className="h-10 w-10"
                fallbackClassName="bg-[#EBD9C5] font-serif text-base font-bold text-[#7A452E]"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[#3B2C24]">
                  {profile?.full_name || 'Penulis Jurnal'}
                </p>
                <div className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-[#FDF1D6] px-2 py-0.5 text-[11px] font-medium text-[#8C6218]">
                  <Flame className="h-3 w-3 shrink-0 text-[#D97724]" />
                  <span>{streak} Hari Beruntun</span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-[#E6DACB] bg-[#FFFDF9]/80 px-3 py-2 text-xs font-medium text-[#7D6B5D] transition hover:bg-[#F8E2DC] hover:text-[#874334]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Keluar Akun</span>
          </button>
        </div>
      </aside>
    </>
  );
}