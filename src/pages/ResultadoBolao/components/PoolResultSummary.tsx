import { PoolResult } from '../../../types';

interface PoolResultSummaryProps {
  result: PoolResult;
  fallbackDrawDate?: string;
}

function formatDate(value: string) {
  if (!value) return '—';
  const date = new Date(`${value.slice(0, 10)}T00:00:00`);
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString('pt-BR');
}

function formatCurrency(value: number) {
  return `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function PoolResultSummary({ result, fallbackDrawDate = '' }: PoolResultSummaryProps) {
  const items = [
    { label: 'Jogo', value: result.poolName || '—', icon: 'fa-ticket', iconColor: 'text-emerald-300' },
    { label: 'Data do Sorteio', value: formatDate(result.drawDate || fallbackDrawDate), icon: 'fa-calendar-days', iconColor: 'text-emerald-300' },
    { label: 'Participantes', value: result.participants.toLocaleString('pt-BR'), icon: 'fa-users', iconColor: 'text-emerald-300' },
    { label: 'Prêmio', value: formatCurrency(result.winners[0]?.amount ?? result.prizeTotal), icon: 'fa-gift', iconColor: 'text-amber-300' },
  ];

  return (
    <section aria-labelledby="pool-result-summary-title" className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-3 sm:grid-cols-4 sm:gap-4 sm:p-4">
      <h2 id="pool-result-summary-title" className="sr-only">Resumo do resultado</h2>
      {items.map((item) => (
        <div key={item.label} className="flex min-w-0 items-center gap-3 rounded-xl bg-slate-900/50 p-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15"><i className={`fa-solid ${item.icon} ${item.iconColor}`} aria-hidden="true"></i></span>
          <div className="min-w-0">
            <p className="text-[10px] uppercase text-slate-500">{item.label}</p>
            <p className="truncate text-sm font-bold text-white" title={item.value}>{item.value}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
