import React from 'react';

interface GuestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenLogin: () => void;
}

export default function GuestModal({
  isOpen,
  onClose,
  onOpenLogin,
}: GuestModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-bg/85 p-4 backdrop-blur-md">
      <div role="dialog" aria-modal="true" aria-labelledby="guest-modal-title" className="panel relative w-full max-w-sm space-y-5 p-6 text-center shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-brand-surface-2 text-brand-muted transition hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-green/20 bg-brand-green/10 text-2xl font-bold text-brand-green-bright">
          <i className="fa-solid fa-user-plus" aria-hidden="true" />
        </div>
        <h3 id="guest-modal-title" className="font-heading text-xl font-extrabold text-brand-text">Criar Conta Rápida</h3>
        <p className="text-xs text-brand-muted">Cadastre-se rapidamente para realizar depósitos, fazer apostas e resgatar prêmios no Pix.</p>
        <button type="button" onClick={onOpenLogin} className="btn-primary mt-2 w-full py-3.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright">
          ENTRAR OU CRIAR CONTA
        </button>
      </div>
    </div>
  );
}
