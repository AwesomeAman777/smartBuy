
export default function Navbar({ savedCount = 0, onSavedClick, onSignInClick }) {
  return (
    <header className="w-full bg-[#f8f9f8] border-b border-black/5 h-16 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[#11181c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e0634b] rounded-lg"
        >
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#11181c] text-white flex items-center justify-center shrink-0">
            {/* Camera icon */}
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
              <circle cx="12" cy="13" r="3" />
            </svg>
          </span>
          <span className="text-lg sm:text-xl font-bold tracking-tight">
            SmartBuy
          </span>
        </a>

        {/* Right Actions */}
        <div className="flex items-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={onSavedClick}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1f292d] hover:text-[#e0634b] transition-colors py-1.5 px-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e0634b]"
          >
            {/* Heart icon */}
            <svg
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
            <span>Saved items</span>
            {savedCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 text-xs font-semibold rounded-full bg-[#f3d9c8] text-[#11181c]">
                {savedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onSignInClick}
            className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#11181c] hover:bg-[#232f36] active:scale-[0.99] text-white text-sm font-semibold transition-all shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#11181c]"
          >
            Sign in
          </button>
        </div>
      </div>
    </header>
  );
}