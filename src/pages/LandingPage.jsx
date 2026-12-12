import { useState, useRef } from 'react';
import {
  Mail,
  Lock,
  User,
  AtSign,
  Eye,
  EyeOff,
  Menu,
  X,
  AlertCircle,
  CheckCircle2,
  BookOpen,
  Feather,
  Printer,
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { MOODS } from '../utils/journalHelpers';
import BackgroundDecorations from '../components/BackgroundDecorations';
import {
  ArtNouveauArchCrest,
  ArtNouveauCornerFiligree,
  ArtNouveauDivider,
  MoodIcon,
} from '../components/ArtNouveauMotifs';

const SAMPLE_ENTRIES = [
  {
    id: 'tenang',
    dateLabel: 'Sabtu Pagi · 07:15 WIB',
    title: 'Teh Hangat Sebelum Kota Terbangun',
    prompt: 'Apa satu momen sederhana yang membuatmu tersenyum hari ini?',
    excerpt:
      'Udara pagi masih dingin ketika aku membuka jendela dapur. Tidak ada agenda mendesak hari ini, cukup sepuluh menit menuliskan isi kepala sebelum mulai beraktivitas.',
    tags: ['Pagi', 'Refleksi'],
    wordCount: 28,
  },
  {
    id: 'bahagia',
    dateLabel: 'Rabu Sore · 17:40 WIB',
    title: 'Menyelesaikan Bab Pertama Proyek Pribadi',
    prompt: 'Ceritakan satu hal baik yang kamu lakukan untuk dirimu sendiri hari ini.',
    excerpt:
      'Setelah sempat tertunda dua minggu, akhirnya bagian pembuka selesai ditulis dengan rapi. Rasanya lega melihat progres kecil yang tetap bergerak maju.',
    tags: ['Pencapaian', 'Syukur'],
    wordCount: 24,
  },
  {
    id: 'gelisah',
    dateLabel: 'Minggu Malam · 21:10 WIB',
    title: 'Mengurai Pikiran Sebelum Tidur',
    prompt: 'Jika hari ini adalah sebuah cuaca, akan seperti apa rasanya?',
    excerpt:
      'Hari ini terasa padat dan melelahkan, tetapi menuangkan kekhawatiran ke halaman kosong membantu memilah mana hal yang bisa diselesaikan besok dan mana yang perlu dilepas.',
    tags: ['Malam', 'Jeda'],
    wordCount: 27,
  },
];

function translateAuthError(msg = '') {
  const lower = msg.toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return 'User ID atau kata sandi belum sesuai.';
  }
  if (lower.includes('user already registered')) {
    return 'Email ini sudah terdaftar. Silakan masuk menggunakan User ID kamu.';
  }
  if (lower.includes('rate limit')) {
    return 'Batas pengiriman email tercapai. Matikan konfirmasi email terlebih dahulu.';
  }
  return msg || 'Terjadi kendala saat memproses permintaanmu.';
}

