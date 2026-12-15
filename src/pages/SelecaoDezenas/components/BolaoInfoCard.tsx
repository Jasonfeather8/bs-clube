import React from 'react';
import { BolaoDetails } from '../../../types';

interface BolaoInfoCardProps {
  bolao: BolaoDetails | undefined;
  pools: Array<Pick<BolaoDetails, 'id' | 'nome'>>;
  isLoading: boolean;
  isPoolsLoading: boolean;
  onPoolChange: (poolId: string) => void;
  onOpenParticipants: () => void;
}

export default function BolaoInfoCard({ bolao, pools, isLoading, isPoolsLoading, onPoolChange, onOpenParticipants }: BolaoInfoCardProps) {
  if (isLoading) {
    return (
      <div className="panel animate-pulse space-y-4 rounded-2xl p-5 sm:p-6" role="status" aria-label="Carregando informações do bolão">
        <div className="h-6 w-32 rounded bg-brand-surface-2"></div>
        <div className="h-8 w-64 rounded bg-brand-surface-2"></div>
        <div className="h-4 w-48 rounded bg-brand-surface-2/70"></div>
      </div>
    );
  }

  const title = bolao?.nome ?? 'Bolão indisponível';
  const mesaName = bolao?.mesaName ?? '—';
  const schedule = bolao ? `Sorteio ${bolao.dataSorteio} ${bolao.horarioSorteio}` : '—';
  const requiredNumbers = bolao?.maxNumbers ?? bolao?.minNumbers ?? 6;
  const description = bolao?.descricao ?? (bolao ? `Marque ${requiredNumbers} dezenas ou gere múltiplos jogos nesta mesma tela para concorrer.` : 'Selecione um bolão disponível.');
  const vagas = bolao?.vagasPreenchidas ?? 0;
  const vagasTotal = bolao?.vagasTotal ?? 0;
  const poolOptions = pools.length > 0 ? pools : bolao ? [bolao] : [];

  return (
    <div className="panel relative overflow-hidden rounded-2xl p-5 sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-green/5 blur-3xl"></div>

      <div className="panel-header relative z-10 -mx-5 -mt-5 mb-5 flex flex-col gap-4 px-5 py-4 sm:-mx-6 sm:-mt-6 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div>
          <div className="mb-2 flex items-center space-x-2">
            <span className="chip rounded-full">{mesaName}</span>
            <span className="text-xs text-brand-muted">{schedule}</span>
          </div>
          <h2 className="font-heading text-2xl font-black text-brand-text sm:text-3xl">{title}</h2>
          <p className="mt-1 max-w-sm text-xs text-brand-muted">{description}</p>
        </div>

        <div className="rounded-xl border border-brand-line bg-brand-surface-2 p-3 sm:min-w-[210px] sm:text-right">
          <label htmlFor="selection-pool" className="micro-label mb-1 block text-left sm:text-right">Escolha o bolão</label>
          <select
            id="selection-pool"
            value={bolao?.id || ''}
            onChange={(event) => onPoolChange(event.target.value)}
            disabled={isPoolsLoading || poolOptions.length === 0}
            className="w-full rounded-xl border border-brand-line bg-brand-bg px-3 py-2 text-sm font-bold text-brand-text outline-none transition focus-visible:ring-2 focus-visible:ring-brand-green-bright disabled:cursor-not-allowed disabled:opacity-60"
          >
            {poolOptions.length === 0 && <option value="">Nenhum bolão disponível</option>}
            {poolOptions.map((pool) => (
              <option key={pool.id} value={pool.id}>{pool.nome}</option>
            ))}
          </select>
          <span className="micro-label mt-2 block">Valor por Cota</span>
          <div className="mt-1 flex items-center justify-between rounded-xl border border-brand-line bg-brand-bg px-3 py-2 sm:justify-end">
            <span className="font-mono text-sm font-bold text-brand-green-bright sm:text-base">
              {bolao ? `R$ ${bolao.cotaPrice.toFixed(2).replace('.', ',')}` : '—'}
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-brand-line/60 pt-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenParticipants}
            disabled={!bolao}
            className="btn-outline inline-flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright disabled:cursor-not-allowed disabled:opacity-50"
          >
            <i className="fa-solid fa-users" aria-hidden="true"></i>
            <span>Participantes</span>
            <span>(</span>
            <span className="chip rounded-full px-1.5 py-0.5 font-mono text-[10px]">{bolao?.vagasPreenchidas ?? 0}</span>
            <span>)</span>
          </button>
          <div className="flex items-center gap-1.5 text-xs">
            <span className="hidden text-brand-muted sm:inline">Vagas Preenchidas:</span>
            <span className="font-bold text-brand-text">{vagas}/{vagasTotal} cotas</span>
          </div>
        </div>
        <span className="status-live inline-flex items-center gap-1.5 rounded-full">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-green-bright motion-reduce:animate-none"></span> Mesa Aberta
        </span>
      </div>
    </div>
  );
}
