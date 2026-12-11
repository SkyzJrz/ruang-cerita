export const MOODS = [
  {
    id: 'bahagia',
    label: 'Sangat Bahagia',
    short: 'Bahagia',
    emoji: '😊',
    bg: 'bg-[#FDF1D6]',
    border: 'border-[#E6C785]',
    badge: 'bg-[#FDF1D6] text-[#7A5915]',
    barColor: '#E5B45B',
  },
  {
    id: 'tenang',
    label: 'Hangat & Tenang',
    short: 'Tenang',
    emoji: '😌',
    bg: 'bg-[#E5EFE4]',
    border: 'border-[#9DB89A]',
    badge: 'bg-[#E5EFE4] text-[#3B5E39]',
    barColor: '#6D8F6B',
  },
  {
    id: 'biasa',
    label: 'Biasa Saja',
    short: 'Biasa',
    emoji: '😐',
    bg: 'bg-[#F5ECE2]',
    border: 'border-[#D5C3B0]',
    badge: 'bg-[#F5ECE2] text-[#6B5747]',
    barColor: '#C2A88F',
  },
  {
    id: 'lelah',
    label: 'Lelah / Melankolis',
    short: 'Lelah',
    emoji: '😔',
    bg: 'bg-[#E7E9F4]',
    border: 'border-[#B4B9D6]',
    badge: 'bg-[#E7E9F4] text-[#454D73]',
    barColor: '#8B96C4',
  },
  {
    id: 'gelisah',
    label: 'Butuh Pelukan',
    short: 'Gelisah',
    emoji: '😣',
    bg: 'bg-[#F8E2DC]',
    border: 'border-[#DFA89B]',
    badge: 'bg-[#F8E2DC] text-[#874334]',
    barColor: '#C9725B',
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