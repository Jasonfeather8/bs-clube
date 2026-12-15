interface BettingHeadlineProps {
  onGoToNumbers: () => void;
}

export default function BettingHeadline({ onGoToNumbers }: BettingHeadlineProps) {
  return (
    <button
      type="button"
      aria-label="Ir para a seleção de números"
      onClick={onGoToNumbers}
      className="w-full cursor-pointer overflow-hidden rounded-2xl border border-brand-green-bright/40 bg-gradient-to-r from-brand-green-deep via-brand-green to-brand-green-deep text-center shadow-glow transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright motion-reduce:transition-none"
    >
      <span className="block px-4 py-5 font-heading text-xl font-black uppercase tracking-tight text-[#04170c] sm:text-2xl">
        ESCOLHA SEUS 6 NÚMEROS E BOA SORTE!{' '}
        <i className="fa-solid fa-clover" aria-hidden="true"></i>
      </span>
      <span className="flex w-full items-center justify-center gap-2 bg-[#04170c] px-4 py-3 font-heading text-sm font-black uppercase tracking-wide text-white sm:text-base">
        <span>FAÇA SEU JOGO E APOSTE AQUI</span>
        {[0, 150, 300].map((delay) => (
          <i
            key={delay}
            className="fa-solid fa-angles-down animate-bounce text-brand-amber motion-reduce:animate-none"
            style={{ animationDelay: `${delay}ms` }}
            aria-hidden="true"
          ></i>
        ))}
      </span>
    </button>
  );
}
