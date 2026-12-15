import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { PoolResultWinner } from '../../../types';

interface PoolWinnerCardProps {
  winner: PoolResultWinner | null;
  winnerCount: number;
  isCompleted: boolean;
}

export default function PoolWinnerCard({ winner, winnerCount, isCompleted }: PoolWinnerCardProps) {
  const hasCelebrated = useRef(false);

  useEffect(() => {
    if (!isCompleted || hasCelebrated.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let secondBurst: number | undefined;
    const firstBurst = window.setTimeout(() => {
      if (hasCelebrated.current) return;
      hasCelebrated.current = true;
      confetti({ particleCount: 45, spread: 62, startVelocity: 32, origin: { y: 0.68 } });
      secondBurst = window.setTimeout(() => confetti({ particleCount: 35, spread: 78, startVelocity: 28, origin: { y: 0.65 } }), 320);
    }, 100);
    return () => {
      window.clearTimeout(firstBurst);
      if (secondBurst !== undefined) window.clearTimeout(secondBurst);
      hasCelebrated.current = false;
      confetti.reset?.();
    };
  }, [isCompleted]);

  return (
    <>
      <section aria-labelledby="pool-winner-title" className="relative overflow-hidden rounded-3xl border border-brand-line-strong bg-brand-surface bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.2),transparent_65%)] px-4 py-8 shadow-glow sm:px-8 sm:py-10">
        <div className="relative z-10 flex flex-col items-center text-center">
          {winner && <span className="mb-5 flex h-24 w-24 items-center justify-center rounded-full border-2 border-brand-green-bright/60 bg-brand-green/15 text-4xl text-brand-green-bright shadow-glow sm:h-28 sm:w-28">
            <i className="fa-solid fa-user" aria-hidden="true"></i>
          </span>}
          <span className="rounded-full bg-gradient-to-r from-brand-green-bright to-brand-green-deep px-6 py-1.5 text-xs font-black uppercase tracking-[0.3em] text-[#04170c]">VENCEDOR</span>
          <h2 id="pool-winner-title" className="mt-5 flex flex-wrap items-center justify-center gap-3 font-heading text-xl font-black uppercase text-brand-text sm:text-2xl">
            {winner ? <>
              <i className="fa-solid fa-award text-brand-amber" aria-hidden="true"></i>
              <span>{winner.name}</span>
              <i className="fa-solid fa-award text-brand-amber" aria-hidden="true"></i>
            </> : <span className="text-base font-semibold normal-case text-brand-muted">Nenhum ganhador registrado neste bolão</span>}
          </h2>
          {winner && winnerCount > 1 && <p className="mt-2 text-xs text-brand-muted">+{winnerCount - 1} vencedores dividindo o prêmio</p>}
        </div>
      </section>
      {winner && <section aria-labelledby="winning-numbers-title" className="panel px-4 py-5 sm:px-6">
        <h2 id="winning-numbers-title" className="micro-label text-center">Dezenas Vencedoras</h2>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {winner.numbers.map((number, index) => <span key={`${number}-${index}`} className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-brand-green-bright to-brand-green-deep font-heading text-base font-black text-[#04170c] shadow-glow-sm sm:h-16 sm:w-16 sm:text-lg">{String(number).padStart(2, '0')}</span>)}
        </div>
      </section>}
    </>
  );
}
