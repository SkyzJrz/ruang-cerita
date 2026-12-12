import {
  Sun,
  Leaf,
  Coffee,
  CloudRain,
  HeartHandshake,
} from 'lucide-react';

const MOOD_ICON_MAP = {
  bahagia: Sun,
  tenang: Leaf,
  biasa: Coffee,
  lelah: CloudRain,
  gelisah: HeartHandshake,
};

export function MoodIcon({ moodId, className = 'h-4 w-4' }) {
  const Icon = MOOD_ICON_MAP[moodId] || Leaf;
  return <Icon className={className} aria-hidden="true" />;
}

export function ArtNouveauArchCrest({ className = 'h-11 w-11' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 54 V28 C10 15.8 19.8 6 32 6 C44.2 6 54 15.8 54 28 V54"
        stroke="#008080"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M16 54 V29 C16 20.2 23.2 13 32 13 C40.8 13 48 20.2 48 29 V54"
        stroke="#CFB53B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M32 13 V48 M32 22 C24 22 20 28 22 36 C26 34 30 30 32 22 Z M32 22 C40 22 44 28 42 36 C38 34 34 30 32 22 Z"
        stroke="#008080"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M32 34 C26 37 22 43 24 50 C28 48 31 43 32 34 Z M32 34 C38 37 42 43 40 50 C36 48 33 43 32 34 Z"
        stroke="#808000"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="18" r="2.8" fill="#800020" />
      <path
        d="M8 54 H56"
        stroke="#8A7C58"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArtNouveauCornerFiligree({
  className = 'h-12 w-12',
  flipX = false,
  flipY = false,
}) {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: `scale(${scaleX}, ${scaleY})` }}
    >
      <path
        d="M6 52 C6 28 16 14 42 8 C30 18 22 30 22 46"
        stroke="#CFB53B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12 58 C12 36 22 22 52 14"
        stroke="#008080"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M22 22 C16 18 14 12 20 8 C26 10 26 18 22 22 Z"
        stroke="#800020"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="14" r="2.2" fill="#CFB53B" />
    </svg>
  );
}

export function ArtNouveauDivider({ className = 'w-full' }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-3 ${className}`}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#CFB53B]/70 to-[#8A7C58]" />
      <svg viewBox="0 0 48 20" fill="none" className="h-5 w-12 shrink-0">
        <path
          d="M2 10 C12 2 18 18 24 10 C30 2 36 18 46 10"
          stroke="#008080"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="24" cy="10" r="3" fill="#800020" />
        <circle cx="12" cy="10" r="1.6" fill="#CFB53B" />
        <circle cx="36" cy="10" r="1.6" fill="#CFB53B" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#CFB53B]/70 to-[#8A7C58]" />
    </div>
  );
}
