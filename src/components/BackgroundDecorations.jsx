export default function BackgroundDecorations() {
  return (
    <div
      aria-hidden="true"
      className="background-ornaments pointer-events-none absolute inset-0 z-0 overflow-hidden text-[#98785E] no-print"
    >
      <svg
        viewBox="0 0 180 180"
        preserveAspectRatio="none"
        className="background-ornament background-ornament--pattern"
      >
        <defs>
          <pattern
            id="journal-doodle-pattern"
            width="180"
            height="180"
            patternUnits="userSpaceOnUse"
          >
            <g
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.1"
            >
              <path d="M12 126C28 115 30 96 45 84C58 74 75 78 87 65" />
              <path d="M27 109C19 103 18 96 21 91C29 95 31 101 27 109ZM43 89C37 81 39 75 44 71C50 77 50 83 43 89ZM60 78C58 69 62 64 68 62C72 69 69 75 60 78Z" />
              <path d="M125 34L129 46L141 50L129 54L125 66L121 54L109 50L121 46L125 34Z" />
              <path d="M112 123C127 114 142 114 157 122M108 132C124 124 143 124 160 132" />
              <circle cx="34" cy="35" r="2" />
              <circle cx="43" cy="29" r="1.4" />
              <circle cx="49" cy="39" r="1" />
              <path d="M99 23V31M95 27H103M71 141V149M67 145H75" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#journal-doodle-pattern)" />
      </svg>

      <svg
        viewBox="0 0 260 190"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.2"
        className="background-ornament background-ornament--linework-left"
      >
        <path d="M7 155C35 130 32 102 63 82C89 65 116 69 138 47C161 24 190 24 247 8" />
        <path d="M9 168C41 141 39 113 70 94C96 77 122 82 146 59C169 37 198 36 254 21" />
        <path d="M18 181C48 155 47 127 78 107C105 90 130 94 154 73C178 50 207 49 259 35" />
        <path d="M36 143C52 137 61 128 67 114M49 151C65 145 74 136 80 122M62 159C78 153 87 144 93 130" />
        <path d="M168 20L176 29M182 16L190 25M196 13L204 22M210 10L218 19M224 7L232 16" />
        <circle cx="27" cy="96" r="2" />
        <circle cx="39" cy="84" r="1.5" />
        <circle cx="52" cy="73" r="1" />
      </svg>

      <svg
        viewBox="0 0 240 190"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.2"
        className="background-ornament background-ornament--linework-right"
      >
        <path d="M7 25C47 10 69 15 89 37C108 59 105 85 130 105C153 124 181 120 232 105" />
        <path d="M4 39C43 24 63 29 81 49C100 71 98 97 121 117C145 138 176 134 229 119" />
        <path d="M2 54C37 40 56 44 73 63C91 83 90 110 112 131C137 153 170 150 224 134" />
        <path d="M154 45C165 53 177 55 189 52M149 57C161 65 174 67 186 64M144 69C157 77 169 79 181 76" />
        <path d="M38 152C47 146 52 137 53 126M50 162C59 156 64 147 65 136M62 172C71 166 76 157 77 146" />
        <path d="M199 27L203 17L207 27L217 31L207 35L203 45L199 35L189 31L199 27Z" />
      </svg>

      <svg
        viewBox="0 0 100 130"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        className="background-ornament background-ornament--sprig"
      >
        <path d="M12 116C31 90 43 57 84 15" />
        <path d="M23 97C10 95 7 87 8 78C17 78 24 83 23 97Z" />
        <path d="M34 79C25 68 27 60 33 53C41 60 43 69 34 79Z" />
        <path d="M47 61C35 59 32 51 35 42C45 45 50 51 47 61Z" />
        <path d="M60 44C54 32 58 25 66 20C72 29 71 37 60 44Z" />
        <path d="M23 96C33 97 38 93 41 86C32 82 26 86 23 96Z" />
        <path d="M39 73C49 74 55 69 57 62C48 58 42 63 39 73Z" />
        <path d="M54 54C64 55 70 50 73 43C64 39 58 44 54 54Z" />
        <path d="M69 34C78 35 84 30 87 23C79 19 72 24 69 34Z" />
      </svg>

      <svg
        viewBox="0 0 100 110"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        className="background-ornament background-ornament--coffee"
      >
        <path d="M14 82H84C81 92 70 98 49 98C29 98 18 92 14 82Z" />
        <path d="M25 42H70L66 79H29L25 42Z" />
        <path d="M70 49H77C88 49 89 68 69 68" />
        <path d="M37 33C30 26 42 22 36 14" />
        <path d="M52 33C45 26 57 22 51 14" />
        <path d="M32 52H66" />
      </svg>

      <svg
        viewBox="0 0 120 88"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        className="background-ornament background-ornament--book"
      >
        <path d="M10 19C26 12 41 13 59 22V72C42 63 25 63 10 69V19Z" />
        <path d="M110 19C94 12 77 13 59 22V72C76 63 95 63 110 69V19Z" />
        <path d="M20 27C32 24 42 26 51 30M20 37C32 34 42 36 51 40M20 47C32 44 42 46 51 50" />
        <path d="M98 27C86 24 76 26 67 30M98 37C86 34 76 36 67 40M98 47C86 44 76 46 67 50" />
      </svg>

      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
        className="background-ornament background-ornament--sparkle"
      >
        <path d="M24 4L27 19L42 24L27 27L24 42L21 27L6 24L21 19L24 4Z" />
        <path d="M41 5V13M37 9H45M8 35V43M4 39H12" />
      </svg>

      <svg
        viewBox="0 0 110 130"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        className="background-ornament background-ornament--flower"
      >
        <path d="M53 119C54 95 52 75 49 58M52 93C37 83 31 75 30 65M53 104C68 93 75 83 78 70" />
        <path d="M30 65C18 62 14 67 18 76C27 78 32 73 30 65ZM31 66C28 55 33 51 41 55C42 64 38 68 31 66Z" />
        <path d="M78 70C89 66 94 71 90 80C82 83 77 78 78 70ZM78 71C80 60 75 56 67 60C66 68 70 73 78 71Z" />
        <path d="M49 58C40 52 40 45 47 41C54 46 55 52 49 58ZM49 58C42 49 45 43 53 42C59 48 57 54 49 58ZM50 58C49 47 55 44 61 49C61 57 56 60 50 58ZM50 58C56 50 63 52 64 60C58 66 53 63 50 58ZM49 58C59 57 62 64 56 70C48 70 46 64 49 58ZM48 58C43 67 36 66 34 58C39 52 45 53 48 58Z" />
        <circle cx="50" cy="58" r="4" />
      </svg>

      <svg
        viewBox="0 0 70 180"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        className="background-ornament background-ornament--pen"
      >
        <path d="M35 10L47 42L43 132L35 168L27 132L23 42L35 10Z" />
        <path d="M23 42H47M25 51H45M27 119H43M28 128H42M35 10V158" />
        <path d="M31 28L35 18L39 28M30 138L35 168L40 138" />
        <circle cx="35" cy="63" r="3" />
      </svg>
    </div>
  );
}