export default function LandingPage() {
  const [mode, setMode] = useState('login');
  const [userId, setUserId] = useState('');
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedSampleId, setSelectedSampleId] = useState('tenang');
  const [fieldErrors, setFieldErrors] = useState({});
  const [message, setMessage] = useState({ type: '', text: '' });

  const userIdInputRef = useRef(null);

  const selectedSample =
    SAMPLE_ENTRIES.find((item) => item.id === selectedSampleId) || SAMPLE_ENTRIES[0];
  const selectedSampleMood =
    MOODS.find((item) => item.id === selectedSample.id) || MOODS[1];

  const todayFormatted = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const switchAuthMode = (nextMode, shouldFocus = false) => {
    setMode(nextMode);
    setFieldErrors({});
    setMessage({ type: '', text: '' });
    if (shouldFocus) {
      document.getElementById('auth')?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        userIdInputRef.current?.focus();
      }, 280);
    }
  };

  const validateForm = () => {
    const errors = {};
    const cleanUserId = userId.trim().toLowerCase().replace(/\s+/g, '');

    if (!cleanUserId) {
      errors.userId = 'User ID wajib diisi.';
    }

    if (mode === 'register') {
      if (!fullName.trim()) {
        errors.fullName = 'Nama lengkap wajib diisi.';
      }
      if (!email.trim() || !email.includes('@')) {
        errors.email = 'Masukkan alamat email yang valid.';
      }
      if (!gender) {
        errors.gender = 'Pilih salah satu jenis kelamin.';
      }
    }

    if (!password || password.length < 6) {
      errors.password = 'Kata sandi minimal terdiri dari 6 karakter.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    const cleanUserId = userId.trim().toLowerCase().replace(/\s+/g, '');

    try {
      if (mode === 'register') {
        const { data: existingEmail } = await supabase.rpc(
          'get_email_by_username',
          { p_username: cleanUserId }
        );

        if (existingEmail) {
          setFieldErrors((prev) => ({
            ...prev,
            userId: `User ID "${cleanUserId}" sudah digunakan. Pilih nama lain.`,
          }));
          throw new Error(
            `User ID "${cleanUserId}" sudah digunakan. Coba pilih User ID lain.`
          );
        }

        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              username: cleanUserId,
              full_name: fullName.trim() || cleanUserId,
              gender,
            },
          },
        });

        if (error) throw error;

        if (!data.session) {
          setMessage({
            type: 'success',
            text: `Akun "${cleanUserId}" berhasil dibuat. Silakan masuk menggunakan User ID kamu.`,
          });
          setMode('login');
          setFieldErrors({});
        }
      } else {
        const { data: resolvedEmail, error: lookupError } = await supabase.rpc(
          'get_email_by_username',
          { p_username: cleanUserId }
        );

        if (lookupError) throw lookupError;
        if (!resolvedEmail) {
          throw new Error(
            `User ID "${cleanUserId}" tidak ditemukan. Periksa kembali atau daftar akun baru.`
          );
        }

        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: resolvedEmail,
          password,
        });

        if (signInError) throw signInError;
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: translateAuthError(err.message),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTabKeyDown = (event, currentMode) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      switchAuthMode(currentMode === 'login' ? 'register' : 'login', false);
    }
  };

  return (
    <div className="landing-background flex min-h-[100dvh] flex-col text-[#1E2421]">
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <BackgroundDecorations />

      <header className="sticky top-0 z-[100] w-full border-b border-[#8A7C58]/40 bg-[#FFFFF0]/95 shadow-[0_2px_12px_rgba(30,36,33,0.04)] backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-6 py-3">
          <a
            href="#beranda-hero"
            className="flex min-h-[44px] min-w-0 items-center gap-2.5 rounded-xl py-0.5 text-left transition hover:opacity-90 sm:gap-3"
          >
            <ArtNouveauArchCrest className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
            <div className="min-w-0">
              <span className="block whitespace-nowrap font-display text-xl font-bold leading-none tracking-tight text-[#1E2421] sm:text-[1.65rem]">
                Ruang Cerita
              </span>
              <span className="mt-1 hidden text-xs font-medium tracking-[0.03em] text-[#756547] sm:block">
                Ruang Tenang untuk Ceritamu
              </span>
            </div>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-3 md:flex"
          >
            <a
              href="#keistimewaan"
              className="inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-medium tracking-[0.02em] text-[#1E2421] transition hover:bg-[#FFFDD0] hover:text-[#008080]"
            >
              Keistimewaan
            </a>
            <a
              href="#contoh-halaman"
              className="inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-medium tracking-[0.02em] text-[#1E2421] transition hover:bg-[#FFFDD0] hover:text-[#008080]"
            >
              Contoh Halaman
            </a>
            <button
              type="button"
              onClick={() => switchAuthMode('login', true)}
              className="an-btn-primary ml-1 text-sm"
            >
              Masuk ke Jurnal
            </button>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => switchAuthMode('login', true)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#008080] px-4 py-2 text-sm font-semibold text-[#FFFFF0] transition hover:bg-[#006B6B]"
            >
              Masuk
            </button>
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-landing-nav"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#8A7C58] bg-[#FFFFF0] text-[#1E2421] transition hover:bg-[#FFFDD0]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-landing-nav"
            aria-label="Navigasi seluler"
            className="border-t border-[#8A7C58]/30 bg-[#FFFDD0] px-6 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              <a
                href="#keistimewaan"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#1E2421] hover:bg-[#FFFFF0]"
              >
                Keistimewaan
              </a>
              <a
                href="#contoh-halaman"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#1E2421] hover:bg-[#FFFFF0]"
              >
                Contoh Halaman
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  switchAuthMode('register', true);
                }}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-left text-sm font-semibold text-[#008080] hover:bg-[#FFFFF0]"
              >
                Daftar Akun Baru
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1">
        <section
          id="beranda-hero"
          className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-10 px-6 pb-12 pt-10 lg:grid-cols-12 lg:gap-14 lg:py-14"
        >
          <div className="an-enter flex flex-col items-start space-y-6 lg:col-span-7">
            <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#1E2421]">
              Simpan Setiap Cerita Hangat dalam Hari-Harimu
            </h1>

            <p className="max-w-[72ch] text-base leading-[1.6] text-[#525A55] sm:text-[1.0625rem]">
              Ruang Cerita adalah buku harian pribadi untuk menuliskan pikiran,
              merawat suasana hati, dan menjaga kebiasaan mencatat setiap hari
              dengan tenang.
            </p>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => switchAuthMode('register', true)}
                className="an-btn-primary w-full sm:w-auto"
              >
                <Feather className="h-4 w-4" aria-hidden="true" />
                <span>Daftar & Mulai Menulis</span>
              </button>
              <a
                href="#contoh-halaman"
                className="an-btn-secondary w-full sm:w-auto"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Lihat Contoh Halaman</span>
              </a>
            </div>

            <div className="an-enter an-enter-delay-1 journal-panel--cream an-ornate-frame relative mt-2 w-full overflow-hidden p-5 sm:p-6">
              <ArtNouveauCornerFiligree className="pointer-events-none absolute right-2 top-2 h-11 w-11 opacity-75" flipX />

              <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex-1 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#756547]">
                    <span>{todayFormatted}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#6F7A29]/45 bg-[#EFF3DE] px-2.5 py-0.5 font-medium text-[#4A5200]">
                      <MoodIcon moodId="tenang" className="h-3.5 w-3.5" />
                      <span>Tenang</span>
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold leading-snug text-[#1E2421]">
                    Pagi di Sudut Ruang
                  </h2>

                  <p className="max-w-[46ch] text-sm leading-[1.6] text-[#525A55]">
                    Menyeruput teh hangat sambil merangkum pikiran sebelum hari
                    dimulai, agar hal kecil tetap teringat.
                  </p>

                  <p className="font-mono text-xs text-[#756547]">
                    Contoh catatan pribadi
                  </p>
                </div>

                <div className="shrink-0 self-center sm:self-end">
                  <img
                    src="/images/hero-stationery.png"
                    alt="Ilustrasi perlengkapan tulis buku jurnal dan pena"
                    width={768}
                    height={768}
                    fetchPriority="high"
                    className="h-36 w-36 rounded-xl object-contain mix-blend-multiply sm:h-40 sm:w-40"
                  />
                </div>
              </div>
            </div>
          </div>

          <div
            id="auth"
            className="an-enter an-enter-delay-2 w-full scroll-mt-24 lg:col-span-5"
          >
            <div className="journal-panel an-ornate-frame relative mx-auto w-full max-w-lg p-6 sm:p-8 lg:max-w-none">
              <ArtNouveauCornerFiligree className="pointer-events-none absolute left-2 top-2 h-10 w-10 opacity-70" />
              <ArtNouveauCornerFiligree className="pointer-events-none absolute right-2 top-2 h-10 w-10 opacity-70" flipX />

              <div
                role="tablist"
                aria-label="Pilih mode masuk atau daftar akun"
                className="relative z-10 grid grid-cols-2 gap-1.5 rounded-xl border border-[#8A7C58]/45 bg-[#FFFDD0] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-login"
                  aria-selected={mode === 'login'}
                  aria-controls="auth-form-panel"
                  onClick={() => switchAuthMode('login', false)}
                  onKeyDown={(e) => handleTabKeyDown(e, 'login')}
                  className={`min-h-[44px] rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    mode === 'login'
                      ? 'bg-[#008080] text-[#FFFFF0] shadow-sm'
                      : 'text-[#1E2421] hover:bg-[#FFFFF0]/80'
                  }`}
                >
                  Masuk
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-register"
                  aria-selected={mode === 'register'}
                  aria-controls="auth-form-panel"
                  onClick={() => switchAuthMode('register', false)}
                  onKeyDown={(e) => handleTabKeyDown(e, 'register')}
                  className={`min-h-[44px] rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    mode === 'register'
                      ? 'bg-[#008080] text-[#FFFFF0] shadow-sm'
                      : 'text-[#1E2421] hover:bg-[#FFFFF0]/80'
                  }`}
                >
                  Daftar Akun
                </button>
              </div>

              <div
                id="auth-form-panel"
                role="tabpanel"
                aria-labelledby={mode === 'login' ? 'tab-login' : 'tab-register'}
                className="relative z-10"
              >
                <h2 className="mt-6 text-center font-display text-2xl font-bold text-[#1E2421]">
                  {mode === 'login' ? 'Masuk ke Buku Jurnalmu' : 'Mulai Buku Jurnalmu'}
                </h2>
                <p className="mt-1 text-center text-sm text-[#525A55]">
                  {mode === 'login'
                    ? 'Lanjutkan catatan harianmu dengan User ID.'
                    : 'Buat ruang jurnal pribadi dengan akun barumu.'}
                </p>

                {message.text && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className={`mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm leading-relaxed ${
                      message.type === 'error'
                        ? 'border-[#800020]/35 bg-[#F8EAEF] text-[#800020]'
                        : 'border-[#6F7A29]/45 bg-[#EFF3DE] text-[#4A5200]'
                    }`}
                  >
                    {message.type === 'error' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{message.text}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="user-id-input"
                      className="mb-1.5 block text-sm font-medium tracking-[0.02em] text-[#1E2421]"
                    >
                      User ID
                    </label>
                    <div className="relative">
                      <AtSign
                        className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#756547]"
                        aria-hidden="true"
                      />
                      <input
                        ref={userIdInputRef}
                        id="user-id-input"
                        name="username"
                        type="text"
                        autoComplete="username"
                        required
                        aria-invalid={Boolean(fieldErrors.userId)}
                        aria-describedby={fieldErrors.userId ? 'user-id-error' : undefined}
                        value={userId}
                        onChange={(e) => {
                          setUserId(e.target.value);
                          if (fieldErrors.userId) {
                            setFieldErrors((prev) => ({ ...prev, userId: '' }));
                          }
                        }}
                        placeholder="contoh: sari_pagi"
                        className="an-input py-2.5 pl-10 pr-4 text-sm"
                      />
                    </div>
                    {fieldErrors.userId && (
                      <p id="user-id-error" className="mt-1 text-xs font-medium text-[#800020]">
                        {fieldErrors.userId}
                      </p>
                    )}
                  </div>

                  {mode === 'register' && (
                    <>
                      <div>
                        <label
                          htmlFor="full-name-input"
                          className="mb-1.5 block text-sm font-medium tracking-[0.02em] text-[#1E2421]"
                        >
                          Nama Lengkap
                        </label>
                        <div className="relative">
                          <User
                            className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#756547]"
                            aria-hidden="true"
                          />
                          <input
                            id="full-name-input"
                            name="fullName"
                            type="text"
                            autoComplete="name"
                            required
                            aria-invalid={Boolean(fieldErrors.fullName)}
                            aria-describedby={
                              fieldErrors.fullName ? 'full-name-error' : undefined
                            }
                            value={fullName}
                            onChange={(e) => {
                              setFullName(e.target.value);
                              if (fieldErrors.fullName) {
                                setFieldErrors((prev) => ({ ...prev, fullName: '' }));
                              }
                            }}
                            placeholder="Nama lengkap kamu"
                            className="an-input py-2.5 pl-10 pr-4 text-sm"
                          />
                        </div>
                        {fieldErrors.fullName && (
                          <p
                            id="full-name-error"
                            className="mt-1 text-xs font-medium text-[#800020]"
                          >
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email-input"
                          className="mb-1.5 block text-sm font-medium tracking-[0.02em] text-[#1E2421]"
                        >
                          Email
                        </label>
                        <div className="relative">
                          <Mail
                            className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#756547]"
                            aria-hidden="true"
                          />
                          <input
                            id="email-input"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            aria-invalid={Boolean(fieldErrors.email)}
                            aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (fieldErrors.email) {
                                setFieldErrors((prev) => ({ ...prev, email: '' }));
                              }
                            }}
                            placeholder="email@contoh.com"
                            className="an-input py-2.5 pl-10 pr-4 text-sm"
                          />
                        </div>
                        {fieldErrors.email && (
                          <p id="email-error" className="mt-1 text-xs font-medium text-[#800020]">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>

                      <fieldset>
                        <legend className="mb-1.5 block text-sm font-medium tracking-[0.02em] text-[#1E2421]">
                          Jenis Kelamin
                        </legend>
                        <div className="grid grid-cols-2 gap-2.5">
                          <label
                            className={`flex min-h-[48px] items-center gap-2.5 rounded-xl border p-2.5 text-sm transition ${
                              gender === 'male'
                                ? 'border-[#008080] bg-[#EBF4F3] font-semibold text-[#005959]'
                                : 'border-[#8A7C58] bg-[#FFFFF0] text-[#1E2421] hover:bg-[#FFFDD0]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="gender"
                              value="male"
                              required
                              checked={gender === 'male'}
                              onChange={(e) => {
                                setGender(e.target.value);
                                if (fieldErrors.gender) {
                                  setFieldErrors((prev) => ({ ...prev, gender: '' }));
                                }
                              }}
                              className="accent-[#008080]"
                            />
                            <img
                              src="/images/avatar-male.png"
                              alt=""
                              width={512}
                              height={512}
                              className="h-8 w-8 rounded-full object-cover"
                            />
                            <span>Laki-laki</span>
                          </label>
                          <label
                            className={`flex min-h-[48px] items-center gap-2.5 rounded-xl border p-2.5 text-sm transition ${
                              gender === 'female'
                                ? 'border-[#008080] bg-[#EBF4F3] font-semibold text-[#005959]'
                                : 'border-[#8A7C58] bg-[#FFFFF0] text-[#1E2421] hover:bg-[#FFFDD0]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="gender"
                              value="female"
                              required
                              checked={gender === 'female'}
                              onChange={(e) => {
                                setGender(e.target.value);
                                if (fieldErrors.gender) {
                                  setFieldErrors((prev) => ({ ...prev, gender: '' }));
                                }
                              }}
                              className="accent-[#008080]"
                            />
                            <img
                              src="/images/avatar-female.png"
                              alt=""
                              width={512}
                              height={512}
                              className="h-8 w-8 rounded-full object-cover"
                            />
                            <span>Perempuan</span>
                          </label>
                        </div>
                        {fieldErrors.gender && (
                          <p className="mt-1 text-xs font-medium text-[#800020]">
                            {fieldErrors.gender}
                          </p>
                        )}
                      </fieldset>
                    </>
                  )}

                  <div>
                    <label
                      htmlFor="password-input"
                      className="mb-1.5 block text-sm font-medium tracking-[0.02em] text-[#1E2421]"
                    >
                      Kata Sandi
                    </label>
                    <div className="relative">
                      <Lock
                        className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#756547]"
                        aria-hidden="true"
                      />
                      <input
                        id="password-input"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete={
                          mode === 'login' ? 'current-password' : 'new-password'
                        }
                        required
                        minLength={6}
                        aria-invalid={Boolean(fieldErrors.password)}
                        aria-describedby={
                          fieldErrors.password ? 'password-error' : 'password-hint'
                        }
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (fieldErrors.password) {
                            setFieldErrors((prev) => ({ ...prev, password: '' }));
                          }
                        }}
                        placeholder="Minimal 6 karakter"
                        className="an-input py-2.5 pl-10 pr-12 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword
                            ? 'Sembunyikan kata sandi'
                            : 'Tampilkan kata sandi'
                        }
                        className="absolute right-0 top-0 flex h-[44px] w-[44px] items-center justify-center rounded-xl text-[#525A55] transition hover:bg-[#FFFDD0] hover:text-[#1E2421]"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    <p id="password-hint" className="mt-1 font-mono text-[11px] text-[#756547]">
                      Minimal 6 karakter.
                    </p>
                    {fieldErrors.password && (
                      <p id="password-error" className="mt-1 text-xs font-medium text-[#800020]">
                        {fieldErrors.password}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="an-btn-primary w-full text-sm"
                  >
                    {loading
                      ? 'Sedang memproses...'
                      : mode === 'login'
                      ? 'Masuk ke Jurnal'
                      : 'Daftar & Mulai Menulis'}
                  </button>
                </form>

                <ArtNouveauDivider className="my-5" />

                <button
                  type="button"
                  onClick={() =>
                    switchAuthMode(mode === 'login' ? 'register' : 'login', false)
                  }
                  className="an-btn-secondary w-full text-sm"
                >
                  {mode === 'login'
                    ? 'Buat Akun Baru Gratis'
                    : 'Sudah Punya Akun? Masuk'}
                </button>
              </div>
            </div>
          </div>
        </section>

        <section
          id="keistimewaan"
          className="mx-auto w-full max-w-[1280px] scroll-mt-24 px-6 py-[clamp(4rem,8vw,7rem)]"
        >
          <ArtNouveauDivider className="mb-10" />

          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#1E2421] sm:text-4xl">
                Dirancang untuk Menulis Tanpa Tekanan
              </h2>
              <p className="mt-2 max-w-[66ch] text-base leading-[1.6] text-[#525A55]">
                Bukan sekadar kotak teks kosong. Setiap bagian di Ruang Cerita
                membantu merapikan cerita harianmu dari halaman ke arsip.
              </p>
            </div>
            <p className="font-mono text-xs text-[#756547]">
              Lembar bergaris · Mood · Ekspor PDF
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article className="an-card-hover journal-panel--cream an-ornate-frame flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <div className="flex-1 space-y-3">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[#008080]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>01 / Lembar Tulis</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#1E2421]">
                    Kertas Bergaris dan Pemantik Cerita
                  </h3>
                  <p className="max-w-[54ch] text-sm leading-[1.6] text-[#525A55] sm:text-base">
                    Tulis di atas halaman bergaris dengan irama 32 piksel,
                    lengkapi tag topik buatanmu sendiri, dan gunakan lima
                    pemantik pertanyaan saat pikiran terasa buntu.
                  </p>
                </div>

                <img
                  src="/images/open-journal.png"
                  alt="Ilustrasi buku jurnal terbuka untuk menulis cerita harian"
                  width={768}
                  height={768}
                  className="h-32 w-32 shrink-0 self-center rounded-xl object-contain mix-blend-multiply sm:h-40 sm:w-40"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#8A7C58]/35 pt-4 font-mono text-xs text-[#756547]">
                <span className="rounded-xl border border-[#8A7C58]/40 bg-[#FFFFF0] px-3 py-1">
                  Target kata harian dapat diatur 50 hingga 500 kata
                </span>
                <span className="rounded-xl border border-[#8A7C58]/40 bg-[#FFFFF0] px-3 py-1">
                  Penghitung kata langsung
                </span>
              </div>
            </article>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <article className="an-card-hover journal-panel an-ornate-frame p-6">
                <div className="font-mono text-xs text-[#800020]">
                  02 / Peta Suasana Hati
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#1E2421]">
                  Lima Kondisi Perasaan yang Jelas
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-[#525A55]">
                  Tandai setiap cerita dengan ikon dan warna terkurasi sehingga
                  pola emosimu mudah dibaca kembali dari waktu ke waktu.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {MOODS.map((m) => (
                    <span
                      key={m.id}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold ${m.bg} ${m.border} ${m.text}`}
                    >
                      <MoodIcon moodId={m.id} className="h-3.5 w-3.5" />
                      <span>{m.short}</span>
                    </span>
                  ))}
                </div>
              </article>

              <article className="an-card-hover journal-panel border border-[#8A7C58]/55 border-l-4 border-l-[#008080] p-6">
                <div className="flex items-center gap-2 font-mono text-xs text-[#4A5200]">
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>03 / Arsip & Kilas Balik</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#1E2421]">
                  Jejak Konsistensi dan Cetak PDF
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-[#525A55]">
                  Lihat ringkasan mingguan, temukan kembali catatan lama melalui
                  Kilas Balik, atau unduh seluruh jurnal sebagai dokumen PDF dari
                  halaman Profil.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          id="contoh-halaman"
          className="mx-auto w-full max-w-[1280px] scroll-mt-24 px-6 pb-[clamp(4rem,8vw,7rem)]"
        >
          <ArtNouveauDivider className="mb-10" />

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <p className="font-mono text-xs text-[#756547]">
                Pratinjau Interaktif · Contoh Lembar
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#1E2421]">
                Lihat Bentuk Halaman Catatanmu
              </h2>
              <p className="text-sm leading-[1.6] text-[#525A55]">
                Pilih salah satu suasana hati di bawah untuk melihat bagaimana
                Ruang Cerita menyusun tanggal, pemantik, dan isi catatan.
              </p>

              <div className="flex flex-col gap-2 pt-2" role="group" aria-label="Pilih contoh suasana hati">
                {SAMPLE_ENTRIES.map((entry) => {
                  const moodItem = MOODS.find((m) => m.id === entry.id) || MOODS[1];
                  const isSelected = selectedSample.id === entry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedSampleId(entry.id)}
                      className={`flex min-h-[48px] w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition ${
                        isSelected
                          ? 'border-[#008080] bg-[#008080] font-semibold text-[#FFFFF0]'
                          : 'border-[#8A7C58]/60 bg-[#FFFFF0] text-[#1E2421] hover:bg-[#FFFDD0]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <MoodIcon moodId={moodItem.id} className="h-4 w-4" />
                        <span>{moodItem.label}</span>
                      </span>
                      <span
                        className={`font-mono text-xs ${
                          isSelected ? 'text-[#FFFDD0]' : 'text-[#756547]'
                        }`}
                      >
                        {entry.wordCount} kata
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="journal-panel an-ornate-frame overflow-hidden p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8A7C58]/35 pb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-[#756547]">
                      {selectedSample.dateLabel}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-semibold ${selectedSampleMood.bg} ${selectedSampleMood.border} ${selectedSampleMood.text}`}
                    >
                      <MoodIcon moodId={selectedSampleMood.id} className="h-3.5 w-3.5" />
                      <span>{selectedSampleMood.short}</span>
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#756547]">
                    Contoh catatan (bukan data pengguna)
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-dashed border-[#8A7C58]/60 bg-[#FFFDD0]/70 px-4 py-3 text-xs leading-relaxed text-[#525A55]">
                  <strong className="font-semibold text-[#756547]">
                    Pemantik Cerita:
                  </strong>{' '}
                  {selectedSample.prompt}
                </div>

                <div className="lined-paper mt-5 rounded-xl border border-[#8A7C58]/40 p-5 sm:p-6">
                  <h3 className="font-display text-2xl font-bold text-[#1E2421]">
                    {selectedSample.title}
                  </h3>
                  <p className="mt-2 max-w-[68ch] text-base leading-[32px] text-[#1E2421]">
                    {selectedSample.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap gap-2">
                    {selectedSample.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-xl border border-[#8A7C58]/40 bg-[#FFFDD0] px-3 py-1 font-mono text-xs text-[#525A55]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => switchAuthMode('register', true)}
                    className="an-btn-primary text-sm"
                  >
                    Mulai Lembar Jurnalmu
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#8A7C58]/45 bg-[#FFFDD0]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col justify-between gap-6 px-6 py-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <ArtNouveauArchCrest className="h-9 w-9 shrink-0" />
            <div>
              <p className="font-display text-lg font-bold text-[#1E2421]">
                Ruang Cerita
              </p>
              <p className="text-xs text-[#525A55]">
                Catatan harian pribadi untuk merangkum hari dengan tenang.
              </p>
            </div>
          </div>

          <nav aria-label="Navigasi kaki halaman" className="flex flex-wrap items-center gap-2">
            <a
              href="#beranda-hero"
              className="inline-flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#1E2421] hover:bg-[#FFFFF0] hover:text-[#008080]"
            >
              Atas
            </a>
            <a
              href="#keistimewaan"
              className="inline-flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#1E2421] hover:bg-[#FFFFF0] hover:text-[#008080]"
            >
              Keistimewaan
            </a>
            <a
              href="#contoh-halaman"
              className="inline-flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#1E2421] hover:bg-[#FFFFF0] hover:text-[#008080]"
            >
              Contoh Halaman
            </a>
            <a
              href="#auth"
              className="inline-flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-[#008080] hover:bg-[#FFFFF0]"
            >
              Masuk / Daftar
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
