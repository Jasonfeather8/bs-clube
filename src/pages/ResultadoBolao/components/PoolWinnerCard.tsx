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
    <section aria-labelledby="pool-winner-title" className="relative overflow-hidden rounded-3xl border border-emerald-500/40 bg-gradient-to-b from-emerald-950 via-emerald-900/50 to-slate-950 px-4 py-8 shadow-[0_0_40px_rgba(16,185,129,0.25)] sm:px-8 sm:py-10">
      <div className="pointer-events-none absolute left-1/2 top-10 h-44 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.28),transparent_70%)] blur-xl" aria-hidden="true"></div>
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="mb-5 h-28 w-28 overflow-hidden rounded-2xl border border-emerald-400/30 shadow-xl shadow-emerald-950/50 sm:h-36 sm:w-36">
          <img src="/assets/trofeu-vencedor.png" alt="" aria-hidden="true" className="h-full w-full object-cover" />
        </div>
        <span className="rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 px-6 py-1.5 text-xs font-black uppercase tracking-[0.3em] text-slate-950">VENCEDOR</span>
        <h2 id="pool-winner-title" className="mt-5 flex flex-wrap items-center justify-center gap-3 font-heading text-xl font-black uppercase text-white sm:text-2xl">
          {winner ? <>
            <i className="fa-solid fa-leaf text-amber-400" aria-hidden="true"></i>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15 text-emerald-300"><i className="fa-solid fa-user" aria-hidden="true"></i></span>
            <span>{winner.name}</span>
            <i className="fa-solid fa-leaf text-amber-400" aria-hidden="true"></i>
          </> : <span className="text-base font-semibold normal-case text-slate-300">Nenhum ganhador registrado neste bolão</span>}
        </h2>
        {winner && winnerCount > 1 && <p className="mt-2 text-xs text-emerald-100/70">+{winnerCount - 1} vencedores dividindo o prêmio</p>}
        {winner && <>
          <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-100/70">Dezenas Vencedoras</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2.5">
            {winner.numbers.map((number, index) => <span key={`${number}-${index}`} className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 font-heading text-sm font-black text-slate-950 shadow-lg shadow-emerald-950/40 sm:h-14 sm:w-14 sm:text-base">{String(number).padStart(2, '0')}</span>)}
          </div>
        </>}
      </div>
    </section>
  );
}
