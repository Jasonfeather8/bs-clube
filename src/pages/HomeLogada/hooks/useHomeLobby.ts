import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useUserBets } from '../../../hooks/useBets';
import { useGames, useResultsGames } from '../../../hooks/useGames';
import { resolveGameAction } from '../utils/gameAction';

export function useHomeLobby() {
  const navigate = useNavigate();
  const { session } = useAuth();
  const { data: games = [], isLoading, isError, refetch } = useGames();
  const { data: closedGames = [], isLoading: isClosedLoading } = useResultsGames();
  const { data: userBets = [] } = useUserBets();
  const subscribedGames = useMemo(() => [...new Set(userBets.map((bet) => bet.bolaoId))], [userBets]);

  const handlePlayAction = (gameId?: string) => {
    const game = games.find((item) => item.id === gameId) ?? closedGames.find((item) => item.id === gameId);
    if (!game) return;
    const isSubscribed = subscribedGames.includes(game.id);
    const action = resolveGameAction(game, isSubscribed);
    if (action.destination === 'results') {
      navigate(`/resultados/${game.id}`);
      return;
    }
    if (!action.disabled) {
      navigate('/selecao-dezenas', { state: { from: '/selecao-dezenas', bolaoId: game.id } });
    }
  };

  return {
    games,
    closedGames,
    isLoading: isLoading || isClosedLoading,
    isError,
    refetch,
    handlePlayAction,
    authMode: session ? 'auth' as const : 'guest' as const,
    subscribedGames,
  };
}
