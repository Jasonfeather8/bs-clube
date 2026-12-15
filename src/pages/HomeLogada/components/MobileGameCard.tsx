import React from 'react';
import { Game } from '../../../types';
import { resolveGameAction } from '../utils/gameAction';

interface MobileGameCardProps {
  key?: React.Key;
  game: Game;
  isSubscribed: boolean;
  onPlayAction: (gameId?: string) => void;
}

export default function MobileGameCard({
  game,
  isSubscribed,
  onPlayAction,
}: MobileGameCardProps) {
  const action = resolveGameAction(game, isSubscribed);
  const percentFilled = game.inscritosMax > 0
    ? Math.min(100, Math.round((game.inscritosAtuais / game.inscritosMax) * 100))
    : 0;
  const isOpen = game.estado === 'Aberto' || game.estado === 'Reg. Tardio';
  const remainingGames = Math.max(0, game.inscritosMax - game.inscritosAtuais);
  const stateClass = game.estado === 'Em Andamento'
    ? 'status-live'
    : game.estado === 'Concluído' || game.estado === 'Encerrado'
    ? 'status-done'
    : 'status-warn';
  const stateLabel = game.estado === 'Em Andamento'
    ? 'Em andamento'
    : game.estado === 'Concluído'
    ? 'Finalizado'
    : game.estado === 'Encerrado'
    ? 'Concluído'
    : 'Aguardando';

  return (
    <div
      onClick={() => !action.disabled && onPlayAction(game.id)}
      className={`p-3.5 space-y-3 transition-all ${action.disabled ? 'opacity-80' : 'cursor-pointer'} ${
        isOpen
          ? 'border border-brand-green/60 shadow-glow rounded-xl m-2'
          : 'hover:bg-brand-surface-2/60'
      } ${isSubscribed ? 'bg-brand-green/10' : ''}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center space-x-2.5 min-w-0">
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs shrink-0 ${isSubscribed ? 'bg-brand-green text-brand-bg font-bold' : 'bg-brand-surface-2 text-brand-muted'}`}>
            <i className="fa-solid fa-dice" aria-hidden="true"></i>
          </div>
          <div className="truncate">
            <span className={`text-xs block truncate ${isSubscribed ? 'text-brand-text font-black' : 'text-brand-text font-bold'}`}>{game.nome}</span>
          </div>
        </div>
        <div className="flex items-center space-x-1.5 shrink-0">
          {isSubscribed && <span className="chip text-[9px]">Jogando</span>}
          <span className={stateClass} aria-label={`Estado: ${stateLabel}`}>{stateLabel}</span>
          {game.currentRound > 0 && <span className="px-2 py-0.5 rounded-full bg-brand-surface-2 text-brand-muted text-[9px] font-semibold whitespace-nowrap">Rodada {game.currentRound}/{game.maxRounds}</span>}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1.5 bg-brand-surface-2 border border-brand-line rounded-xl p-2 text-center text-[10px]">
        <div>
          <span className="micro-label block">Buy-in</span>
          <span className="text-brand-green-bright font-bold whitespace-nowrap">R$ {game.buyIn.toFixed(2).replace('.', ',')}</span>
        </div>
        <div>
          <span className="micro-label block">Prêmio</span>
          <span className="text-brand-amber-soft font-black whitespace-nowrap">R$ {game.premio.toLocaleString('pt-BR')}</span>
        </div>
        <div>
          <span className="micro-label block">Tipo</span>
          <span className="text-brand-muted font-medium truncate block">{game.tipo || '—'}</span>
        </div>
        <div>
          <span className="micro-label block">Sorteio</span>
          <span className="text-brand-muted font-medium truncate block">{game.dataEncerramento ? new Date(game.dataEncerramento).toLocaleDateString('pt-BR') : '—'}</span>
        </div>
      </div>

      {isOpen && <p className="text-xs font-bold text-brand-green-bright">{remainingGames} jogos esperando para se completar</p>}
      <div className="flex items-center justify-between gap-3 pt-0.5">
        <div className="flex-1 space-y-1">
          <div className="flex justify-between text-[10px]">
            <span className="text-brand-muted">{game.inscritosAtuais} / {game.inscritosMax} pessoas</span>
            <span className="text-brand-green-bright font-bold">{percentFilled}%</span>
          </div>
          <div className="progress-track" role="progressbar" aria-label={`Cotas preenchidas: ${game.inscritosAtuais} de ${game.inscritosMax}`} aria-valuemin={0} aria-valuemax={game.inscritosMax} aria-valuenow={game.inscritosAtuais}>
            <div className="progress-fill transition-all" style={{ width: `${percentFilled}%` }}></div>
          </div>
          {game.estado === 'Em Andamento' && <p className="text-[9px] text-brand-dim">Vendas encerradas</p>}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (!action.disabled) onPlayAction(game.id);
          }}
          disabled={action.disabled}
          aria-label={`${action.destination === 'results' ? 'Conferir resultados' : isSubscribed ? 'Ver jogo' : 'Jogar agora'} do bolão ${game.nome}`}
          className={`${action.destination === 'play' ? 'btn-primary' : 'btn-outline'} px-3 py-1.5 text-[11px] shrink-0 inline-flex items-center gap-1 ${action.disabled ? 'opacity-50 cursor-not-allowed' : ''} focus-visible:ring-2 focus-visible:ring-brand-green-bright`}
        >
          <span>{action.destination === 'play' ? 'Jogar agora' : 'Conferir'}</span>
          <i className={`fa-solid ${action.destination === 'play' ? 'fa-chevron-right' : 'fa-magnifying-glass'} text-[9px]`} aria-hidden="true"></i>
        </button>
      </div>
    </div>
  );
}
