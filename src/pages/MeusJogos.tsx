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
    <div className="min-h-screen bg-brand-bg pb-32">
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-green/30 bg-brand-green/15 text-brand-green-bright">
            <i className="fa-solid fa-ticket" aria-hidden="true" />
          </div>
          <h1 className="section-title text-2xl">Meus Jogos</h1>
        </div>

        {!isLoading && !isError && bets.length > 0 && (
          <div className="space-y-2">
            <p className="micro-label">Selecione o Concurso</p>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Selecione o Concurso">
              <button
                type="button"
                role="tab"
                aria-selected={selectedPoolId === 'all'}
                onClick={() => setSelectedPoolId('all')}
                className={`rounded-full px-3.5 py-2 text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright ${
                  selectedPoolId === 'all'
                    ? 'bg-brand-green font-bold text-[#04170c]'
                    : 'border border-brand-line bg-brand-surface-2 text-brand-muted hover:text-brand-text'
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
                  className={`rounded-full px-3.5 py-2 text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright ${
                    selectedPoolId === pool.id
                      ? 'bg-brand-green font-bold text-[#04170c]'
                      : 'border border-brand-line bg-brand-surface-2 text-brand-muted hover:text-brand-text'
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
              <div key={item} className="panel animate-pulse space-y-3 p-5">
                <div className="h-4 w-40 rounded bg-brand-surface-2"></div>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5, 6].map((chip) => (
                    <div key={chip} className="h-7 w-7 rounded-lg bg-brand-surface-2"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {isError && (
          <div className="space-y-3 rounded-2xl border border-brand-red/30 bg-brand-surface p-6 text-center text-brand-muted">
            <i className="fa-solid fa-triangle-exclamation text-2xl text-brand-red" aria-hidden="true" />
            <p className="text-sm font-semibold">Não foi possível carregar suas apostas.</p>
            <button type="button" onClick={() => refetch()} className="rounded-xl border border-brand-line bg-brand-surface-2 px-4 py-2 text-xs font-bold text-brand-text transition hover:border-brand-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright">
              Tentar novamente
            </button>
          </div>
        )}

        {!isLoading && !isError && bets.length === 0 && (
          <div className="space-y-4 rounded-2xl border border-brand-line bg-brand-surface p-10 text-center">
            <i className="fa-solid fa-ticket-simple text-3xl text-brand-dim" aria-hidden="true"></i>
            <div>
              <p className="text-sm font-bold text-brand-text">Você ainda não participa de nenhum bolão</p>
              <p className="mt-1 text-xs text-brand-muted">Escolha um bolão aberto e garanta suas cotas.</p>
            </div>
            <button type="button" onClick={() => navigate('/')} className="btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright">
              Ver bolões disponíveis
            </button>
          </div>
        )}

        {!isLoading && !isError && bets.length > 0 && filteredGroups.length === 0 && (
          <div className="rounded-2xl border border-brand-line bg-brand-surface p-10 text-center text-xs text-brand-muted">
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
