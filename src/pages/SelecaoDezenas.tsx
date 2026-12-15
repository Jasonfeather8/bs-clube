import React from 'react';
import AuthModal from '../components/AuthModal';
import { useSelecaoDezenas } from './SelecaoDezenas/hooks/useSelecaoDezenas';
import BolaoInfoCard from './SelecaoDezenas/components/BolaoInfoCard';
import BettingHeadline from './SelecaoDezenas/components/BettingHeadline';
import NumberGrid from './SelecaoDezenas/components/NumberGrid';
import SavedGamesList from './SelecaoDezenas/components/SavedGamesList';
import BottomConfirmationBar from './SelecaoDezenas/components/BottomConfirmationBar';
import PaymentModal from './SelecaoDezenas/components/PaymentModal';
import ParticipantsSheet from './SelecaoDezenas/components/ParticipantsSheet';
import DepositModal from './Carteira/components/DepositModal';
import PixPaymentSheet from './Carteira/components/PixPaymentSheet';

export default function SelecaoDezenas() {
  const {
    bolao,
    pools,
    isBolaoLoading,
    isPoolsLoading,
    balanceTotal,
    selectedNumbers,
    savedGames,
    allFinalGames,
    totalGamesCount,
    totalPrice,
    isParticipantsModalOpen,
    openParticipants,
    closeParticipants,
    participants,
    rankingOfficialNumbers,
    isParticipantsLoading,
    isParticipantsError,
    isPaymentSheetOpen,
    setIsPaymentSheetOpen,
    isDepositModalOpen,
    setIsDepositModalOpen,
    isPixSheetOpen,
    setIsPixSheetOpen,
    depositAmount,
    setDepositAmount,
    pixTimer,
    pixCode,
    generatePixPayment,
    isAuthModalOpen,
    closeAuthModal,
    toastMessage,
    setToastMessage,
    toggleNumber,
    clearCurrentSelection,
    generateSurpresinha,
    addSurpresinhasBulk,
    handleAddCurrentGame,
    handleRemoveGame,
    handleClearAllGames,
    handlePoolChange,
    handleConfirm,
    processBalancePayment,
    handlePayWithPix,
    isProcessingPayment,
    numberLimit,
  } = useSelecaoDezenas();

  const scrollToNumberGrid = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('selecao-de-numeros')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-brand-bg text-brand-text">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed left-1/2 top-20 z-50 flex -translate-x-1/2 items-center space-x-2 rounded-2xl bg-brand-green px-6 py-3 text-sm font-bold text-[#04170c] shadow-2xl animate-bounce motion-reduce:animate-none">
          <i className="fa-solid fa-circle-check"></i>
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-[18rem] sm:pb-52 space-y-6">
        {/* Card de informações do bolão, carregado a partir do banco de dados */}
        <BolaoInfoCard
          bolao={bolao}
          pools={pools}
          isLoading={isBolaoLoading}
          isPoolsLoading={isPoolsLoading}
          onPoolChange={handlePoolChange}
          onOpenParticipants={openParticipants}
        />

        <BettingHeadline onGoToNumbers={scrollToNumberGrid} />

        {/* Grade de Seleção de Números (1 a 60) */}
        <NumberGrid
          selectedNumbers={selectedNumbers}
          onToggleNumber={toggleNumber}
          onGenerateSurpresinha={generateSurpresinha}
          onAddSurpresinhasBulk={addSurpresinhasBulk}
          onClearCurrentSelection={clearCurrentSelection}
          onAddCurrentGame={handleAddCurrentGame}
          totalBalls={bolao?.totalLotteryNumbers || 60}
          requiredNumbers={numberLimit}
        />

        {/* Lista de Múltiplos Jogos Salvos na Mesma Tela */}
        <SavedGamesList
          savedGames={savedGames}
          onRemoveGame={handleRemoveGame}
          onClearAllGames={handleClearAllGames}
        />
      </main>

      {/* Barra de Confirmação Fixa no Rodapé com Soma Dinâmica */}
      <BottomConfirmationBar
        totalGamesCount={totalGamesCount}
        totalPrice={totalPrice}
        gamePrice={bolao?.cotaPrice ?? 0}
        selectedNumbersCount={selectedNumbers.length}
        savedGamesCount={savedGames.length}
        requiredNumbers={numberLimit}
        onConfirm={handleConfirm}
      />


      <ParticipantsSheet
        isOpen={isParticipantsModalOpen}
        onClose={closeParticipants}
        bolaoName={bolao?.nome ?? 'Bolão'}
        vagasPreenchidas={bolao?.vagasPreenchidas ?? 0}
        vagasTotal={bolao?.vagasTotal ?? 0}
        participants={participants}
        officialNumbers={rankingOfficialNumbers}
        isLoading={isParticipantsLoading}
        isError={isParticipantsError}
      />

      {/* Sheet / Modal de Pagamento de Cotas */}
      <PaymentModal
        isOpen={isPaymentSheetOpen}
        onClose={() => setIsPaymentSheetOpen(false)}
        bolaoName={bolao?.nome ?? 'Bolão indisponível'}
        totalGamesCount={totalGamesCount}
        totalPrice={totalPrice}
        allGames={allFinalGames}
        userBalance={balanceTotal}
        onPayWithBalance={processBalancePayment}
        onPayWithPix={handlePayWithPix}
        isProcessing={isProcessingPayment}
      />

      <DepositModal
        isOpen={isDepositModalOpen}
        onClose={() => setIsDepositModalOpen(false)}
        depositAmount={depositAmount}
        onDepositAmountChange={setDepositAmount}
        onQuickAdd={(value) => setDepositAmount(((Number.parseFloat(depositAmount) || 0) + value).toFixed(2))}
        onGeneratePix={generatePixPayment}
      />

      <PixPaymentSheet
        isOpen={isPixSheetOpen}
        onClose={() => setIsPixSheetOpen(false)}
        depositAmount={depositAmount}
        pixTimer={pixTimer}
        pixCode={pixCode}
      />

      <AuthModal isOpen={isAuthModalOpen} onClose={closeAuthModal} />
    </div>
  );
}
