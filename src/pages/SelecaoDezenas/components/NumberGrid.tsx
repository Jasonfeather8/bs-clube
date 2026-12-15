import React from 'react';

interface NumberGridProps {
  selectedNumbers: number[];
  onToggleNumber: (num: number) => void;
  onGenerateSurpresinha: () => void;
  onAddSurpresinhasBulk: (count: number) => void;
  onClearCurrentSelection: () => void;
  onAddCurrentGame: () => void;
  totalBalls?: number;
  requiredNumbers?: number;
}

export default function NumberGrid({
  selectedNumbers,
  onToggleNumber,
  onGenerateSurpresinha,
  onAddSurpresinhasBulk,
  onClearCurrentSelection,
  onAddCurrentGame,
  totalBalls = 60,
  requiredNumbers = 6,
}: NumberGridProps) {
  const isCardComplete = selectedNumbers.length === requiredNumbers;

  return (
    <div id="selecao-de-numeros" className="scroll-mt-24">
      <div className="mb-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="section-bar" aria-hidden="true"></span>
            <h2 className="section-title text-lg">MONTE SEU JOGO</h2>
            <span className="text-[11px] font-bold text-brand-amber">
              {requiredNumbers} Dezenas (1 a {totalBalls})
            </span>
          </div>
          <p className="mt-0.5 text-xs text-brand-muted">
            Toque no número para marcar ou gere surpresinhas automáticas
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onGenerateSurpresinha}
            className="btn-amber inline-flex items-center gap-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright"
            title={`Gera ${requiredNumbers} dezenas aleatórias na cartela atual`}
          >
            <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i>
            <span>Surpresinha</span>
          </button>

          <div className="flex items-center gap-1 rounded-full border border-brand-line bg-brand-surface-2 p-0.5">
            <button
              type="button"
              onClick={() => onAddSurpresinhasBulk(1)}
              className="rounded-full border border-brand-line bg-brand-surface-2 px-2.5 py-1.5 text-xs font-semibold text-brand-muted transition hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright"
              title="Gera e adiciona 1 jogo de surpresinha"
            >
              +1 Jogo
            </button>
            <button
              type="button"
              onClick={() => onAddSurpresinhasBulk(2)}
              className="rounded-full px-2.5 py-1.5 text-xs font-bold text-brand-green-bright transition hover:bg-brand-green/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright"
              title="Gera e adiciona 2 jogos de surpresinha"
            >
              +2 Jogos
            </button>
            <button
              type="button"
              onClick={() => onAddSurpresinhasBulk(4)}
              className="rounded-full border border-brand-line bg-brand-surface-2 px-2.5 py-1.5 text-xs font-semibold text-brand-muted transition hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright"
              title="Gera e adiciona 4 jogos de surpresinha"
            >
              +4 Jogos
            </button>
          </div>

          <button
            type="button"
            onClick={onClearCurrentSelection}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-line px-3 py-2 text-xs font-medium text-brand-muted transition hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright"
          >
            <i className="fa-solid fa-trash-can" aria-hidden="true"></i>
            <span className="hidden sm:inline">Limpar</span>
          </button>
        </div>
      </div>

      <div className="panel rounded-2xl p-4 sm:p-6">
        <div className="grid grid-cols-6 justify-items-center gap-x-2 gap-y-3 sm:grid-cols-10 sm:gap-x-3 sm:gap-y-4">
          {Array.from({ length: totalBalls }, (_, i) => i + 1).map((num) => {
            const isSelected = selectedNumbers.includes(num);
            return (
              <button
                type="button"
                key={num}
                onClick={() => onToggleNumber(num)}
                className={`lottery-ball cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright ${isSelected ? 'selected' : ''}`}
                aria-pressed={isSelected}
              >
                {num.toString().padStart(2, '0')}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-brand-line/60 pt-5 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-brand-muted">Cartela atual:</span>
            <div className="flex space-x-1.5">
              {Array.from({ length: requiredNumbers }, (_, i) => {
                const num = selectedNumbers[i];
                return (
                  <div
                    key={i}
                    className={`slot-ball ${num ? 'filled animate-scaleIn motion-reduce:animate-none' : 'text-brand-dim'}`}
                  >
                    {num ? num.toString().padStart(2, '0') : '--'}
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={!isCardComplete}
            onClick={onAddCurrentGame}
            className="btn-outline flex w-full items-center justify-center space-x-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
          >
            <i className="fa-solid fa-plus" aria-hidden="true"></i>
            <span>Adicionar este jogo à lista (1 Cota)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
