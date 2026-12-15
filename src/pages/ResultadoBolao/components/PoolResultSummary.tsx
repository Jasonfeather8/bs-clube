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
    { label: 'Jogo', value: result.poolName || '—', icon: 'fa-ticket', iconColor: 'text-brand-green-bright' },
    { label: 'Data do Sorteio', value: formatDate(result.drawDate || fallbackDrawDate), icon: 'fa-calendar-days', iconColor: 'text-brand-green-bright' },
    { label: 'Participantes', value: result.participants.toLocaleString('pt-BR'), icon: 'fa-users', iconColor: 'text-brand-green-bright' },
    { label: 'Prêmio', value: formatCurrency(result.winners[0]?.amount ?? result.prizeTotal), icon: 'fa-gift', iconColor: 'text-brand-amber' },
  ];

  return (
    <section aria-labelledby="pool-result-summary-title" className="panel overflow-hidden">
      <h2 id="pool-result-summary-title" className="sr-only">Resumo do resultado</h2>
      <div className="grid grid-cols-1 divide-y divide-brand-line/60 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        {items.map((item) => (
          <div key={item.label} className="flex min-w-0 items-center gap-3 px-4 py-4 sm:px-3 lg:px-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green/12"><i className={`fa-solid ${item.icon} ${item.iconColor}`} aria-hidden="true"></i></span>
            <div className="min-w-0">
              <p className="micro-label">{item.label}</p>
              <p className="truncate text-sm font-bold text-brand-text" title={item.value}>{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
