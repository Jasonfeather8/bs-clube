interface BettingHeadlineProps {
  onGoToNumbers: () => void;
}

export default function BettingHeadline({ onGoToNumbers }: BettingHeadlineProps) {
  return (
    <section className="rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/80 via-slate-950 to-slate-950 px-4 py-5 space-y-3 text-center shadow-lg shadow-emerald-950/20">
      <h1 className="font-heading font-black uppercase tracking-tight text-white text-xl sm:text-2xl">
        ESCOLHA SEUS 6 NÚMEROS E BOA SORTE!{' '}
        <i className="fa-solid fa-clover text-emerald-400" aria-hidden="true"></i>
      </h1>
      <button
        type="button"
        aria-label="Ir para a seleção de números"
        onClick={onGoToNumbers}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-amber-500 px-4 py-3 text-sm font-black uppercase tracking-wide text-slate-950 shadow-lg shadow-amber-950/30 transition hover:from-amber-200 hover:to-amber-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 sm:text-base"
      >
        <span>FAÇA SEU JOGO E APOSTE AQUI</span>
        {[0, 150, 300].map((delay) => (
          <i
            key={delay}
            className="fa-solid fa-angles-down animate-bounce motion-reduce:animate-none"
            style={{ animationDelay: `${delay}ms` }}
            aria-hidden="true"
          ></i>
        ))}
      </button>
    </section>
  );
}
