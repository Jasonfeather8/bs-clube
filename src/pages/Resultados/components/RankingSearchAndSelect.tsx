import React, { useState } from 'react';
import { Game } from '../../../types';

interface RankingSearchAndSelectProps {
  games: Game[];
  selectedGameId: string;
  onSelectGame: (gameId: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

export default function RankingSearchAndSelect({
  games,
  selectedGameId,
  onSelectGame,
  searchTerm,
  onSearchChange,
}: RankingSearchAndSelectProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const selectedGame = games.find((game) => game.id === selectedGameId);
  const hasGames = games.length > 0;
  const selectorLabel = !hasGames ? 'Nenhum bolão disponível' : selectedGame ? selectedGame.nome : 'Selecione o Bolão';

  return (
    <div className="panel overflow-visible">
      <div className="panel-header flex flex-wrap items-center justify-between gap-3 rounded-t-2xl px-4 py-4 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="section-bar" aria-hidden="true" />
          <h2 className="section-title text-base sm:text-lg">Ranking do Bolão</h2>
        </div>

        <div className="relative">
          <label className="sr-only" htmlFor="ranking-pool-select">Selecionar bolão para o ranking</label>
          <button
            id="ranking-pool-select"
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            disabled={!hasGames}
            aria-haspopup="listbox"
            aria-expanded={isDropdownOpen}
            aria-label={`Bolão selecionado: ${selectorLabel}`}
            className="chip flex max-w-[min(20rem,calc(100vw-3rem))] items-center gap-2 px-3 py-2 text-xs transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright disabled:cursor-not-allowed disabled:opacity-60"
          >
            <i className="fa-solid fa-trophy shrink-0" aria-hidden="true" />
            <span className="truncate">{selectorLabel}</span>
            <i className={`fa-solid fa-chevron-down shrink-0 text-[10px] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>

          {isDropdownOpen && (
            <>
              <button type="button" aria-label="Fechar lista de bolões" className="fixed inset-0 z-20 cursor-default" onClick={() => setIsDropdownOpen(false)} />
              <div role="listbox" aria-label="Bolões disponíveis" className="absolute right-0 z-30 mt-2 max-h-72 w-64 overflow-y-auto rounded-xl border border-brand-line bg-brand-surface p-1.5 shadow-2xl">
                <div className="px-2.5 py-2 micro-label">Bolões disponíveis</div>
                {games.map((game) => (
                  <button
                    key={game.id}
                    type="button"
                    role="option"
                    aria-selected={game.id === selectedGameId}
                    onClick={() => {
                      onSelectGame(game.id);
                      setIsDropdownOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright ${
                      game.id === selectedGameId ? 'bg-brand-green/15 text-brand-green-bright' : 'text-brand-text hover:bg-brand-surface-2'
                    }`}
                  >
                    <span className="truncate">{game.nome}</span>
                    <span className="shrink-0 font-mono text-[10px] font-bold text-brand-muted">R$ {game.buyIn}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="p-4 sm:px-5">
        {!hasGames && (
          <div role="status" className="mb-3 flex items-center gap-2 rounded-xl border border-brand-line bg-brand-surface-2 px-4 py-3 text-xs text-brand-muted">
            <i className="fa-regular fa-circle-question text-brand-dim" aria-hidden="true" />
            <span>Nenhum bolão disponível. Assim que houver bolões cadastrados, eles aparecerão aqui.</span>
          </div>
        )}

        <div className="relative">
          <label className="sr-only" htmlFor="ranking-participant-search">Procurar participante no ranking</label>
          <i className="fa-solid fa-magnifying-glass pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
          <input
            id="ranking-participant-search"
            type="text"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            disabled={!hasGames}
            placeholder="Procurar participante…"
            className="w-full rounded-xl border border-brand-line bg-brand-surface-2 py-3 pl-11 pr-11 text-sm text-brand-text placeholder:text-brand-dim focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright disabled:cursor-not-allowed disabled:opacity-60"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpar busca"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-brand-muted hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
