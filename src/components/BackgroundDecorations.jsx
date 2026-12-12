export default function BackgroundDecorations() {
  return (
    <div
      aria-hidden="true"
      className="background-ornaments pointer-events-none absolute inset-0 z-0 overflow-hidden no-print"
    >
      <svg
        viewBox="0 0 240 240"
        preserveAspectRatio="none"
        className="background-ornament background-ornament--pattern text-[#8A7C58]"
      >
        <defs>
          <pattern
            id="art-nouveau-whiplash"
            width="240"
            height="240"
            patternUnits="userSpaceOnUse"
          >
            <g
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1"
            >
              <path d="M18 220 C36 168 22 126 64 92 C98 64 142 74 176 38 C196 18 214 14 228 18" />
              <path d="M26 226 C48 176 36 134 78 102 C110 77 154 84 188 48" />
              <path d="M64 92 C48 80 46 64 56 54 C70 60 74 76 64 92 Z" />
              <path d="M114 70 C108 52 118 38 132 34 C136 50 128 62 114 70 Z" />
              <path d="M170 156 C194 140 218 148 224 172 C202 184 178 174 170 156 Z" />
              <circle cx="192" cy="196" r="18" />
              <path d="M174 196 A18 18 0 0 1 210 196" />
              <circle cx="44" cy="36" r="3" />
              <circle cx="192" cy="196" r="3" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#art-nouveau-whiplash)" />
      </svg>

      <svg
        viewBox="0 0 280 420"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="background-ornament background-ornament--vine-left"
      >
        <path
          d="M24 405 C78 338 42 268 104 202 C156 146 112 92 174 42 C204 18 232 14 256 26"
          stroke="#008080"
          strokeWidth="1.8"
        />
        <path
          d="M12 414 C64 352 28 282 88 216 C138 160 96 104 158 54"
          stroke="#CFB53B"
          strokeWidth="1.4"
        />
        <path
          d="M66 286 C36 276 26 248 42 232 C68 238 78 262 66 286 Z"
          stroke="#808000"
          strokeWidth="1.5"
        />
        <path
          d="M112 188 C144 190 166 172 162 148 C134 146 114 162 112 188 Z"
          stroke="#008080"
          strokeWidth="1.5"
        />
        <path
          d="M174 42 C164 20 184 8 202 18 C210 34 192 48 174 42 Z"
          stroke="#800020"
          strokeWidth="1.5"
        />
        <path
          d="M174 42 C188 18 216 18 224 38 C212 52 188 52 174 42 Z"
          stroke="#CFB53B"
          strokeWidth="1.4"
        />
        <circle cx="174" cy="42" r="5" stroke="#800020" strokeWidth="1.5" />
      </svg>

      <svg
        viewBox="0 0 280 380"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="background-ornament background-ornament--iris-right"
      >
        <path
          d="M254 364 C196 312 230 236 168 180 C120 136 156 76 102 32"
          stroke="#008080"
          strokeWidth="1.8"
        />
        <path
          d="M266 372 C214 322 246 248 186 192 C138 148 174 88 122 44"
          stroke="#CFB53B"
          strokeWidth="1.3"
        />
        <path
          d="M102 32 C84 18 60 28 66 52 C80 62 96 50 102 32 Z"
          stroke="#800020"
          strokeWidth="1.5"
        />
        <path
          d="M102 32 C112 10 136 14 134 38 C122 48 106 44 102 32 Z"
          stroke="#CFB53B"
          strokeWidth="1.5"
        />
        <path
          d="M102 32 C98 54 114 70 132 62 C136 44 120 34 102 32 Z"
          stroke="#005F9E"
          strokeWidth="1.4"
        />
        <path
          d="M178 186 C152 184 134 202 142 224 C166 226 184 208 178 186 Z"
          stroke="#808000"
          strokeWidth="1.5"
        />
        <path
          d="M214 274 C240 264 256 240 242 222 C218 228 206 250 214 274 Z"
          stroke="#008080"
          strokeWidth="1.4"
        />
      </svg>

      <svg
        viewBox="0 0 360 120"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="background-ornament background-ornament--arch-bottom"
      >
        <path
          d="M18 104 C56 38 118 18 180 18 C242 18 304 38 342 104"
          stroke="#CFB53B"
          strokeWidth="1.6"
        />
        <path
          d="M44 104 C76 52 126 36 180 36 C234 36 284 52 316 104"
          stroke="#008080"
          strokeWidth="1.3"
        />
        <path
          d="M180 18 L180 64 M142 26 L160 68 M218 26 L200 68 M104 44 L138 78 M256 44 L222 78"
          stroke="#8A7C58"
          strokeWidth="1.1"
        />
        <circle cx="180" cy="76" r="10" stroke="#800020" strokeWidth="1.4" />
      </svg>
    </div>
  );
}
