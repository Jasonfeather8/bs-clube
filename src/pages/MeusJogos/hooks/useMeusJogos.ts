import { useMemo, useState } from 'react';
import { useOwnBets } from '../../../hooks/useBets';
import { OwnBet } from '../../../types';

interface PoolOption {
  id: string;
  name: string;
}

interface PoolBetsGroupData {
  poolId: string;
  poolName: string;
  contest: string;
  bets: OwnBet[];
}

export function useMeusJogos() {
  const { data: bets = [], isLoading, isError, refetch } = useOwnBets();
  const [selectedPoolId, setSelectedPoolId] = useState('all');

  const poolOptions = useMemo(() => {
    const seen = new Set<string>();
    return bets.reduce<PoolOption[]>((options, bet) => {
      if (!seen.has(bet.poolId)) {
        seen.add(bet.poolId);
        options.push({ id: bet.poolId, name: bet.poolName });
      }
      return options;
    }, []);
  }, [bets]);

  const groups = useMemo(() => {
    const grouped = new Map<string, PoolBetsGroupData>();
    bets.forEach((bet) => {
      const existingGroup = grouped.get(bet.poolId);
      if (existingGroup) {
        existingGroup.bets.push(bet);
      } else {
        grouped.set(bet.poolId, {
          poolId: bet.poolId,
          poolName: bet.poolName,
          contest: bet.contest,
          bets: [bet],
        });
      }
    });
    return Array.from(grouped.values());
  }, [bets]);

  const filteredGroups = useMemo(
    () => selectedPoolId === 'all' ? groups : groups.filter((group) => group.poolId === selectedPoolId),
    [groups, selectedPoolId],
  );

  return {
    bets,
    isLoading,
    isError,
    refetch,
    selectedPoolId,
    setSelectedPoolId,
    poolOptions,
    groups,
    filteredGroups,
  };
}
