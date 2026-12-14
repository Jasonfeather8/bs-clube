CREATE OR REPLACE FUNCTION public.soft_delete_completed_pool(p_pool_id uuid)
 RETURNS timestamp with time zone
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_pool public.pools%ROWTYPE;
  v_now timestamp with time zone := now();
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Acesso administrativo necessário.';
  END IF;
  SELECT * INTO v_pool FROM public.pools WHERE id = p_pool_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Bolão não encontrado.';
  END IF;
  IF v_pool.deleted_at IS NOT NULL THEN
    RAISE EXCEPTION 'Este bolão já está excluído.';
  END IF;
  IF v_pool.status <> 'completed' THEN
    RAISE EXCEPTION 'Apenas bolões concluídos podem ser excluídos.';
  END IF;
  IF v_pool.settled_at IS NULL THEN
    RAISE EXCEPTION 'Este bolão concluído não tem data de apuração registrada.';
  END IF;
  IF v_pool.settled_at > v_now - interval '7 days' THEN
    RAISE EXCEPTION 'A exclusão é liberada 7 dias após a conclusão do bolão.';
  END IF;
  UPDATE public.pools SET deleted_at = v_now WHERE id = p_pool_id;
  RETURN v_now;
END;
$function$