import React, { useState } from 'react';
import {
  Sparkles,
  Mail,
  Lock,
  User,
  AtSign,
  Coffee,
  Leaf,
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import BackgroundDecorations from '../components/BackgroundDecorations';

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
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [userId, setUserId] = useState('');
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    const cleanUserId = userId.trim().toLowerCase().replace(/\s+/g, '');

    try {
      if (!cleanUserId) {
        throw new Error('User ID tidak boleh kosong.');
      }

      if (mode === 'register') {
        const { data: existingEmail } = await supabase.rpc(
          'get_email_by_username',
          { p_username: cleanUserId }
        );

        if (existingEmail) {
          throw new Error(
            `User ID "${cleanUserId}" sudah digunakan. Coba pilih User ID lain ya.`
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
            text: `Akun "${cleanUserId}" berhasil dibuat! Silakan masuk menggunakan User ID kamu.`,
          });
          setMode('login');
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

  return (
    <div className="landing-background flex min-h-[100dvh] flex-col text-[#3B2C24]">
      <BackgroundDecorations />
      <header className="mx-auto flex w-full max-w-[1072px] items-center justify-between border-b border-[#E6DACB]/80 px-4 py-4 sm:border-0 sm:px-6 sm:py-5">
        <div className="flex items-center gap-3">
          <div>
            <span className="font-display text-4xl leading-none sm:text-5xl">
              Ruang Cerita
            </span>
            <p className="font-hand text-base leading-none text-[#8C583A]">
              Ruang Tenang untuk Ceritamu
            </p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none hidden items-center gap-2 text-[#B89B7D]/65 sm:flex"
        >
          <Leaf className="h-7 w-7 -rotate-45" strokeWidth={1.2} />
          <Sparkles className="h-5 w-5 -translate-y-2 text-[#B86B4B]/65" strokeWidth={1.2} />
          <Leaf className="h-6 w-6 rotate-45" strokeWidth={1.2} />
        </div>

        <nav className="flex items-center gap-3 sm:gap-7">
          <button
            onClick={() => {
              setMode('login');
              setMessage({ type: '', text: '' });
              document.getElementById('auth')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="rounded-lg border border-[#A96E52] bg-[#FFF9F1]/70 px-4 py-2 text-xs font-semibold text-[#965E43] transition hover:bg-[#F4E4D6] sm:text-sm"
          >
            Masuk
          </button>
        </nav>
      </header>

      <main className="mx-auto grid w-full max-w-[1200px] flex-1 grid-cols-1 items-center gap-8 px-4 pb-10 pt-8 sm:px-6 md:grid-cols-12 md:gap-8 md:py-8 lg:gap-14 lg:px-8">
        <div className="flex flex-col items-center space-y-4 text-center md:col-span-6 md:items-start md:space-y-5 md:text-left lg:col-span-7">
          <Leaf className="hidden h-10 w-10 -rotate-12 text-[#A98767] md:block" strokeWidth={1.2} />
          <h1 className="font-display text-4xl leading-tight text-[#3B2C24] sm:text-5xl lg:text-6xl">
            Simpan Setiap Cerita Hangat dalam Hari-Harimu
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-[#6B5747] lg:text-base">
            Tempat nyaman untuk menuangkan pikiran, merawat suasana hati, dan
            merayakan langkah kecil setiap hari.
          </p>

          <div className="flex flex-wrap justify-center gap-2 pt-1 md:justify-start lg:gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DACB] bg-[#FFFDF9] px-3 py-1.5 text-xs font-medium text-[#5C493D]">
              <Sparkles className="h-3.5 w-3.5 text-[#B86B4B]" />
              Suasana Hati & Refleksi
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DACB] bg-[#FFFDF9] px-3 py-1.5 text-xs font-medium text-[#5C493D]">
              <Leaf className="h-3.5 w-3.5 text-[#6D8F6B]" />
              Stempel Konsistensi
            </span>
          </div>

          <div className="journal-panel relative mt-3 hidden min-h-[138px] w-full max-w-[280px] overflow-hidden rounded-xl border p-4 md:block">
            <div className="washi-tape absolute -top-2 left-16 h-4 w-20 -rotate-2 rounded-sm" />
            <div className="relative z-10 flex items-center gap-1.5 text-[11px] text-[#766657]">
              <span>{new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <span>·</span>
              <Coffee className="h-3 w-3" />
              <span>Tenang</span>
            </div>
            <h2 className="relative z-10 mt-1 max-w-[165px] font-serif text-base font-semibold text-[#3B2C24]">Pagi di Sudut Kafe</h2>
            <p className="relative z-10 mt-1 max-w-[155px] text-xs italic leading-relaxed text-[#5C493D]">
              Menyeruput kopi hangat sambil mendengarkan hujan rintik...
            </p>
            <img
              src="/images/hero-stationery.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-3 h-36 w-36 object-contain opacity-75 mix-blend-multiply"
            />
          </div>
        </div>

        <div id="auth" className="w-full scroll-mt-6 md:col-span-6 lg:col-span-5">
          <div className="journal-panel relative mx-auto w-full max-w-lg rounded-2xl border p-6 sm:rounded-3xl sm:p-8 lg:max-w-none lg:p-9">

            <div className="mb-5 grid grid-cols-2 rounded-2xl bg-[#F3E9DC] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setMessage({ type: '', text: '' });
                }}
                className={`min-h-[40px] rounded-xl py-2 text-sm font-semibold transition ${
                  mode === 'login'
                    ? 'bg-[#B86B4B] text-white shadow-sm'
                    : 'text-[#6B5747] hover:text-[#3B2C24]'
                }`}
              >
                Masuk
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setMessage({ type: '', text: '' });
                }}
                className={`min-h-[40px] rounded-xl py-2 text-sm font-semibold transition ${
                  mode === 'register'
                    ? 'bg-[#B86B4B] text-white shadow-sm'
                    : 'text-[#6B5747] hover:text-[#3B2C24]'
                }`}
              >
                Daftar Akun
              </button>
            </div>

            <h2 className="text-center font-serif text-xl font-bold text-[#3B2C24] sm:text-2xl">
              {mode === 'login' ? 'Selamat Datang Kembali' : 'Mulai Buku Jurnalmu'}
            </h2>
            {message.text && (
              <div
                className={`mt-4 rounded-xl px-4 py-3 text-xs leading-relaxed ${
                  message.type === 'error'
                    ? 'bg-[#F8E2DC] text-[#874334]'
                    : 'bg-[#E5EFE4] text-[#3B5E39]'
                }`}
              >
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#3B2C24]">
                  User ID
                </label>
                <div className="relative">
                  <AtSign className="absolute left-3.5 top-3 h-4 w-4 text-[#9B8879]" />
                  <input
                    type="text"
                    required
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    placeholder="Nama Pengguna"
                    className="min-h-[44px] w-full rounded-xl border border-[#E2D5C5] bg-[#FAF5EE] py-2.5 pl-10 pr-4 text-sm text-[#3B2C24] outline-none transition focus:border-[#B86B4B] focus:bg-[#FFFDF9]"
                  />
                </div>
              </div>

              {mode === 'register' && (
                <>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#3B2C24]">
                      Nama Lengkap
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3 h-4 w-4 text-[#9B8879]" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Nama Lengkap"
                        className="min-h-[44px] w-full rounded-xl border border-[#E2D5C5] bg-[#FAF5EE] py-2.5 pl-10 pr-4 text-sm text-[#3B2C24] outline-none transition focus:border-[#B86B4B] focus:bg-[#FFFDF9]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#3B2C24]">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3 h-4 w-4 text-[#9B8879]" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Pengguna"
                        className="min-h-[44px] w-full rounded-xl border border-[#E2D5C5] bg-[#FAF5EE] py-2.5 pl-10 pr-4 text-sm text-[#3B2C24] outline-none transition focus:border-[#B86B4B] focus:bg-[#FFFDF9]"
                      />
                    </div>
                  </div>

                  <fieldset>
                    <legend className="mb-1.5 block text-sm font-medium text-[#3B2C24]">
                      Jenis Kelamin
                    </legend>
                    <div className="grid grid-cols-2 gap-2">
                      <label
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border p-2.5 text-sm transition ${
                          gender === 'male'
                            ? 'border-[#B86B4B] bg-[#F7E5D7]'
                            : 'border-[#E2D5C5] bg-[#FAF5EE] hover:bg-[#FFFDF9]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="gender"
                          value="male"
                          required
                          checked={gender === 'male'}
                          onChange={(e) => setGender(e.target.value)}
                          className="accent-[#B86B4B]"
                        />
                        <img
                          src="/images/avatar-male.png"
                          alt=""
                          className="h-9 w-9 rounded-full object-cover"
                        />
                        <span>Laki-laki</span>
                      </label>
                      <label
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border p-2.5 text-sm transition ${
                          gender === 'female'
                            ? 'border-[#B86B4B] bg-[#F7E5D7]'
                            : 'border-[#E2D5C5] bg-[#FAF5EE] hover:bg-[#FFFDF9]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="gender"
                          value="female"
                          required
                          checked={gender === 'female'}
                          onChange={(e) => setGender(e.target.value)}
                          className="accent-[#B86B4B]"
                        />
                        <img
                          src="/images/avatar-female.png"
                          alt=""
                          className="h-9 w-9 rounded-full object-cover"
                        />
                        <span>Perempuan</span>
                      </label>
                    </div>
                  </fieldset>
                </>
              )}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#3B2C24]">
                  Kata Sandi
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 h-4 w-4 text-[#9B8879]" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="min-h-[44px] w-full rounded-xl border border-[#E2D5C5] bg-[#FAF5EE] py-2.5 pl-10 pr-4 text-sm text-[#3B2C24] outline-none transition focus:border-[#B86B4B] focus:bg-[#FFFDF9]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="min-h-[46px] w-full rounded-xl bg-[#B86B4B] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#9E5638] disabled:opacity-60"
              >
                {loading
                  ? 'Sebentar ya...'
                  : mode === 'login'
                  ? 'Masuk ke Jurnal'
                  : 'Daftar & Mulai Menulis'}
              </button>
            </form>

            <div className="my-4 flex items-center gap-3 text-xs text-[#8A7768]">
              <span className="h-px flex-1 bg-[#E6DACB]" />
              atau
              <span className="h-px flex-1 bg-[#E6DACB]" />
            </div>
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setMessage({ type: '', text: '' });
              }}
              className="min-h-[42px] w-full rounded-lg border border-[#B88A70] bg-transparent px-4 py-2 text-sm font-semibold text-[#965E43] transition hover:bg-[#F7EAE0]"
            >
              {mode === 'login' ? 'Daftar Akun Baru Gratis' : 'Kembali ke Masuk'}
            </button>
          </div>
        </div>
      </main>

      <div className="h-2" />
    </div>
  );
}