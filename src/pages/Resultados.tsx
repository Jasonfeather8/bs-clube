import React from 'react';
import { useResultadosRanking } from './Resultados/hooks/useResultadosRanking';
import { Big10Panel } from './Resultados/components/Big10Panel';
import RankingSearchAndSelect from './Resultados/components/RankingSearchAndSelect';
import RankingList from './Resultados/components/RankingList';
import ResultadosBottomBar from './Resultados/components/ResultadosBottomBar';
import GuestModal from './Resultados/components/GuestModal';

export default function Resultados() {
  const {
    draws,
    games,
    selectedGameId,
    setSelectedGameId,
    selectedDrawId,
    setSelectedDrawId,
    activeGame,
    ownPrizeAwards,
    ranking,
    rankingOfficialNumbers,
    searchTerm,
    setSearchTerm,
    isGuestModalOpen,
    setIsGuestModalOpen,
    authMode,
    balanceTotal,
    openLogin,
    isLoading,
  } = useResultadosRanking();
  const ownPrizeTotal = ownPrizeAwards.reduce((total, award) => total + award.amount, 0);
  const ownPrizeHits = [...new Set(ownPrizeAwards.map((award) => award.hits))].sort((a, b) => a - b);

  return (
    <div className="relative flex min-h-screen flex-col pb-40">
      <main className="mx-auto w-full max-w-7xl space-y-8 px-4 pt-6 sm:px-6 lg:px-8">
        {ownPrizeAwards.length > 0 && (
          <div className="rounded-2xl border border-brand-amber/40 bg-brand-amber/10 p-4 text-brand-amber-soft" role="status" aria-live="polite">
            <div className="flex items-start gap-3">
              <i className="fa-solid fa-trophy mt-0.5 text-brand-amber" aria-hidden="true"></i>
              <div>
                <p className="font-bold">Você tem um prêmio neste bolão!</p>
                <p className="mt-1 text-sm text-brand-amber-soft/80">Valor total: R$ {ownPrizeTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} · {ownPrizeAwards.length} aposta(s) premiada(s) com {ownPrizeHits.join(', ')} acerto(s).</p>
              </div>
            </div>
          </div>
        )}

        <section aria-label="Sorteios oficiais">
          <Big10Panel
            rounds={draws}
            activeDrawId={selectedDrawId || draws[0]?.id || ''}
            onSelectDraw={setSelectedDrawId}
            isLoading={isLoading}
            title={activeGame?.nome || 'Sorteios Oficiais'}
            officialNumbers={rankingOfficialNumbers}
          />
        </section>

        <section className="space-y-4" aria-label="Ranking do Bolão">
          <RankingSearchAndSelect
            games={games}
            selectedGameId={selectedGameId}
            onSelectGame={setSelectedGameId}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
          <RankingList ranking={ranking} officialNumbers={rankingOfficialNumbers} isLoading={isLoading} searchTerm={searchTerm} game={activeGame} />
        </section>
      </main>

      <ResultadosBottomBar
        authMode={authMode}
        balanceTotal={balanceTotal}
        onOpenGuestModal={() => setIsGuestModalOpen(true)}
      />

      <GuestModal
        isOpen={isGuestModalOpen}
        onClose={() => setIsGuestModalOpen(false)}
        onOpenLogin={openLogin}
      />
    </div>
  );
}
