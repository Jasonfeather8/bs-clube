import { Game } from '../../../types';

export function resolveGameAction(game: Game, isSubscribed: boolean): {
  label: string;
  disabled: boolean;
  destination: 'play' | 'results';
} {
  if (game.estado === 'Aberto' || game.estado === 'Reg. Tardio') {
    return { label: isSubscribed ? 'Ver Jogo' : 'Participar', disabled: Boolean(game.isUnavailable), destination: 'play' };
  }
  if (game.estado === 'Em Andamento') {
    return { label: 'Ver Resultados', disabled: false, destination: 'results' };
  }
  if (game.estado === 'Concluído') {
    return { label: 'Ver Resultado', disabled: false, destination: 'results' };
  }
  return { label: 'Ver Resultados', disabled: false, destination: 'results' };
}
