import { Link } from 'react-router-dom';
import PoolResultHeader from './ResultadoBolao/components/PoolResultHeader';
import PoolWinnerCard from './ResultadoBolao/components/PoolWinnerCard';
import PoolResultSummary from './ResultadoBolao/components/PoolResultSummary';
import OfficialDrawsCarousel from './Resultados/components/OfficialDrawsCarousel';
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
    <main className="min-h-screen bg-brand-dark px-4 pb-28 pt-5 sm:px-6 sm:pt-8">
      <div className="mx-auto max-w-6xl space-y-7">
        <PoolResultHeader onBack={goBack} />
        {isLoading ? (
          <div role="status" aria-label="Carregando resultado do bolão" className="space-y-5 animate-pulse">
            <div className="h-52 rounded-3xl border border-slate-800 bg-slate-900/50"></div>
            <div className="h-28 rounded-2xl border border-slate-800 bg-slate-900/40"></div>
            <div className="h-40 rounded-3xl border border-slate-800 bg-slate-900/40"></div>
          </div>
        ) : isError ? (
          <div role="alert" className="rounded-2xl border border-rose-500/30 bg-rose-950/30 p-6 text-center">
            <p className="text-sm font-semibold text-rose-200">Não foi possível carregar o resultado deste bolão.</p>
            <button type="button" onClick={() => void refetch()} className="mt-4 rounded-xl bg-rose-500/20 px-4 py-2 text-xs font-bold text-rose-100 transition hover:bg-rose-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70">Tentar novamente</button>
          </div>
        ) : notFound ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-8 text-center">
            <h2 className="font-heading text-lg font-bold text-white">Bolão não encontrado</h2>
            <p className="mt-2 text-sm text-slate-400">Este bolão pode ter sido removido ou o endereço não é válido.</p>
            <Link to="/" className="mt-5 inline-flex rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70">Ir para o início</Link>
          </div>
        ) : (
          <div className="space-y-8">
            {isCompleted && result ? (
              <>
                <PoolWinnerCard winner={winner} winnerCount={result.winnerCount} isCompleted={isCompleted} />
                <PoolResultSummary result={result} fallbackDrawDate={rounds.at(-1)?.data} />
                <div className="text-center">
                  <button type="button" onClick={scrollToRanking} className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70">
                    <i className="fa-solid fa-ranking-star" aria-hidden="true"></i>Ver Ranking Completo
                  </button>
                </div>
              </>
            ) : (
              <section aria-labelledby="pool-progress-title" className="rounded-3xl border border-sky-500/30 bg-gradient-to-br from-sky-950/60 to-slate-950 p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-300"><i className="fa-solid fa-arrows-rotate" aria-hidden="true"></i></span>
                  <div>
                    <h2 id="pool-progress-title" className="font-heading text-lg font-bold text-white">{isRunning ? 'Bolão em andamento' : 'Bolão encerrado'}</h2>
                    <p className="mt-1 text-sm font-semibold text-sky-200">Rodada {result?.currentRound ?? pool?.currentRound ?? 0} de {result?.maxRounds ?? pool?.maxRounds ?? 20}</p>
                    <p className="mt-3 text-sm text-slate-300">A meta é completar as 6 dezenas da cota somando os sorteios publicados neste bolão.</p>
                  </div>
                </div>
              </section>
            )}

            <section aria-labelledby="sorteios-realizados-title" className="space-y-3">
              <div>
                <h2 id="sorteios-realizados-title" className="font-heading text-lg font-bold text-white">Sorteios realizados</h2>
                <p className="mt-1 text-xs text-slate-400">Rodadas oficiais publicadas para este bolão.</p>
              </div>
              <OfficialDrawsCarousel rounds={rounds} activeDrawId={activeDrawId} onSelectDraw={setActiveDrawId} isLoading={false} />
            </section>

            <section id="ranking-do-bolao" aria-labelledby="ranking-do-bolao-title" className="scroll-mt-6 space-y-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 id="ranking-do-bolao-title" className="font-heading text-lg font-bold text-white">Ranking do Bolão</h2>
                  <p className="mt-1 text-xs text-slate-400">Acompanhe os acertos acumulados dos participantes.</p>
                </div>
                <label className="relative block w-full sm:max-w-xs">
                  <span className="sr-only">Buscar participante no ranking</span>
                  <i className="fa-solid fa-magnifying-glass pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-500" aria-hidden="true"></i>
                  <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Buscar participante" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 py-2.5 pl-9 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-400/70" />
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
