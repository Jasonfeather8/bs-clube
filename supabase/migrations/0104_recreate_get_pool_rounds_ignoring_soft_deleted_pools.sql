CREATE OR REPLACE FUNCTION public.get_pool_rounds(p_pool_id uuid)
 RETURNS TABLE(id uuid, round_number integer, contest text, draw_date date, location text, numbers integer[], published_at timestamp with time zone)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select
    pr.id,
    pr.round_number,
    d.contest,
    d.draw_date,
    d.location,
    d.numbers,
    pr.published_at
  from public.pool_rounds pr
  join public.draws d on d.id = pr.draw_id
  join public.pools p on p.id = pr.pool_id
  where pr.pool_id = p_pool_id
    and d.is_published
    and p.deleted_at is null
  order by pr.round_number;
$function$