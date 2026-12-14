import { useState } from 'react';
import { AdminDeletedPool } from '../../../types';

interface DeletedPoolsPanelProps {
  pools: AdminDeletedPool[];
  isLoading: boolean;
  isBusy: boolean;
  onPurge: (pool: AdminDeletedPool) => void;
}

function formatDate(value: string) {
  return value ? new Date(value).toLocaleDateString('pt-BR') : '—';
}

export default function DeletedPoolsPanel({ pools, isLoading, isBusy, onPurge }: DeletedPoolsPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/70">
      <h2 className="m-0"><button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="flex w-full items-center justify-between gap-3 p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
      >
        <span className="flex items-center gap-3">
          <i className="fa-solid fa-trash-can text-rose-300" aria-hidden="true"></i>
          <span className="font-heading font-bold text-white">Lixeira</span>
          <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs font-bold text-slate-300">{pools.length}</span>
        </span>
        <i className={`fa-solid ${isOpen ? 'fa-chevron-up' : 'fa-chevron-down'} text-xs text-slate-400`} aria-hidden="true"></i>
      </button></h2>
      {isOpen && (
        <div className="space-y-4 border-t border-slate-800 p-4">
          <p className="text-xs text-slate-400">Bolões excluídos ficam recuperáveis por 7 dias; depois desse prazo são apagados definitivamente.</p>
          {isLoading ? (
            <p role="status" className="text-sm text-slate-400">Carregando lixeira...</p>
          ) : pools.length === 0 ? (
            <p className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 text-center text-sm text-slate-400">Nenhum bolão na lixeira.</p>
          ) : (
            <ul className="divide-y divide-slate-800">
              {pools.map((pool) => {
                const isReady = pool.daysUntilPurge <= 0;
                const purgeDate = new Date(new Date(pool.deletedAt).getTime() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR');
                const actionTitle = isReady ? 'Excluir definitivamente' : `A exclusão definitiva será liberada em ${purgeDate}`;
                return (
                  <li key={pool.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-white">{pool.name}</p>
                      <p className="mt-1 text-xs text-slate-400">Excluído em {formatDate(pool.deletedAt)}</p>
                      <p className="mt-1 text-xs text-amber-300">{isReady ? 'Pode ser excluído definitivamente' : `${pool.daysUntilPurge} dias restantes`}</p>
                    </div>
                    <button
                      type="button"
                      title={actionTitle}
                      aria-label={`${actionTitle}: ${pool.name}`}
                      disabled={!isReady || isBusy}
                      onClick={() => {
                        if (window.confirm(`ATENÇÃO: o bolão "${pool.name}" e seus dados de apostas, prêmios e apuração serão apagados definitivamente. Esta ação não pode ser desfeita. Deseja continuar?`)) onPurge(pool);
                      }}
                      className="shrink-0 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-300 transition hover:bg-rose-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <i className="fa-solid fa-trash-can mr-2" aria-hidden="true"></i>Excluir definitivamente
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
