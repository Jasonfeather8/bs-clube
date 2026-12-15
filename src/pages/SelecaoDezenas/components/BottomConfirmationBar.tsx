import React from 'react';

interface BottomConfirmationBarProps {
  totalGamesCount: number;
  totalPrice: number;
  gamePrice: number;
  selectedNumbersCount: number;
  savedGamesCount: number;
  requiredNumbers: number;
  onConfirm: () => void;
}

export default function BottomConfirmationBar({
  totalGamesCount,
  totalPrice,
  gamePrice,
  selectedNumbersCount,
  savedGamesCount,
  requiredNumbers,
  onConfirm,
}: BottomConfirmationBarProps) {
  const getSubtitle = () => {
    if (totalGamesCount === 0) {
      return `Selecione ${requiredNumbers} dezenas ou gere surpresinhas para continuar`;
    }
    if (selectedNumbersCount === requiredNumbers) {
      return `${savedGamesCount} na lista + 1 no volante atual`;
    }
    return `${savedGamesCount} jogos salvos`;
  };

  return (
    <div className="fixed bottom-[68px] left-0 z-40 w-full border-t border-brand-line bg-brand-bg/95 px-4 py-4 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex w-full flex-col items-center sm:w-auto sm:items-start">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:justify-start">
            <span className="micro-label">Valor do Jogo</span>
            <span className="font-mono font-bold text-brand-text">
              R$ {gamePrice.toFixed(2).replace('.', ',')}
            </span>
            <span className="micro-label">Total</span>
            <span className="font-mono font-bold text-brand-green-bright">
              R$ {totalPrice.toFixed(2).replace('.', ',')}
            </span>
            <span className="chip rounded-full">
              {totalGamesCount} {totalGamesCount === 1 ? 'Jogo' : 'Jogos'}
            </span>
          </div>
          <span className="mt-1 text-center text-[10px] text-brand-muted sm:text-left">{getSubtitle()}</span>
        </div>

        <div className="flex w-full items-center space-x-3 sm:w-auto">
          <button
            type="button"
            disabled={totalGamesCount === 0}
            onClick={onConfirm}
            className="btn-primary flex w-full items-center justify-center space-x-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <i className="fa-solid fa-check" aria-hidden="true"></i>
            <span>Confirmar Jogo</span>
          </button>
        </div>
      </div>
    </div>
  );
}
