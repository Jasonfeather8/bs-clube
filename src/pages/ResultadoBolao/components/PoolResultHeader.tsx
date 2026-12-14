interface PoolResultHeaderProps {
  onBack: () => void;
}

export default function PoolResultHeader({ onBack }: PoolResultHeaderProps) {
  return (
    <header className="relative flex min-h-12 items-center justify-center">
      <button
        type="button"
        aria-label="Voltar"
        onClick={onBack}
        className="absolute left-0 inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-bold text-slate-300 transition hover:border-emerald-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
      >
        <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
        <span>Voltar</span>
      </button>
      <h1 className="flex items-center gap-2 text-center font-heading text-base font-bold text-white sm:text-xl">
        <i className="fa-solid fa-trophy text-amber-400" aria-hidden="true"></i>
        Resultado do Bolão
      </h1>
    </header>
  );
}
