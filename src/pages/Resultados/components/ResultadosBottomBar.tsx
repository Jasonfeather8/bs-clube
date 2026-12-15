import React from 'react';
import { useNavigate } from 'react-router-dom';

interface ResultadosBottomBarProps {
  authMode: 'guest' | 'auth';
  balanceTotal: number;
  onOpenGuestModal: () => void;
}

export default function ResultadosBottomBar({
  authMode,
  balanceTotal,
  onOpenGuestModal,
}: ResultadosBottomBarProps) {
  const navigate = useNavigate();

  return (
    <div className="panel fixed bottom-[68px] left-0 right-0 z-30 rounded-none border-x-0 border-b-0 px-4 py-3 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {authMode === 'guest' ? (
          <div className="flex w-full items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-line bg-brand-surface-2 text-brand-muted">
                <i className="fa-solid fa-user-lock" aria-hidden="true" />
              </div>
              <div>
                <p className="micro-label">Faça parte</p>
                <p className="text-sm font-bold text-brand-text">Cadastre-se para jogar</p>
              </div>
            </div>
            <button type="button" onClick={onOpenGuestModal} className="btn-primary px-5 py-2.5 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright">
              CRIAR CONTA
            </button>
          </div>
        ) : (
          <div className="flex w-full items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-line bg-brand-surface-2 text-brand-green-bright">
                <i className="fa-solid fa-wallet" aria-hidden="true" />
              </div>
              <div>
                <p className="micro-label">Seu Saldo</p>
                <p className="text-sm font-bold text-brand-text">R$ {balanceTotal.toFixed(2).replace('.', ',')}</p>
              </div>
            </div>
            <button type="button" onClick={() => navigate('/carteira')} className="btn-primary flex items-center gap-1.5 px-6 py-2.5 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright">
              <i className="fa-solid fa-plus" aria-hidden="true" />
              <span>DEPOSITAR</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
