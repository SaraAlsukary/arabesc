export function ChatButton() {
  return (
    <button
      aria-label="Chat"
      className="fixed bottom-6 right-6 z-50 w-13 h-13 rounded-full bg-gold-gradient shadow-lg flex items-center justify-center text-white hover:scale-105 transition-transform cursor-pointer"
    >
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
        <path d="M12 3C6.477 3 2 6.805 2 11.5c0 2.043.86 3.916 2.29 5.382L3 21l4.65-1.55C9.005 19.805 10.47 20 12 20c5.523 0 10-3.805 10-8.5S17.523 3 12 3zm-4 9.5a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm4 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm4 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z" />
      </svg>
    </button>
  );
}
