import React from 'react';

export interface SavedBetItem {
  id: string;
  numbers: number[];
}

interface SavedGamesListProps {
  savedGames: SavedBetItem[];
  onRemoveGame: (id: string) => void;
  onClearAllGames: () => void;
}

export default function SavedGamesList({
  savedGames,
  onRemoveGame,
  onClearAllGames,
}: SavedGamesListProps) {
  if (savedGames.length === 0) return null;

  return (
    <div className="panel space-y-4 rounded-2xl p-5 sm:p-6">
      <div className="panel-header -mx-5 -mt-5 flex items-center justify-between rounded-t-2xl px-5 py-3 sm:-mx-6 sm:-mt-6 sm:px-6">
        <div className="flex items-center space-x-2">
          <span className="section-bar" aria-hidden="true"></span>
          <h4 className="section-title text-base">
            Seus Jogos Selecionados ({savedGames.length})
          </h4>
        </div>
        <button
          type="button"
          onClick={onClearAllGames}
          className="flex items-center space-x-1 text-xs font-semibold text-brand-red transition hover:text-brand-red/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright"
        >
          <i className="fa-solid fa-trash-arrow-up" aria-hidden="true"></i>
          <span>Limpar todos os jogos</span>
        </button>
      </div>

      <div className="grid max-h-72 grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
        {savedGames.map((game, index) => (
          <div
            key={game.id}
            className="flex items-center justify-between rounded-xl border border-brand-line bg-brand-surface-2 p-3 transition hover:border-brand-line-strong"
          >
            <div className="flex items-center space-x-3">
              <span className="rounded-lg bg-brand-bg px-2 py-1 font-mono text-[11px] font-bold text-brand-muted">
                #{String(index + 1).padStart(2, '0')}
              </span>
              <div className="flex space-x-1">
                {game.numbers.map((n) => (
                  <span
                    key={n}
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-brand-green/30 bg-brand-green/20 font-mono text-[11px] font-bold text-brand-green-bright"
                  >
                    {n.toString().padStart(2, '0')}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onRemoveGame(game.id)}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-brand-muted transition hover:bg-brand-bg hover:text-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright"
              title="Remover jogo"
            >
              <i className="fa-solid fa-xmark text-xs" aria-hidden="true"></i>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
