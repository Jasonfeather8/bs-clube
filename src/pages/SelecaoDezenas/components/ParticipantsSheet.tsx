import React, { useEffect, useRef, useState } from 'react';
import { RankingParticipant } from '../../../types';
import PoolRankingTable from '../../../components/PoolRankingTable';

interface ParticipantsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  bolaoName: string;
  vagasPreenchidas: number;
  vagasTotal: number;
  participants: RankingParticipant[];
  officialNumbers?: number[];
  isLoading: boolean;
  isError?: boolean;
}

export default function ParticipantsSheet({
  isOpen,
  onClose,
  bolaoName,
  vagasPreenchidas,
  vagasTotal,
  participants,
  officialNumbers = [],
  isLoading,
  isError = false,
}: ParticipantsSheetProps) {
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

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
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

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="participants-sheet-title">
      <div
        className={`absolute inset-0 bg-brand-bg/80 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        onClick={handleClose}
        aria-hidden="true"
      />
      <div className={`panel absolute bottom-0 left-0 max-h-[85vh] w-full overflow-y-auto rounded-t-2xl rounded-b-none transition-transform duration-300 ease-out motion-reduce:transition-none ${isVisible ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="mx-auto mb-5 mt-3 h-1.5 w-12 rounded-full bg-brand-line-strong" />
        <div className="mx-auto max-w-4xl px-6 pb-8">
          <div className="panel-header -mx-6 -mt-2 mb-5 flex items-start justify-between gap-4 px-6 py-4">
            <div>
              <h2 id="participants-sheet-title" className="section-title text-xl">Participantes do bolão</h2>
              <p className="mt-1 text-sm text-brand-muted">{bolaoName}</p>
              <p className="mt-2 text-xs text-brand-muted">Vagas Preenchidas: <span className="font-bold text-brand-text">{vagasPreenchidas}/{vagasTotal} cotas</span></p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Fechar"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-surface-2 text-brand-muted transition hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-bright"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          </div>
          {isError ? (
            <div role="status" className="status-warn rounded-2xl px-4 py-5 text-center text-sm">
              Não foi possível carregar os participantes.
            </div>
          ) : (
            <PoolRankingTable
              ranking={participants}
              officialNumbers={officialNumbers}
              isLoading={isLoading}
              showPrize={false}
              ariaLabel="Participantes do bolão"
            />
          )}
        </div>
      </div>
    </div>
  );
}
