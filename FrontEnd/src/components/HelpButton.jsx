
export default function HelpButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Help and support"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-20 w-9 h-9 rounded-full bg-white hover:bg-gray-50 text-[#374145] border border-black/10 shadow-md flex items-center justify-center text-sm font-semibold transition-transform hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e0634b]"
    >
      ?
    </button>
  );
}