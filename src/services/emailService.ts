import { supabase } from '@/integrations/supabase/client';
import { TestEmailInput, TestEmailResult } from '../types';

export const emailService = {
  async sendTestEmail({ to, subject, message }: TestEmailInput): Promise<TestEmailResult> {
    const { data, error } = await supabase.functions.invoke('resend-send-test-email', { body: { to, subject, message } });
    if (error) {
      const context = (error as { context?: unknown }).context;
      if (context instanceof Response) {
        let errorBody: { error?: unknown; message?: unknown } | null = null;
        try {
          errorBody = await context.clone().json();
        } catch {
          errorBody = null;
        }
        if (typeof errorBody?.error === 'string' && errorBody.error.trim()) throw new Error(errorBody.error);
        if (typeof errorBody?.message === 'string' && errorBody.message.trim()) throw new Error(errorBody.message);
      }
      throw new Error('Não foi possível enviar o email de teste. Tente novamente.');
    }

    const result = data as { id?: unknown; to?: unknown } | null;
    if (typeof result?.id !== 'string' || !result.id.trim()) throw new Error('A Resend retornou uma resposta inválida.');
    return { id: result.id, to: typeof result.to === 'string' ? result.to : to };
  },
};
