export default function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className={`bg-cream rounded-2xl shadow-card overflow-hidden transition ${isOpen ? "ring-2 ring-gold/50" : ""}`}>
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-4 font-bold text-start cursor-pointer hover:bg-sand-dark/40 transition"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span>{item.q}</span>
        <span className="text-terra text-2xl leading-none shrink-0">{isOpen ? "−" : "+"}</span>
      </button>
      {isOpen && <p className="px-6 pb-5 text-ink-soft leading-relaxed">{item.a}</p>}
    </div>
  );
}
