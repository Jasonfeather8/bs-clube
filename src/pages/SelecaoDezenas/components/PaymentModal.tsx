import React, { useEffect, useRef, useState } from 'react';
import { SavedBetItem } from './SavedGamesList';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  bolaoName: string;
  totalGamesCount: number;
  totalPrice: number;
  allGames: SavedBetItem[];
  userBalance: number;
  onPayWithBalance: () => void;
  onPayWithPix: () => void;
  isProcessing: boolean;
}

export default function PaymentModal({
  isOpen,
  onClose,
  bolaoName,
  totalGamesCount,
  totalPrice,
  allGames,
  userBalance,
  onPayWithBalance,
  onPayWithPix,
  isProcessing,
}: PaymentModalProps) {
  const [isMounted, setIsMounted] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);

    if (isOpen) {
      setIsVisible(false);
      setIsMounted(true);
      animationFrameRef.current = requestAnimationFrame(() => {
        animationFrameRef.current = requestAnimationFrame(() => setIsVisible(true));
      });
    } else if (isMounted) {
      setIsVisible(false);
      closeTimerRef.current = setTimeout(() => setIsMounted(false), 300);
    }

    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsVisible(false);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setIsMounted(false);
      onClose();
    }, 300);
  };

  if (!isMounted) return null;

  const hasSufficientBalance = userBalance >= totalPrice;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="payment-modal-title">
      <div className={`absolute inset-0 bg-brand-bg/80 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none ${isVisible ? 'opacity-100' : 'opacity-0'}`} onClick={handleClose} aria-hidden="true"></div>
      <div className={`panel absolute bottom-0 left-0 max-h-[90vh] w-full overflow-y-auto rounded-t-2xl rounded-b-none transition-transform duration-300 ease-out motion-reduce:transition-none ${isVisible ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="mx-auto mb-5 mt-3 h-1.5 w-12 rounded-full bg-brand-line-strong"></div>
        <div className="mx-auto max-w-md px-6 pb-8">
          <div className="panel-header -mx-6 -mt-2 mb-6 flex items-center justify-between px-6 py-4">
            <h3 id="payment-modal-title" className="section-title text-xl">Confirmação de Apostas</h3>
            <button type="button" onClick={handleClose} aria-label="Fechar" className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-surface-2 text-brand-muted transition hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright">
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          </div>

          <div className="panel mb-6 space-y-3 rounded-2xl p-5">
            <div className="flex items-center justify-between border-b border-brand-line/60 pb-2"><span className="micro-label normal-case tracking-normal">Bolão</span><span className="text-right text-sm font-bold text-brand-text">{bolaoName}</span></div>
            <div className="flex items-center justify-between border-b border-brand-line/60 pb-2"><span className="micro-label normal-case tracking-normal">Quantidade de Cotas</span><span className="font-mono text-sm font-bold text-brand-green-bright">{totalGamesCount} {totalGamesCount === 1 ? 'Jogo' : 'Jogos'}</span></div>
            <div className="max-h-32 space-y-1.5 overflow-y-auto py-1 pr-1">
              {allGames.map((g, idx) => (
                <div key={g.id || idx} className="flex items-center justify-between rounded-xl bg-brand-surface-2 p-2 text-xs">
                  <span className="font-mono text-[11px] text-brand-muted">Jogo #{idx + 1}</span>
                  <div className="flex space-x-1">{g.numbers.map((n) => <span key={n} className="rounded border border-brand-green/20 bg-brand-green/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-brand-green-bright">{n.toString().padStart(2, '0')}</span>)}</div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-brand-line/60 pt-2"><span className="micro-label">Total a Pagar</span><span className="font-mono text-2xl font-black text-brand-green-bright">R$ {totalPrice.toFixed(2).replace('.', ',')}</span></div>
          </div>

          <div className="mb-6 flex items-center justify-between rounded-xl border border-brand-line bg-brand-surface-2 p-4">
            <div className="flex items-center space-x-3"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-bg text-brand-muted"><i className="fa-solid fa-wallet" aria-hidden="true"></i></div><div><p className="micro-label">Seu Saldo Atual</p><p className="text-sm font-bold text-brand-text">R$ {userBalance.toFixed(2).replace('.', ',')}</p></div></div>
            {hasSufficientBalance ? <span className="status-done rounded-full">Saldo Suficiente</span> : <span className="status-warn rounded-full">Saldo Insuficiente</span>}
          </div>

          <div className="space-y-3">
            <button type="button" disabled={!hasSufficientBalance || isProcessing} onClick={onPayWithBalance} className={`btn-primary flex w-full items-center justify-center space-x-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright ${hasSufficientBalance && !isProcessing ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}`}>
              <i className="fa-solid fa-check-circle text-lg" aria-hidden="true"></i><span>{isProcessing ? 'PROCESSANDO...' : `PAGAR COM SALDO (R$ ${totalPrice.toFixed(2).replace('.', ',')})`}</span>
            </button>
            <div className="relative flex items-center py-2"><div className="flex-grow border-t border-brand-line"></div><span className="mx-4 flex-shrink-0 text-[10px] font-bold uppercase text-brand-dim">OU</span><div className="flex-grow border-t border-brand-line"></div></div>
            <button type="button" onClick={onPayWithPix} className="btn-outline flex w-full items-center justify-center space-x-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright"><i className="fa-brands fa-pix text-brand-pix" aria-hidden="true"></i><span>Pagar via Pix Instantâneo</span></button>
          </div>
        </div>
      </div>
    </div>
  );
}
