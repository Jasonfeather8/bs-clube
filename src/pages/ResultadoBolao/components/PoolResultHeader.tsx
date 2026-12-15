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
        className="absolute left-0 inline-flex items-center gap-2 rounded-xl border border-brand-line bg-brand-surface px-3 py-2 text-xs font-bold text-brand-muted transition hover:border-brand-line-strong hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright"
      >
        <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
        <span>Voltar</span>
      </button>
      <h1 className="flex items-center gap-2 text-center font-heading text-base font-black uppercase tracking-tight text-brand-text sm:text-xl">
        <i className="fa-solid fa-trophy text-brand-amber" aria-hidden="true"></i>
        Resultado do Bolão
      </h1>
    </header>
  );
}
