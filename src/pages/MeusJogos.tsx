import { useNavigate } from 'react-router-dom';
import { useMeusJogos } from './MeusJogos/hooks/useMeusJogos';
import PoolBetsGroup from './MeusJogos/components/PoolBetsGroup';

export default function MeusJogos() {
  const navigate = useNavigate();
  const {
    bets,
    isLoading,
    isError,
    refetch,
    selectedPoolId,
    setSelectedPoolId,
    poolOptions,
    filteredGroups,
  } = useMeusJogos();

  return (
    <div className="min-h-screen bg-brand-dark pb-32">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-950 via-emerald-900/40 to-slate-950 px-4 py-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
            <i className="fa-solid fa-ticket" aria-hidden="true" />
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-black uppercase text-white">Meus Jogos</h1>
        </div>

        {!isLoading && !isError && bets.length > 0 && (
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">Selecione o Concurso</p>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Selecione o Concurso">
              <button
                type="button"
                role="tab"
                aria-selected={selectedPoolId === 'all'}
                onClick={() => setSelectedPoolId('all')}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-400/70 ${
                  selectedPoolId === 'all'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-950/70 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                Todos
              </button>
              {poolOptions.map((pool) => (
                <button
                  key={pool.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedPoolId === pool.id}
                  onClick={() => setSelectedPoolId(pool.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-400/70 ${
                    selectedPoolId === pool.id
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-950/70 border border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {pool.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {isLoading && (
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 animate-pulse space-y-3">
                <div className="h-4 w-40 bg-slate-800 rounded"></div>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5, 6].map((chip) => (
                    <div key={chip} className="w-7 h-7 rounded-lg bg-slate-800"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {isError && (
          <div className="bg-red-950/40 border border-red-800/80 rounded-2xl p-6 text-center text-red-300 space-y-3">
            <i className="fa-solid fa-triangle-exclamation text-2xl text-red-400" aria-hidden="true" />
            <p className="text-sm font-semibold">Não foi possível carregar suas apostas.</p>
            <button type="button" onClick={() => refetch()} className="px-4 py-2 bg-red-900/60 hover:bg-red-800 text-white rounded-xl text-xs font-bold transition cursor-pointer">
              Tentar novamente
            </button>
          </div>
        )}

        {!isLoading && !isError && bets.length === 0 && (
          <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-10 text-center space-y-4">
            <i className="fa-solid fa-ticket-simple text-3xl text-slate-600" aria-hidden="true"></i>
            <div>
              <p className="text-sm font-bold text-white">Você ainda não participa de nenhum bolão</p>
              <p className="text-xs text-slate-400 mt-1">Escolha um bolão aberto e garanta suas cotas.</p>
            </div>
            <button type="button" onClick={() => navigate('/')} className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-black transition cursor-pointer">
              Ver bolões disponíveis
            </button>
          </div>
        )}

        {!isLoading && !isError && bets.length > 0 && filteredGroups.length === 0 && (
          <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-10 text-center text-xs text-slate-400">
            Nenhuma aposta neste bolão.
          </div>
        )}

        {!isLoading && !isError && filteredGroups.length > 0 && (
          <div className="space-y-3">
            {filteredGroups.map((group) => (
              <div key={group.poolId}>
                <PoolBetsGroup
                  poolName={group.poolName}
                  contest={group.contest}
                  bets={group.bets}
                  onCheckPool={(poolId) => navigate(`/resultados/${poolId}`)}
                />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
