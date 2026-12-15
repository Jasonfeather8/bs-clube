import React from 'react';
import { RankingParticipant } from '../types';

interface PoolRankingTableProps {
  ranking: RankingParticipant[];
  officialNumbers?: number[];
  isLoading?: boolean;
  searchTerm?: string;
  showPrize?: boolean;
  ariaLabel?: string;
}

function pad(number: number) {
  return String(number).padStart(2, '0');
}

function formatCurrency(value: number) {
  return `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function hitGroupClass(hits: number) {
  if (hits >= 6) return 'bg-brand-green text-[#04170c]';
  if (hits === 5) return 'bg-brand-teal/85 text-[#04170c]';
  if (hits === 4) return 'bg-brand-amber/85 text-[#04170c]';
  return 'bg-brand-surface-2 text-brand-muted';
}

export default function PoolRankingTable({
  ranking,
  officialNumbers = [],
  isLoading = false,
  searchTerm = '',
  showPrize = true,
  ariaLabel = 'Ranking de participantes do bolão',
}: PoolRankingTableProps) {
  const officialSet = new Set(officialNumbers);
  const hasOfficial = officialNumbers.length > 0;
  const groups: { hits: number; participants: RankingParticipant[] }[] = [];

  if (hasOfficial) {
    ranking.forEach((participant) => {
      const lastGroup = groups[groups.length - 1];
      if (lastGroup?.hits === participant.hits) {
        lastGroup.participants.push(participant);
      } else {
        groups.push({ hits: participant.hits, participants: [participant] });
      }
    });
  }

  const tableHeader = (
    <thead>
      <tr className="panel-header">
        <th scope="col" className="micro-label w-12 px-2 py-3 text-center">Ord</th>
        <th scope="col" className="micro-label px-3 py-3 text-left">Nome</th>
        <th scope="col" className="micro-label px-3 py-3 text-center">Dezenas</th>
        <th scope="col" className="micro-label px-3 py-3 text-center">Acertos</th>
        {showPrize && <th scope="col" className="micro-label px-3 py-3 text-center">Prêmio</th>}
      </tr>
    </thead>
  );

  const renderParticipant = (participant: RankingParticipant, ordinal: number) => {
    const goal = participant.goal || 6;
    const hitsClass = participant.hits >= goal
      ? 'text-brand-amber-soft'
      : participant.hits === 5 && goal === 6
        ? 'text-brand-teal'
        : participant.hits > 0
          ? 'text-brand-green-bright'
          : 'text-brand-dim';

    return (
      <tr
        key={participant.id}
        className={`border-b border-brand-line/60 last:border-0 ${participant.isMe ? 'bg-brand-green/10' : 'even:bg-brand-surface-2/40'}`}
      >
        <td className="whitespace-nowrap px-2 py-2 text-center font-mono text-xs text-brand-muted">{ordinal}</td>
        <td className={`whitespace-nowrap px-3 py-2 text-sm font-bold ${participant.isMe ? 'text-brand-green-bright' : 'text-brand-text'}`}>
          {participant.isMe ? 'Você' : participant.name}
        </td>
        <td className="px-3 py-2">
          <div className="flex flex-wrap items-center justify-center gap-1">
            {participant.numbers.map((number) => {
              const isHit = hasOfficial && officialSet.has(number);
              return (
                <span
                  key={`${participant.id}-${number}`}
                  className={`flex h-7 w-7 items-center justify-center rounded-lg border text-[10px] font-mono font-bold ${
                    isHit ? 'border-brand-green bg-brand-green text-[#04170c]' : 'border-brand-line bg-brand-surface-2 text-brand-muted'
                  }`}
                >
                  {pad(number)}
                </span>
              );
            })}
          </div>
        </td>
        <td className={`whitespace-nowrap px-3 py-2 text-center font-mono font-bold ${hitsClass}`}>
          <div>{participant.hits}/{goal}</div>
          <div
            role="progressbar"
            aria-label={`Progresso: ${participant.hits} de ${goal} acertos`}
            aria-valuemin={0}
            aria-valuemax={goal}
            aria-valuenow={participant.hits}
            className="progress-track mx-auto mt-1 w-14"
          >
            <div className="progress-fill" style={{ width: `${Math.min((participant.hits / goal) * 100, 100)}%` }} />
          </div>
        </td>
        {showPrize && (
          <td className={`whitespace-nowrap px-3 py-2 text-center font-bold ${participant.prizeAmount > 0 ? 'text-brand-green-bright' : 'text-brand-dim'}`}>
            {participant.prizeAmount > 0 ? formatCurrency(participant.prizeAmount) : '—'}
          </td>
        )}
      </tr>
    );
  };

  if (isLoading) {
    return (
      <div role="status" aria-label="Carregando ranking" className="animate-pulse overflow-x-auto px-2">
        <table aria-label="Carregando ranking de participantes" className="w-full min-w-[560px] border-collapse">
          {tableHeader}
          <tbody>
            {[1, 2, 3, 4].map((row) => (
              <tr key={row} className="border-b border-brand-line/60">
                <td className="px-2 py-3"><div className="mx-auto h-3 w-4 rounded bg-brand-surface-2" /></td>
                <td className="px-3 py-3"><div className="h-3 w-28 rounded bg-brand-surface-2" /></td>
                <td className="px-3 py-2"><div className="flex justify-center gap-1">{[1, 2, 3, 4, 5, 6].map((number) => <span key={number} className="h-7 w-7 rounded-lg bg-brand-surface-2" />)}</div></td>
                <td className="px-3 py-3"><div className="mx-auto h-3 w-5 rounded bg-brand-surface-2" /></td>
                {showPrize && <td className="px-3 py-3"><div className="mx-auto h-3 w-14 rounded bg-brand-surface-2" /></td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (ranking.length === 0) {
    return (
      <div className="space-y-2 p-8 text-center text-xs text-brand-muted" role="status">
        <i className="fa-solid fa-users-slash block text-2xl text-brand-dim" aria-hidden="true" />
        {searchTerm.trim() ? (
          <span>Nenhum participante encontrado para esta busca.</span>
        ) : (
          <>
            <span className="block font-bold text-brand-text">Este bolão ainda não possui apostadores</span>
            <span className="block">Assim que alguém comprar uma cota, o nome aparece aqui.</span>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table aria-label={ariaLabel} className="w-full min-w-[560px] border-collapse">
        {tableHeader}
        <tbody>
          {hasOfficial
            ? (() => {
                let ordinal = 0;
                return groups.map((group) => (
                  <React.Fragment key={`hits-${group.hits}`}>
                    <tr>
                      <th
                        scope="colgroup"
                        colSpan={showPrize ? 5 : 4}
                        className={`${hitGroupClass(group.hits)} w-full px-3 py-2 text-left text-[11px] font-bold uppercase tracking-wide`}
                      >
                        {group.participants.length} {group.participants.length === 1 ? 'aposta' : 'apostas'} com {group.hits} de {group.participants[0]?.goal || 6} {group.hits === 1 ? 'acerto' : 'acertos'}
                      </th>
                    </tr>
                    {group.participants.map((participant) => renderParticipant(participant, ++ordinal))}
                  </React.Fragment>
                ));
              })()
            : ranking.map((participant, index) => renderParticipant(participant, index + 1))}
        </tbody>
      </table>
    </div>
  );
}
