CREATE OR REPLACE FUNCTION public.get_pool_result(p_pool_id uuid)
 RETURNS TABLE(pool_id uuid, pool_name text, status text, current_round integer, max_rounds integer, settled_at timestamp with time zone, contest text, draw_date date, participants integer, total_slots integer, prize_total numeric, winner_count integer, winners jsonb)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  WITH pool AS (
    SELECT p.id, p.name, p.status, p.current_round, p.max_rounds, p.settled_at, p.filled_slots, p.total_slots
    FROM public.pools p
    WHERE p.id = p_pool_id
      AND p.deleted_at IS NULL
      AND p.status = ANY (ARRAY['open', 'late_registration', 'closed', 'completed'])
  ),
  settling_round AS (
    SELECT pr.draw_id
    FROM public.pool_rounds pr
    WHERE pr.pool_id = p_pool_id
    ORDER BY pr.round_number DESC
    LIMIT 1
  ),
  awards AS (
    SELECT
      COALESCE(NULLIF(btrim(pr.full_name), ''), 'Apostador') AS name,
      pb.numbers AS numbers,
      pa.hits AS hits,
      pa.amount AS amount,
      pa.created_at AS awarded_at
    FROM public.prize_awards pa
    JOIN public.purchased_bets pb ON pb.id = pa.purchased_bet_id
    LEFT JOIN public.profiles pr ON pr.id = pa.user_id
    WHERE pa.pool_id = p_pool_id
  )
  SELECT
    p.id,
    p.name,
    p.status,
    p.current_round,
    p.max_rounds,
    p.settled_at,
    d.contest,
    d.draw_date,
    p.filled_slots,
    p.total_slots,
    COALESCE((SELECT sum(a.amount) FROM awards a), 0)::numeric,
    COALESCE((SELECT count(*) FROM awards a), 0)::integer,
    COALESCE((SELECT jsonb_agg(jsonb_build_object('name', a.name, 'numbers', a.numbers, 'hits', a.hits, 'amount', a.amount) ORDER BY a.amount DESC, a.awarded_at ASC) FROM awards a), '[]'::jsonb)
  FROM pool p
  LEFT JOIN settling_round sr ON true
  LEFT JOIN public.draws d ON d.id = sr.draw_id;
$function$