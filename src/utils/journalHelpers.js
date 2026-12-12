export const MOODS = [
  {
    id: 'bahagia',
    label: 'Sangat Bahagia',
    short: 'Bahagia',
    bg: 'bg-[#FFF9DC]',
    border: 'border-[#8A7C58]',
    text: 'text-[#5A480D]',
    badge: 'bg-[#FFF9DC] text-[#5A480D]',
    barColor: '#CFB53B',
  },
  {
    id: 'tenang',
    label: 'Hangat & Tenang',
    short: 'Tenang',
    bg: 'bg-[#EFF3DE]',
    border: 'border-[#6F7A29]',
    text: 'text-[#4A5200]',
    badge: 'bg-[#EFF3DE] text-[#4A5200]',
    barColor: '#808000',
  },
  {
    id: 'biasa',
    label: 'Biasa Saja',
    short: 'Biasa',
    bg: 'bg-[#EBF4F3]',
    border: 'border-[#4E7E7E]',
    text: 'text-[#005959]',
    badge: 'bg-[#EBF4F3] text-[#005959]',
    barColor: '#008080',
  },
  {
    id: 'lelah',
    label: 'Lelah / Melankolis',
    short: 'Lelah',
    bg: 'bg-[#F4EBFA]',
    border: 'border-[#7E5E99]',
    text: 'text-[#4A266A]',
    badge: 'bg-[#F4EBFA] text-[#4A266A]',
    barColor: '#8C6BB1',
  },
  {
    id: 'gelisah',
    label: 'Butuh Pelukan',
    short: 'Gelisah',
    bg: 'bg-[#F8EAEF]',
    border: 'border-[#9A4258]',
    text: 'text-[#800020]',
    badge: 'bg-[#F8EAEF] text-[#800020]',
    barColor: '#800020',
  },
];

export const WRITING_PROMPTS = [
  'Apa satu momen sederhana yang membuatmu tersenyum hari ini?',
  'Hal kecil apa yang ingin kamu syukuri sebelum menutup hari?',
  'Jika hari ini adalah sebuah lagu atau cuaca, akan seperti apa rasanya?',
  'Pelajaran berharga apa yang kamu temukan dari kesibukan hari ini?',
  'Ceritakan satu hal baik yang kamu lakukan untuk dirimu sendiri hari ini.',
];

export function countWords(text = '') {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function formatIndoDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 11) return 'Selamat Pagi';
  if (hour < 15) return 'Selamat Siang';
  if (hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

export function calculateStreak(journals = []) {
  if (!journals.length) return 0;
  const uniqueDates = [...new Set(journals.map((j) => j.entry_date))].sort().reverse();
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < uniqueDates.length; i++) {
    const entryDate = new Date(uniqueDates[i]);
    entryDate.setHours(0, 0, 0, 0);
    const diffDays = Math.round((today - entryDate) / (1000 * 60 * 60 * 24));
    if (diffDays === streak || (streak === 0 && diffDays === 1)) {
      streak++;
    } else if (diffDays > streak) {
      break;
    }
  }
  return streak;
}
