CREATE OR REPLACE FUNCTION public.purge_deleted_pools()
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_pool record;
  v_count integer := 0;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Acesso administrativo necessário.';
  END IF;
  FOR v_pool IN
    SELECT p.id, p.draw_id, p.category_id
    FROM public.pools p
    WHERE p.deleted_at IS NOT NULL
      AND p.deleted_at <= now() - interval '7 days'
    ORDER BY p.deleted_at
  LOOP
    DELETE FROM public.prize_awards WHERE pool_id = v_pool.id;
    DELETE FROM public.prize_settlements WHERE pool_id = v_pool.id;
    DELETE FROM public.bet_audit_ledger WHERE pool_id = v_pool.id;
    DELETE FROM public.purchased_bets WHERE pool_id = v_pool.id;
    DELETE FROM public.pools WHERE id = v_pool.id;
    IF v_pool.draw_id IS NOT NULL
      AND NOT EXISTS (SELECT 1 FROM public.pools p WHERE p.draw_id = v_pool.draw_id)
      AND NOT EXISTS (SELECT 1 FROM public.pool_rounds pr WHERE pr.draw_id = v_pool.draw_id) THEN
      DELETE FROM public.draws WHERE id = v_pool.draw_id;
    END IF;
    IF v_pool.category_id IS NOT NULL
      AND NOT EXISTS (SELECT 1 FROM public.pools p WHERE p.category_id = v_pool.category_id) THEN
      DELETE FROM public.pool_categories WHERE id = v_pool.category_id;
    END IF;
    v_count := v_count + 1;
  END LOOP;
  RETURN v_count;
END;
$function$