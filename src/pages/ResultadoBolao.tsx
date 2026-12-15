import { Link } from 'react-router-dom';
import PoolResultHeader from './ResultadoBolao/components/PoolResultHeader';
import PoolWinnerCard from './ResultadoBolao/components/PoolWinnerCard';
import PoolResultSummary from './ResultadoBolao/components/PoolResultSummary';
import { Big10Panel } from './Resultados/components/Big10Panel';
import RankingList from './Resultados/components/RankingList';
import { useResultadoBolao } from './ResultadoBolao/hooks/useResultadoBolao';

export default function ResultadoBolao() {
  const {
    pool,
    rounds,
    ranking,
    rankingOfficialNumbers,
    result,
    winner,
    isCompleted,
    isRunning,
    notFound,
    isLoading,
    isError,
    refetch,
    goBack,
    searchTerm,
    setSearchTerm,
    activeDrawId,
    setActiveDrawId,
  } = useResultadoBolao();

  const scrollToRanking = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('ranking-do-bolao')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <main className="min-h-screen bg-brand-bg px-4 pb-28 pt-5 sm:px-6 sm:pt-8">
      <div className="mx-auto max-w-6xl space-y-7">
        <PoolResultHeader onBack={goBack} />
        {isLoading ? (
          <div role="status" aria-label="Carregando resultado do bolão" className="space-y-5 animate-pulse">
            <div className="h-52 rounded-3xl border border-brand-line bg-brand-surface"></div>
            <div className="h-28 rounded-2xl border border-brand-line bg-brand-surface"></div>
            <div className="h-40 rounded-3xl border border-brand-line bg-brand-surface"></div>
          </div>
        ) : isError ? (
          <div role="alert" className="rounded-2xl border border-brand-red/30 bg-brand-surface p-6 text-center">
            <p className="text-sm font-semibold text-brand-text">Não foi possível carregar o resultado deste bolão.</p>
            <button type="button" onClick={() => void refetch()} className="mt-4 rounded-xl border border-brand-line bg-brand-surface-2 px-4 py-2 text-xs font-bold text-brand-muted transition hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright">Tentar novamente</button>
          </div>
        ) : notFound ? (
          <div className="rounded-2xl border border-brand-line bg-brand-surface p-8 text-center">
            <h2 className="font-heading text-lg font-bold text-brand-text">Bolão não encontrado</h2>
            <p className="mt-2 text-sm text-brand-muted">Este bolão pode ter sido removido ou o endereço não é válido.</p>
            <Link to="/" className="btn-primary mt-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright">Ir para o início</Link>
          </div>
        ) : (
          <div className="space-y-8">
            {isCompleted && result ? (
              <>
                <PoolWinnerCard winner={winner} winnerCount={result.winnerCount} isCompleted={isCompleted} />
                <PoolResultSummary result={result} fallbackDrawDate={rounds.at(-1)?.data} />
                <button type="button" onClick={scrollToRanking} className="btn-outline w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright">
                  <i className="fa-solid fa-ranking-star" aria-hidden="true"></i>
                  Ver Ranking Completo
                  <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </button>
              </>
            ) : (
              <section aria-labelledby="pool-progress-title" className="panel p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand-green/30 bg-brand-green/15 text-brand-green-bright"><i className="fa-solid fa-arrows-rotate" aria-hidden="true"></i></span>
                  <div>
                    <h2 id="pool-progress-title" className="section-title text-lg">{isRunning ? 'Bolão em andamento' : 'Bolão encerrado'}</h2>
                    <p className="mt-1 text-sm font-semibold text-brand-green-bright">Rodada {result?.currentRound ?? pool?.currentRound ?? 0} de {result?.maxRounds ?? pool?.maxRounds ?? 20}</p>
                    <p className="mt-3 text-sm text-brand-muted">A meta é completar as 6 dezenas da cota somando os sorteios publicados neste bolão.</p>
                  </div>
                </div>
              </section>
            )}

            <section aria-label="Sorteios realizados">
              <Big10Panel
                rounds={rounds}
                activeDrawId={activeDrawId}
                onSelectDraw={setActiveDrawId}
                isLoading={false}
                title={pool?.nome || 'Sorteios Oficiais'}
                officialNumbers={rankingOfficialNumbers}
              />
            </section>

            <section id="ranking-do-bolao" aria-labelledby="ranking-do-bolao-title" className="scroll-mt-6 space-y-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="section-bar" aria-hidden="true"></span>
                    <h2 id="ranking-do-bolao-title" className="section-title text-lg">Ranking do Bolão</h2>
                  </div>
                  <p className="mt-1 text-xs text-brand-muted">Acompanhe os acertos acumulados dos participantes.</p>
                </div>
                <label className="relative block w-full sm:max-w-xs">
                  <span className="sr-only">Buscar participante no ranking</span>
                  <i className="fa-solid fa-magnifying-glass pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-brand-dim" aria-hidden="true"></i>
                  <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Buscar participante" className="w-full rounded-xl border border-brand-line bg-brand-surface py-2.5 pl-9 pr-3 text-sm text-brand-text outline-none placeholder:text-brand-dim focus:border-brand-green focus-visible:ring-2 focus-visible:ring-brand-green-bright" />
                </label>
              </div>
              <RankingList ranking={ranking} officialNumbers={rankingOfficialNumbers} searchTerm={searchTerm} game={pool} />
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
