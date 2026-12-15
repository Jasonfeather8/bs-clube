import React from 'react';
import { PoolRound } from '../../../types';

interface Big10PanelProps {
  rounds: PoolRound[];
  activeDrawId: string;
  onSelectDraw: (drawId: string) => void;
  isLoading?: boolean;
  title?: string;
  officialNumbers?: number[];
}

function parseDate(value: string): Date | null {
  if (!value) return null;
  const brazilianDate = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  const isoDate = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const date = brazilianDate
    ? new Date(Number(brazilianDate[3]), Number(brazilianDate[2]) - 1, Number(brazilianDate[1]))
    : isoDate
      ? new Date(Number(isoDate[1]), Number(isoDate[2]) - 1, Number(isoDate[3]))
      : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(value: string) {
  const date = parseDate(value);
  return date ? new Intl.DateTimeFormat('pt-BR').format(date) : null;
}

function latestUpdate(rounds: PoolRound[]) {
  const published = rounds
    .map((round) => ({ value: round.publishedAt, date: parseDate(round.publishedAt) }))
    .filter((item): item is { value: string; date: Date } => Boolean(item.date))
    .sort((a, b) => b.date.getTime() - a.date.getTime())[0];

  if (published) {
    const hasTime = /T\d{2}:\d{2}/.test(published.value);
    const formatted = new Intl.DateTimeFormat('pt-BR', hasTime
      ? { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }
      : { day: '2-digit', month: '2-digit', year: 'numeric' }).format(published.date);
    return formatted;
  }

  const datedRound = rounds
    .map((round) => ({ value: round.data, date: parseDate(round.data) }))
    .filter((item): item is { value: string; date: Date } => Boolean(item.date))
    .sort((a, b) => b.date.getTime() - a.date.getTime())[0];
  return datedRound ? new Intl.DateTimeFormat('pt-BR').format(datedRound.date) : null;
}

function pad(number: number) {
  return String(number).padStart(2, '0');
}

export function Big10Panel({
  rounds,
  activeDrawId,
  onSelectDraw,
  isLoading = false,
  title = 'Sorteios Oficiais',
  officialNumbers = [],
}: Big10PanelProps) {
  const update = latestUpdate(rounds);
  const officialSet = new Set(officialNumbers);

  return (
    <div className="panel overflow-hidden">
      <div className="panel-header flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="section-bar" aria-hidden="true" />
          <h2 className="section-title text-base sm:text-lg">{title}</h2>
        </div>
        {update && <span className="micro-label">Última atualização: {update}</span>}
      </div>

      {isLoading ? (
        <div role="status" aria-label="Carregando rodadas do bolão" className="animate-pulse space-y-3 p-4 sm:p-5">
          {[1, 2].map((item) => (
            <div key={item} className="rounded-xl border border-brand-line bg-brand-surface-2/50 p-4">
              <div className="mb-4 h-4 w-28 rounded bg-brand-surface-2" />
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5, 6].map((number) => <span key={number} className="h-8 w-8 rounded-lg bg-brand-surface-2" />)}
              </div>
            </div>
          ))}
        </div>
      ) : rounds.length === 0 ? (
        <div role="status" className="p-8 text-center">
          <i className="fa-regular fa-calendar-xmark mb-2 text-2xl text-brand-dim" aria-hidden="true" />
          <p className="text-sm font-bold text-brand-text">Nenhuma rodada publicada ainda</p>
          <p className="mt-1 text-xs text-brand-muted">As rodadas aparecem aqui assim que o administrador publicar o primeiro concurso do bolão selecionado.</p>
        </div>
      ) : (
        <div className="divide-y divide-brand-line/60">
          {rounds.map((round) => {
            const isActive = activeDrawId === round.id || (!activeDrawId && rounds[0]?.id === round.id);
            return (
              <button
                key={round.id}
                type="button"
                onClick={() => onSelectDraw(round.id)}
                aria-pressed={isActive}
                className={`flex w-full flex-wrap items-center gap-3 p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright sm:gap-4 sm:px-5 ${
                  isActive ? 'bg-brand-green/5 border-l-2 border-brand-green' : 'border-l-2 border-transparent hover:bg-brand-surface-2/50'
                }`}
              >
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-sm font-black ${
                  round.roundNumber === 1 ? 'border-brand-green bg-brand-green text-[#04170c]' : 'border-brand-line bg-brand-surface-2 text-brand-muted'
                }`}>
                  {round.roundNumber}º
                </span>
                <span className="flex min-w-[125px] items-center gap-2 text-sm font-semibold text-brand-text">
                  <i className="fa-solid fa-calendar-days text-brand-muted" aria-hidden="true" />
                  <span>{formatDate(round.data) ?? round.data}</span>
                </span>
                <span className="flex min-w-0 flex-1 flex-wrap gap-2" aria-label={`Dezenas do concurso ${round.concurso}`}>
                  {round.dezenas.map((number) => {
                    const isOfficial = officialSet.has(number);
                    return (
                      <span key={`${round.id}-${number}`} className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold font-mono ${
                        isOfficial ? 'border-brand-green bg-brand-green text-[#04170c]' : 'border-brand-line bg-brand-surface-2 text-brand-muted'
                      }`}>
                        {pad(number)}
                      </span>
                    );
                  })}
                </span>
                <span className="micro-label whitespace-nowrap">Concurso {round.concurso}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
