import { useHomeLobby } from './HomeLogada/hooks/useHomeLobby';
import GameFilters from './HomeLogada/components/GameFilters';
import MobileGameCard from './HomeLogada/components/MobileGameCard';
import DesktopGameTable from './HomeLogada/components/DesktopGameTable';
import HomeLoadingSkeleton from './HomeLogada/components/HomeLoadingSkeleton';

function GameSection({ title, games, authMode, subscribedGames, onPlayAction, closed = false }: { title: string; games: ReturnType<typeof useHomeLobby>['filteredGames']; authMode: 'guest' | 'auth'; subscribedGames: string[]; onPlayAction: (id?: string) => void; closed?: boolean }) {
  return (
    <section aria-labelledby={closed ? 'closed-pools-title' : 'open-pools-title'} className="panel overflow-hidden shadow-2xl">
      <div className="panel-header px-5 py-4 flex items-center justify-between gap-4">
        {closed ? (
          <>
            <div className="flex items-center gap-3">
              <span className="section-bar" aria-hidden="true" />
              <h2 id="closed-pools-title" className="section-title">{title}</h2>
            </div>
            <span className="micro-label text-right">Acompanhe os resultados</span>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <span className="section-bar" aria-hidden="true" />
            <h2 id="open-pools-title" className="section-title flex flex-wrap items-center gap-x-2">
              <span>{title}</span>
              <span className="text-brand-green-bright">(JOGUE AQUI)</span>
              <span className="inline-flex items-center gap-0.5 text-brand-green-bright" aria-hidden="true">
                <i className="fa-solid fa-angles-down animate-bounce motion-reduce:animate-none" />
                <i className="fa-solid fa-angles-down animate-bounce motion-reduce:animate-none" />
                <i className="fa-solid fa-angles-down animate-bounce motion-reduce:animate-none" />
              </span>
            </h2>
          </div>
        )}
      </div>
      <div className="md:hidden divide-y divide-brand-line/60">
        {games.length === 0 ? <div className="py-10 text-center text-brand-muted text-xs">Nenhum bolão nesta seção.</div> : games.map((game) => <MobileGameCard key={`mob-${game.id}`} game={game} isSubscribed={authMode === 'auth' && subscribedGames.includes(game.id)} onPlayAction={onPlayAction} />)}
      </div>
      <DesktopGameTable games={games} authMode={authMode} subscribedGames={subscribedGames} onPlayAction={onPlayAction} />
    </section>
  );
}

export default function HomeLogada() {
  const { filteredGames, filteredClosedGames, quotas, isLoading, isError, refetch, filterState, setFilterState, handlePlayAction, authMode, subscribedGames } = useHomeLobby();
  return (
    <div className="min-h-screen bg-brand-bg pb-24">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col xl:flex-row xl:justify-between xl:items-center gap-5">
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl font-black tracking-tight text-white">Escolha 6 números e torça</h1>
            <p className="mt-1 text-sm text-brand-muted">Escolha o seu bolão e participe</p>
          </div>
          <GameFilters filterState={filterState} setFilterState={setFilterState} authMode={authMode} subscribedCount={subscribedGames.length} quotas={quotas} />
        </div>
        {isLoading && <HomeLoadingSkeleton />}
        {isError && <div className="bg-brand-red/10 border border-brand-red/40 rounded-2xl p-6 text-center text-brand-red space-y-3"><i className="fa-solid fa-triangle-exclamation text-2xl" /><p className="text-sm font-semibold">Não foi possível carregar os bolões.</p><button onClick={() => refetch()} className="px-4 py-2 bg-brand-red/20 hover:bg-brand-red/30 text-brand-text rounded-xl text-xs font-bold transition focus-visible:ring-2 focus-visible:ring-brand-green-bright">Tentar novamente</button></div>}
        {!isLoading && !isError && <div className="space-y-6"><GameSection title="Bolões abertos" games={filteredGames} authMode={authMode} subscribedGames={subscribedGames} onPlayAction={handlePlayAction} /><GameSection title="Bolões encerrados e concluídos" games={filteredClosedGames} authMode={authMode} subscribedGames={subscribedGames} onPlayAction={handlePlayAction} closed /></div>}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-brand-muted px-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-sm bg-brand-green/30 border border-brand-green-bright/70 inline-block" aria-hidden="true" /><span>Linha destacada: bolão em que você está participando</span></div>
            <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-green-bright inline-block animate-pulse motion-reduce:animate-none" aria-hidden="true" /><span>Sorteios e vagas sincronizados em tempo real</span></div>
          </div>
          <div className="micro-label text-right">Estilo Sit &amp; Go - v1.0</div>
        </div>
      </main>
    </div>
  );
}
