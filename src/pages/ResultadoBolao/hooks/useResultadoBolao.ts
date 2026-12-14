import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useGame } from '../../../hooks/useGames';
import { usePoolRounds } from '../../../hooks/useDraws';
import { useRankings } from '../../../hooks/useRankings';
import { usePoolResult } from '../../../hooks/usePoolResult';
import { Game } from '../../../types';

export function useResultadoBolao() {
  const { poolId } = useParams<{ poolId: string }>();
  const navigate = useNavigate();
  const gameQuery = useGame(poolId);
  const roundsQuery = usePoolRounds(poolId);
  const rankingQuery = useRankings(poolId);
  const resultQuery = usePoolResult(poolId);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDrawId, setActiveDrawId] = useState('');
  const pool = useMemo<Game | null>(() => {
    if (gameQuery.data) return gameQuery.data;
    const result = resultQuery.data;
    if (!result) return null;
    return {
      id: result.poolId,
      nome: result.poolName,
      buyIn: 0,
      premio: result.prizeTotal,
      velocidade: '',
      tipo: '',
      estado: result.status === 'completed' ? 'Concluído' : 'Em Andamento',
      inscritosAtuais: result.participants,
      inscritosMax: result.totalSlots,
      concursoRef: result.contest,
      dataEncerramento: result.drawDate,
      currentRound: result.currentRound,
      maxRounds: result.maxRounds,
    };
  }, [gameQuery.data, resultQuery.data]);
  const rounds = roundsQuery.data ?? [];
  const participants = rankingQuery.data ?? [];
  const result = resultQuery.data ?? null;
  const rankingOfficialNumbers = participants[0]?.officialNumbers ?? [];
  const ranking = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return [...participants]
      .sort((a, b) => b.hits - a.hits || a.name.localeCompare(b.name))
      .filter((participant) => !term || (participant.isMe ? 'você' : participant.name).toLowerCase().includes(term));
  }, [participants, searchTerm]);
  const isCompleted = result?.status === 'completed';
  const isRunning = (result?.status === 'closed' && result.currentRound > 0) || pool?.estado === 'Em Andamento';
  const hasRounds = rounds.length > 0;
  const isLoading = gameQuery.isLoading || roundsQuery.isLoading || rankingQuery.isLoading || resultQuery.isLoading;
  const isError = gameQuery.isError || roundsQuery.isError || rankingQuery.isError || resultQuery.isError;
  const notFound = !isLoading && !isError && !pool && !result;

  return {
    pool,
    rounds,
    ranking,
    rankingOfficialNumbers,
    result,
    winner: result?.winners[0] ?? null,
    isCompleted,
    isRunning,
    hasRounds,
    notFound,
    isLoading,
    isError,
    refetch: () => Promise.all([gameQuery.refetch(), roundsQuery.refetch(), rankingQuery.refetch(), resultQuery.refetch()]),
    goBack: () => navigate('/'),
    searchTerm,
    setSearchTerm,
    activeDrawId: rounds.some((round) => round.id === activeDrawId) ? activeDrawId : rounds[0]?.id ?? '',
    setActiveDrawId,
  };
}
