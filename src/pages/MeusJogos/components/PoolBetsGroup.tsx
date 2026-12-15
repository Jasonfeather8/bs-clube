import { OwnBet } from '../../../types';

interface PoolBetsGroupProps {
  poolName: string;
  contest: string;
  bets: OwnBet[];
  onCheckPool: (poolId: string) => void;
}

export default function PoolBetsGroup({ poolName, contest, bets, onCheckPool }: PoolBetsGroupProps) {
  return (
    <section className="panel overflow-hidden">
      <div className="panel-header flex flex-wrap items-center justify-between gap-2 px-3 py-3 sm:px-4">
        <h2 className="section-title text-sm">
          {poolName}{contest ? ` – Concurso ${contest}` : ''}
        </h2>
        <span className="micro-label text-brand-muted">
          {bets.length} {bets.length === 1 ? 'jogo cadastrado' : 'jogos cadastrados'}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full" aria-label={`Apostas do bolão ${poolName}`}>
          <thead className="panel-header">
            <tr>
              <th scope="col" className="micro-label px-3 py-3 text-left sm:px-4">#</th>
              <th scope="col" className="micro-label px-3 py-3 text-left sm:px-4">Dezenas</th>
              <th scope="col" className="micro-label px-3 py-3 text-right sm:px-4">Conferir Bolão</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-line/60">
            {bets.map((bet, index) => (
              <tr key={bet.betId} className="even:bg-brand-surface-2/40">
                <td className="px-3 py-3 text-xs font-mono text-brand-dim sm:px-4">{index + 1}</td>
                <td className="px-3 py-3 sm:px-4">
                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    {bet.numbers.map((number, numberIndex) => (
                      <span key={`${bet.betId}-${numberIndex}`} className="flex h-6 w-6 items-center justify-center rounded-lg border border-brand-line bg-brand-surface-2 font-mono text-[10px] font-bold text-brand-text sm:h-7 sm:w-7 sm:text-[11px]">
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
                    className="btn-amber whitespace-nowrap px-2.5 py-1.5 text-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright sm:px-3 sm:py-2 sm:text-[11px]"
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
