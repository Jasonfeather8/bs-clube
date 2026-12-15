import React from 'react';
import { FilterCategory } from '../hooks/useHomeLobby';
import { Quota } from '../../../types';

interface GameFiltersProps {
  filterState: FilterCategory;
  setFilterState: (cat: FilterCategory) => void;
  authMode: 'guest' | 'auth';
  subscribedCount: number;
  quotas: Quota[];
}

export default function GameFilters({ filterState, setFilterState, authMode, subscribedCount, quotas }: GameFiltersProps) {
  const buttonClass = (active: boolean) => `chip px-3 py-1.5 text-xs whitespace-nowrap transition cursor-pointer focus-visible:ring-2 focus-visible:ring-brand-green-bright ${active ? '' : 'bg-brand-surface-2 border border-brand-line text-brand-muted hover:text-brand-text'}`;
  return (
    <div className="flex items-center gap-1.5 bg-brand-surface border border-brand-line rounded-xl p-1.5 w-full sm:w-auto overflow-x-auto hide-scrollbar" role="group" aria-label="Filtros de bolões">
      <button type="button" aria-pressed={filterState === 'todos'} onClick={() => setFilterState('todos')} className={buttonClass(filterState === 'todos')}>Todos</button>
      <button type="button" aria-pressed={filterState === 'meus'} onClick={() => setFilterState('meus')} className={`${buttonClass(filterState === 'meus')} flex items-center space-x-1.5`}>
        <span>Meus Jogos</span>
        {authMode === 'auth' && subscribedCount > 0 && <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${filterState === 'meus' ? 'bg-brand-bg text-brand-green-bright' : 'bg-brand-green/20 text-brand-green-bright'}`}>{subscribedCount}</span>}
      </button>
      {quotas.map((quota) => (
        <button key={quota.id} type="button" aria-pressed={filterState === quota.id} onClick={() => setFilterState(quota.id)} className={buttonClass(filterState === quota.id)}>
          {quota.name || `Cota R$ ${quota.amount.toFixed(2).replace('.', ',')}`}
        </button>
      ))}
    </div>
  );
}
