import { FormEvent, useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useSendTestEmail } from '../../../hooks/useEmailTest';

export default function AdminEmailTestPage() {
  const { user } = useAuth();
  const mutation = useSendTestEmail();
  const [to, setTo] = useState(user?.email ?? '');
  const [subject, setSubject] = useState('Teste de envio - BS Clube');
  const [message, setMessage] = useState('Este é um email de teste enviado pelo painel administrativo do BS Clube.');
  const [successId, setSuccessId] = useState<string | null>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessId(null);
    mutation.reset();
    mutation.mutate({ to, subject, message }, {
      onSuccess: (result) => setSuccessId(result.id),
    });
  };

  return <div className="max-w-7xl mx-auto space-y-6">
    <div>
      <h3 className="font-heading text-2xl font-black text-white">Teste de emails</h3>
      <p className="text-sm text-slate-400 mt-1">Envie um email de teste via Resend para validar a integração.</p>
    </div>

    <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-4 text-sm leading-relaxed text-slate-300">
      A chave de API da Resend fica armazenada como secret no Supabase (<code className="text-slate-200">RESEND_API_KEY</code>) e nunca é exibida aqui. Enquanto não houver um domínio verificado configurado, o remetente padrão será <code className="text-slate-200">onboarding@resend.dev</code>, que só entrega emails para o endereço do proprietário da conta Resend.
    </div>

    {successId && <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300">Email enviado com sucesso. ID na Resend: {successId}</div>}
    {mutation.error && <div role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300">{mutation.error.message}</div>}

    <form onSubmit={submit} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-4">
      <label className="block text-xs text-slate-400">
        Destinatário
        <input type="email" value={to} onChange={(event) => setTo(event.target.value)} required className="mt-1 w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none" />
      </label>
      <label className="block text-xs text-slate-400">
        Assunto
        <input type="text" value={subject} onChange={(event) => setSubject(event.target.value)} required maxLength={200} className="mt-1 w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none" />
      </label>
      <label className="block text-xs text-slate-400">
        Mensagem
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} required maxLength={5000} rows={7} className="mt-1 w-full resize-y bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none" />
      </label>
      <button type="submit" disabled={mutation.isPending} className="rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50">
        {mutation.isPending ? 'Enviando...' : 'Enviar email de teste'}
      </button>
    </form>
  </div>;
}
