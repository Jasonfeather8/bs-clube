import { OwnBet } from '../../../types';

interface PoolBetsGroupProps {
  poolName: string;
  contest: string;
  bets: OwnBet[];
  onCheckPool: (poolId: string) => void;
}

export default function PoolBetsGroup({ poolName, contest, bets, onCheckPool }: PoolBetsGroupProps) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-950/90 overflow-hidden">
      <div className="px-3 py-3 border-b border-slate-800 bg-slate-900/60 flex flex-wrap items-center justify-between gap-2 sm:px-4">
        <h2 className="font-heading text-sm font-bold text-white">
          {poolName}{contest ? ` – Concurso ${contest}` : ''}
        </h2>
        <span className="text-[11px] text-slate-400">
          {bets.length} {bets.length === 1 ? 'jogo cadastrado' : 'jogos cadastrados'}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full" aria-label={`Apostas do bolão ${poolName}`}>
          <thead>
            <tr className="text-[10px] uppercase tracking-wider text-slate-400">
              <th scope="col" className="px-3 py-3 text-left font-semibold sm:px-4">#</th>
              <th scope="col" className="px-3 py-3 text-left font-semibold sm:px-4">Dezenas</th>
              <th scope="col" className="px-3 py-3 text-right font-semibold sm:px-4">Conferir Bolão</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {bets.map((bet, index) => (
              <tr key={bet.betId}>
                <td className="px-3 py-3 text-xs font-mono text-slate-500 sm:px-4">{index + 1}</td>
                <td className="px-3 py-3 sm:px-4">
                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    {bet.numbers.map((number, numberIndex) => (
                      <span key={`${bet.betId}-${numberIndex}`} className="w-6 h-6 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-[10px] font-mono font-bold flex items-center justify-center sm:w-7 sm:h-7 sm:text-[11px]">
                        {String(number).padStart(2, '0')}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-3 py-3 text-right sm:px-4">
                  <button
                    type="button"
                    onClick={() => onCheckPool(bet.poolId)}
                    aria-label={`Conferir o bolão ${poolName}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/60 bg-amber-400/10 px-2.5 py-1.5 text-[10px] font-bold text-amber-300 whitespace-nowrap transition hover:bg-amber-400/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 sm:gap-2 sm:px-3 sm:py-2 sm:text-[11px]"
                  >
                    <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                    Conferir Bolão
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
