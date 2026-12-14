import { serve } from 'https://deno.land/std@0.190.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

serve(async (req) => {
  try {
    if (req.method === 'OPTIONS') {
      return new Response(JSON.stringify({}), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    if (req.method !== 'POST') return jsonResponse({ error: 'Método não permitido.' }, 405);

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) return jsonResponse({ error: 'Autenticação necessária.' }, 401);

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
    const apiKey = Deno.env.get('RESEND_API_KEY');
    if (!supabaseUrl || !anonKey) {
      console.error('[resend-send-test-email] Configuração do Supabase ausente.');
      return jsonResponse({ error: 'Configuração do servidor incompleta.' }, 500);
    }
    if (!apiKey) {
      console.error('[resend-send-test-email] RESEND_API_KEY não configurada.');
      return jsonResponse({ error: 'Chave da Resend não configurada no servidor.' }, 500);
    }

    const authClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user }, error: authError } = await authClient.auth.getUser();
    if (authError || !user) return jsonResponse({ error: 'Sessão inválida ou expirada.' }, 401);

    const { data: isAdmin, error: adminError } = await authClient.rpc('is_admin');
    if (adminError) return jsonResponse({ error: 'Não foi possível validar o acesso administrativo.' }, 500);
    if (isAdmin !== true) return jsonResponse({ error: 'Acesso administrativo necessário.' }, 403);

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return jsonResponse({ error: 'Corpo da requisição inválido.' }, 400);
    }

    const payload = body && typeof body === 'object' ? body as Record<string, unknown> : {};
    const to = typeof payload.to === 'string' ? payload.to.trim() : '';
    const subject = typeof payload.subject === 'string' ? payload.subject.trim() : '';
    const message = typeof payload.message === 'string' ? payload.message.trim() : '';
    if (to.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
      return jsonResponse({ error: 'Informe um destinatário válido.' }, 400);
    }
    if (!subject || subject.length > 200) return jsonResponse({ error: 'Informe um assunto válido.' }, 400);
    if (!message || message.length > 5000) return jsonResponse({ error: 'Informe a mensagem do email.' }, 400);

    const from = Deno.env.get('RESEND_FROM_EMAIL')?.trim() || 'onboarding@resend.dev';
    const htmlMessage = message
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/\n/g, '<br />');
    let resendResponse: Response;
    try {
      resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ from, to: [to], subject, text: message, html: `<div>${htmlMessage}</div>` }),
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('[resend-send-test-email] Falha de comunicação com a Resend.', errorMessage.split(apiKey).join('[redigido]'));
      return jsonResponse({ error: 'Não foi possível conectar à Resend. Tente novamente.' }, 502);
    }

    let providerData: Record<string, unknown> = {};
    try {
      const responseBody: unknown = await resendResponse.json();
      if (responseBody && typeof responseBody === 'object') providerData = responseBody as Record<string, unknown>;
    } catch {
      providerData = {};
    }
    if (!resendResponse.ok) {
      const rawProviderMessage = typeof providerData.message === 'string' && providerData.message.trim()
        ? providerData.message
        : typeof providerData.error === 'string' ? providerData.error : '';
      const providerMessage = apiKey && rawProviderMessage.includes(apiKey)
        ? rawProviderMessage.split(apiKey).join('[redigido]')
        : rawProviderMessage;
      return jsonResponse({ error: providerMessage || 'A Resend recusou o envio do email.' }, 502);
    }

    const id = providerData.id;
    if (typeof id !== 'string' || !id) {
      return jsonResponse({ error: 'A Resend retornou uma resposta inválida.' }, 502);
    }
    return jsonResponse({ id, to });
  } catch {
    console.error('[resend-send-test-email] Erro inesperado ao enviar email de teste.');
    return jsonResponse({ error: 'Não foi possível enviar o email de teste. Tente novamente.' }, 500);
  }
});
