import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useWalletBalance } from '../hooks/useWallet';

export default function AppHeader() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: walletBalance } = useWalletBalance();
  const balanceTotal = walletBalance?.total ?? 0;

  return (
    <header className="w-full glass-header sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link
          to="/"
          aria-label="Ir para o início do BS Club"
          className="flex items-center gap-2.5 min-w-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0 rounded-xl bg-gradient-to-br from-brand-green-bright to-brand-green-deep flex items-center justify-center text-[#04170c] font-bold shadow-[0_0_18px_rgba(34,197,94,0.45)] text-lg sm:text-xl">
            <i className="fa-solid fa-clover" aria-hidden="true" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-heading font-black text-lg sm:text-xl text-white leading-none tracking-tight">
              BS Club
            </span>
            <span className="text-[8px] sm:text-[9px] text-brand-muted font-semibold uppercase tracking-[0.16em] leading-tight mt-0.5 truncate">
              O jogo mais transparente do mundo
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          {user ? (
            <button
              type="button"
              onClick={() => navigate('/carteira')}
              aria-label={`Abrir carteira. Saldo de R$ ${balanceTotal.toFixed(2).replace('.', ',')}`}
              className="bg-brand-surface border border-brand-line border-l-2 border-l-brand-green px-2.5 py-1.5 sm:px-3 rounded-full text-[10px] sm:text-xs font-bold text-white flex items-center gap-1.5 sm:gap-2 hover:border-brand-green/70 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
            >
              <i className="fa-solid fa-wallet text-brand-green-bright" aria-hidden="true" />
              <span className="whitespace-nowrap">R$ {balanceTotal.toFixed(2).replace('.', ',')}</span>
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-2 py-2 sm:px-3 text-xs sm:text-sm font-semibold text-brand-muted hover:text-white transition rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
              >
                Entrar
              </Link>
              <Link
                to="/cadastro"
                className="btn-primary !py-2 !px-3 sm:!py-2.5 sm:!px-5 text-[10px] sm:text-sm"
              >
                Criar conta
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
