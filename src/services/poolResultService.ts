import { supabase } from '@/integrations/supabase/client';
import { PoolResult, PoolResultWinner } from '../types';

type Row = Record<string, unknown>;

function mapWinner(value: unknown): PoolResultWinner {
  const row = value && typeof value === 'object' ? value as Row : {};
  return {
    name: typeof row.name === 'string' ? row.name : '',
    numbers: Array.isArray(row.numbers) ? row.numbers.map(Number).filter(Number.isFinite) : [],
    hits: Number(row.hits ?? 0),
    amount: Number(row.amount ?? 0),
  };
}

function mapPoolResult(row: Row): PoolResult {
  const winners = Array.isArray(row.winners) ? row.winners.map(mapWinner) : [];
  return {
    poolId: typeof row.pool_id === 'string' ? row.pool_id : '',
    poolName: typeof row.pool_name === 'string' ? row.pool_name : '',
    status: typeof row.status === 'string' ? row.status : '',
    currentRound: Number(row.current_round ?? 0),
    maxRounds: Number(row.max_rounds ?? 0),
    settledAt: typeof row.settled_at === 'string' ? row.settled_at : null,
    contest: typeof row.contest === 'string' ? row.contest : '',
    drawDate: typeof row.draw_date === 'string' ? row.draw_date : '',
    participants: Number(row.participants ?? 0),
    totalSlots: Number(row.total_slots ?? 0),
    prizeTotal: Number(row.prize_total ?? 0),
    winnerCount: Number(row.winner_count ?? 0),
    winners,
  };
}

export const poolResultService = {
  async getByPool(poolId: string): Promise<PoolResult | null> {
    const { data, error } = await supabase.rpc('get_pool_result', { p_pool_id: poolId });
    if (error) throw error;
    const row = Array.isArray(data) ? data[0] : data;
    return row && typeof row === 'object' ? mapPoolResult(row as Row) : null;
  },
};
