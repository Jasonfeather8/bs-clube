import React from 'react';
import { Game, RankingParticipant } from '../../../types';
import PoolRankingTable from '../../../components/PoolRankingTable';

interface RankingListProps {
  ranking: RankingParticipant[];
  officialNumbers?: number[];
  isLoading?: boolean;
  searchTerm?: string;
  game?: Game | null;
}

function formatCurrency(value: number) {
  return `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function RankingList({
  ranking,
  officialNumbers = [],
  isLoading,
  searchTerm = '',
  game,
}: RankingListProps) {
  const hasOfficial = officialNumbers.length > 0;
  const gameDetails = game
    ? [
        <span key="name" className="font-bold text-brand-text">{game.nome}</span>,
        ...(game.concursoRef?.trim() ? [<span key="contest">Concurso {game.concursoRef}</span>] : []),
        ...(game.premio > 0 ? [<span key="prize">Prêmio {formatCurrency(game.premio)}</span>] : []),
        ...(game.buyIn > 0 ? [<span key="buy-in">Cota {formatCurrency(game.buyIn)}</span>] : []),
        ...(game.currentRound > 0 ? [<span key="round">Rodada {game.currentRound} de {game.maxRounds}</span>] : []),
      ]
    : [];

  return (
    <div className="panel overflow-hidden">
      {game && (
        <div className="panel-header flex flex-wrap items-center gap-x-2 gap-y-1 px-4 py-3 text-xs text-brand-muted sm:px-5">
          {gameDetails.map((detail, index) => (
            <React.Fragment key={index}>
              {index > 0 && <span className="micro-label" aria-hidden="true">·</span>}
              <span className="micro-label">{detail}</span>
            </React.Fragment>
          ))}
        </div>
      )}
      {hasOfficial && (
        <div className="flex items-center gap-2 px-4 pb-2 pt-3 text-[10px] text-brand-muted sm:px-5">
          <i className="fa-solid fa-circle-info text-brand-green" aria-hidden="true" />
          <span>Dezenas apostadas por cada participante · em verde, as que já saíram em alguma rodada · a meta é completar as 6</span>
        </div>
      )}
      {!hasOfficial && ranking.length > 0 && (
        <div role="status" className="mx-3 mb-2 mt-3 flex items-center gap-2 rounded-xl border border-brand-amber/30 bg-brand-amber/10 px-3 py-2.5 text-[11px] text-brand-amber-soft sm:mx-5">
          <i className="fa-regular fa-clock text-brand-amber" aria-hidden="true" />
          <span>Nenhuma rodada publicada ainda · exibindo apenas as dezenas apostadas.</span>
        </div>
      )}
      <PoolRankingTable ranking={ranking} officialNumbers={officialNumbers} isLoading={isLoading} searchTerm={searchTerm} />
    </div>
  );
}
