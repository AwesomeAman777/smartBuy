
export default function HeroContent() {
  return (
    <div className="flex flex-col items-start text-left">
      {/* Pill Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-xs border border-black/5 shadow-2xs mb-6">
        <svg
          className="w-3.5 h-3.5 text-[#11181c]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
        </svg>
        <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em] text-[#1f292d]">
          AI-Powered Product Search
        </span>
      </div>

      {/* Display Headline */}
      <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#11181c]">
        Snap it. Find it.
        <span className="block text-[#e26d55] mt-1">
          Get the best price.
        </span>
      </h1>

      {/* Supporting Description */}
      <p className="mt-5 text-base sm:text-lg text-[#4b555a] leading-relaxed max-w-xl">
        Upload any product photo and we’ll compare prices, ratings, and
        availability across trusted stores in seconds.
      </p>

      {/* Trust Badges */}
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#4b555a] font-medium">
        <span className="inline-flex items-center gap-2">
          <svg
            className="w-4 h-4 text-[#374145] shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          No account needed
        </span>

        <span className="inline-flex items-center gap-2">
          <svg
            className="w-4 h-4 text-[#374145] shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          </svg>
          Private &amp; secure
        </span>
      </div>
    </div>
  );
}