import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../integrations/supabase/client';

const authLabelClassName = 'auth-field-label';
const authInputClassName = 'auth-field-input';
const authSubmitClassName = 'auth-submit-button';

function updateErrorMessage(message: string) {
  const normalizedMessage = message.toLowerCase();
  if (normalizedMessage.includes('session')) return 'Sua sessão expirou. Solicite um novo link de redefinição.';
  if (normalizedMessage.includes('same password') || normalizedMessage.includes('should be different')) return 'A nova senha deve ser diferente da senha atual.';
  if (normalizedMessage.includes('password')) return 'A senha não atende aos requisitos mínimos.';
  return 'Não foi possível alterar a senha. Tente novamente.';
}

export default function RedefinirSenha() {
  const { session, isLoading } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    if (password.length < 6 || password.length > 72) {
      setError('A senha deve ter entre 6 e 72 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }

    setIsSubmitting(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setIsSubmitting(false);
    if (updateError) {
      setError(updateErrorMessage(updateError.message));
      return;
    }
    setIsDone(true);
  };

  return (
    <div className="min-h-screen bg-brand-dark text-slate-50">
      <AppHeader />
      <main className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <section className="auth-panel glass-card rounded-3xl border border-slate-800 p-6 shadow-2xl sm:p-8" aria-label="Criar nova senha">
            <div className="mb-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-2xl text-white shadow-lg shadow-emerald-950/40" aria-hidden="true">
                <i className="fa-solid fa-key" />
              </div>
              <h1 className="mt-4 font-heading text-2xl font-black text-white">Criar nova senha</h1>
              <p className="mt-2 text-sm text-slate-400">Defina uma nova senha para acessar sua conta.</p>
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center gap-3 py-4 text-sm text-slate-300" role="status">
                <i className="fa-solid fa-spinner fa-spin text-2xl text-emerald-400" aria-hidden="true" />
                <span>Validando o link...</span>
              </div>
            ) : isDone ? (
              <div className="space-y-4">
                <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300" role="status">
                  Senha alterada com sucesso.
                </p>
                <button type="button" onClick={() => navigate('/', { replace: true })} className={authSubmitClassName}>
                  Ir para o início
                </button>
              </div>
            ) : !session ? (
              <div className="space-y-4">
                <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300" role="alert">
                  Este link de redefinição é inválido ou expirou. Solicite um novo link para continuar.
                </p>
                <Link to="/recuperar-senha" className={`${authSubmitClassName} block text-center`}>
                  Solicitar novo link
                </Link>
                <Link to="/login" className="block w-full text-center text-sm font-bold text-emerald-400 hover:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/70">
                  Voltar para o login
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="auth-form" noValidate>
                {error && <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300" role="alert">{error}</p>}
                <div>
                  <label htmlFor="reset-password" className={authLabelClassName}>Nova senha</label>
                  <div className="relative">
                    <input id="reset-password" type={showPassword ? 'text' : 'password'} required minLength={6} maxLength={72} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" className={`${authInputClassName} pr-12`} />
                    <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'} aria-pressed={showPassword} title={showPassword ? 'Ocultar senha' : 'Mostrar senha'} className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-slate-400 transition hover:text-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/60">
                      <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <div>
                  <label htmlFor="reset-password-confirm" className={authLabelClassName}>Confirmar nova senha</label>
                  <input id="reset-password-confirm" type={showPassword ? 'text' : 'password'} required minLength={6} maxLength={72} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" className={authInputClassName} />
                </div>
                <button type="submit" disabled={isSubmitting} className={authSubmitClassName}>
                  {isSubmitting ? 'Salvando...' : 'Salvar nova senha'}
                </button>
              </form>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
