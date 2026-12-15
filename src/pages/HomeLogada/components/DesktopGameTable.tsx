import React from 'react';
import { Game } from '../../../types';
import { resolveGameAction } from '../utils/gameAction';

interface DesktopGameTableProps {
  games: Game[];
  authMode: 'guest' | 'auth';
  subscribedGames: string[];
  onPlayAction: (gameId?: string) => void;
}

export default function DesktopGameTable({
  games,
  authMode,
  subscribedGames,
  onPlayAction,
}: DesktopGameTableProps) {
  if (games.length === 0) {
    return (
      <div className="hidden md:block py-16 text-center text-brand-muted" role="status">
        <i className="fa-solid fa-circle-exclamation text-3xl mb-3 block text-brand-dim" aria-hidden="true"></i>
        <p className="text-sm font-semibold text-brand-muted">Nenhum bolão encontrado para este filtro.</p>
        <p className="text-xs text-brand-dim mt-1">Experimente alternar entre os filtros acima para ver outras opções disponíveis.</p>
      </div>
    );
  }

  return (
    <div className="hidden md:block overflow-x-auto hide-scrollbar">
      <table className="w-full text-left border-collapse min-w-[1100px]">
        <thead className="panel-header">
          <tr className="select-none">
            <th scope="col" className="py-3.5 px-4 micro-label">JOGO</th>
            <th scope="col" className="py-3.5 px-4 micro-label">BUY-IN (ENTRADA)</th>
            <th scope="col" className="py-3.5 px-4 micro-label">PRÊMIO ESTIMADO</th>
            <th scope="col" className="py-3.5 px-4 micro-label">DATA DO SORTEIO</th>
            <th scope="col" className="py-3.5 px-4 micro-label">TIPO</th>
            <th scope="col" className="py-3.5 px-4 micro-label">ESTADO</th>
            <th scope="col" className="py-3.5 px-4 micro-label">ACOMPANHE OS RESULTADOS</th>
            <th scope="col" className="py-3.5 px-4 micro-label text-right">AÇÃO</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-line/60 text-xs">
          {games.map((game) => {
            const isSubscribed = authMode === 'auth' && subscribedGames.includes(game.id);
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
              <tr
                key={game.id}
                onClick={() => !action.disabled && onPlayAction(game.id)}
                className={`transition-all group ${action.disabled ? 'opacity-80' : 'cursor-pointer'} ${
                  isOpen ? 'border border-brand-green/60 shadow-glow' : ''
                } ${isSubscribed ? 'bg-brand-green/10 text-brand-text' : 'even:bg-brand-surface-2/40 hover:bg-brand-surface-2/60 text-brand-muted'}`}
              >
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs shrink-0 ${isSubscribed ? 'bg-brand-green text-brand-bg' : 'bg-brand-surface-2 text-brand-muted'}`}>
                      <i className="fa-solid fa-dice" aria-hidden="true"></i>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className={`${isSubscribed ? 'text-brand-text font-extrabold text-sm' : 'text-brand-text font-semibold'}`}>{game.nome}</span>
                        {isSubscribed && <span className="chip text-[9px]"><i className="fa-solid fa-check mr-1" aria-hidden="true"></i>Jogando</span>}
                      </div>
                      {isOpen && <p className="mt-1 text-[10px] font-bold text-brand-green-bright">{remainingGames} jogos esperando para se completar</p>}
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 whitespace-nowrap">
                  <span className="font-mono font-bold text-brand-text">R$ {game.buyIn.toFixed(2).replace('.', ',')}</span>
                </td>
                <td className="py-4 px-4 whitespace-nowrap">
                  <span className="font-mono font-bold text-brand-green-bright">R$ {game.premio.toLocaleString('pt-BR')},00</span>
                </td>
                <td className="py-4 px-4 whitespace-nowrap text-brand-muted">
                  <div className="flex items-center space-x-1.5">
                    <i className="fa-regular fa-calendar text-[11px] text-brand-dim" aria-hidden="true"></i>
                    <span>{game.dataEncerramento ? new Date(game.dataEncerramento).toLocaleDateString('pt-BR') : '—'}</span>
                  </div>
                </td>
                <td className="py-4 px-4 whitespace-nowrap">
                  <span className="border border-brand-line bg-brand-surface-2 text-brand-muted px-2.5 py-1 rounded-md text-[11px] font-medium">{game.tipo || '—'}</span>
                </td>
                <td className="py-4 px-4 whitespace-nowrap">
                  <div className="space-y-1">
                    <span className={stateClass}>{stateLabel}</span>
                    {game.estado === 'Em Andamento' && <p className="text-[10px] font-mono text-brand-green-bright">Arrecadado: —</p>}
                    {game.estado === 'Em Andamento' && <p className="text-[10px] text-brand-dim">Vendas encerradas</p>}
                    {game.currentRound > 0 && <p className="text-[10px] text-brand-dim">Rodada {game.currentRound}/{game.maxRounds}</p>}
                  </div>
                </td>
                <td className="py-4 px-4 whitespace-nowrap">
                  <div className="w-32 space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="font-mono font-bold text-brand-text">{game.inscritosAtuais} / {game.inscritosMax} pessoas</span>
                      <span className="text-[10px] text-brand-green-bright">{percentFilled}%</span>
                    </div>
                    <div className="progress-track" role="progressbar" aria-label={`Cotas preenchidas: ${game.inscritosAtuais} de ${game.inscritosMax}`} aria-valuemin={0} aria-valuemax={game.inscritosMax} aria-valuenow={game.inscritosAtuais}>
                      <div className="progress-fill" style={{ width: `${percentFilled}%` }}></div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-right whitespace-nowrap">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!action.disabled) onPlayAction(game.id);
                    }}
                    disabled={action.disabled}
                    aria-label={`${action.destination === 'play' ? 'Jogar agora' : 'Conferir'} ${game.nome}`}
                    className={`${action.destination === 'play' ? 'btn-primary' : game.estado === 'Em Andamento' ? 'border border-brand-red/50 bg-brand-red/10 text-brand-red hover:bg-brand-red/20' : 'btn-outline'} px-3 py-2 text-xs inline-flex items-center gap-1.5 ${action.disabled ? 'opacity-50 cursor-not-allowed' : ''} focus-visible:ring-2 focus-visible:ring-brand-green-bright`}
                  >
                    <span>{action.destination === 'play' ? 'Jogar agora' : 'Conferir'}</span>
                    <i className={`fa-solid ${action.destination === 'play' ? 'fa-chevron-right' : 'fa-magnifying-glass'} text-[10px]`} aria-hidden="true"></i>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
