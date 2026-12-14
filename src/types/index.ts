export interface Game {
  id: string;
  nome: string;
  buyIn: number;
  premio: number;
  velocidade: string;
  tipo: string;
  estado: 'Aberto' | 'Reg. Tardio' | 'Em Andamento' | 'Encerrado' | 'Concluído';
  inscritosAtuais: number;
  inscritosMax: number;
  categoria?: string;
  concursoRef?: string;
  dataEncerramento?: string;
  minNumbers?: number;
  maxNumbers?: number;
  totalLotteryNumbers?: number;
  quotaId?: string;
  isUnavailable?: boolean;
  createdAt?: string;
  /** Rodadas já publicadas no bolão. */
  currentRound: number;
  /** Teto de rodadas do bolão. */
  maxRounds: number;
}

// Alias for backward compatibility if needed
export type GameLobbyItem = Game;

export interface OfficialDraw {
  id: string;
  concurso: string;
  data: string;
  local: string;
  dezenas: number[];
  acumulado?: boolean;
  premioEstimado?: number;
}

export interface RankingParticipant {
  id: number | string;
  gameId: string;
  name: string;
  initials: string;
  isMe?: boolean;
  /** Acertos acumulados por dezenas distintas, de 0 até `goal`. */
  hits: number;
  /** Meta de acertos do bolão (6). */
  goal: number;
  /** Rodadas já publicadas no bolão. */
  roundsPublished: number;
  numbers: number[];
  prizeAmount: number;
  /** União das dezenas distintas já sorteadas em todas as rodadas. */
  officialNumbers: number[];
}

export interface UserTransaction {
  id: string;
  type: 'deposit' | 'prize' | 'bet' | 'withdraw';
  title: string;
  date: string;
  value: number;
  status: 'pending' | 'success' | 'failed' | string;
  pixKey?: string;
  pixKeyType?: string;
}

export interface WalletBalance {
  total: number;
  withdrawable: number;
  bonus: number;
}

export interface DepositCreationResult {
  balance: WalletBalance;
  transaction: UserTransaction;
  pixCode?: string;
  qrCodeBase64?: string;
  paymentId: string;
  expiresAt: string;
}

export interface DepositStatus {
  id: string;
  status: 'pending' | 'confirmed' | 'canceled' | 'failed';
  paidAt: string | null;
}

export interface BolaoDetails {
  id: string;
  nome: string;
  lottery: string;
  concurso: string;
  concursoRef: string;
  mesaName: string;
  dataSorteio: string;
  horarioSorteio: string;
  cotaPrice: number;
  vagasPreenchidas: number;
  vagasTotal: number;
  estado: 'Aberta' | 'Encerrada' | 'Em Andamento';
  minNumbers: number;
  maxNumbers: number;
  totalLotteryNumbers: number; // 60 for Mega-Sena
  descricao: string;
}

export interface UserBet {
  id: string;
  bolaoId: string;
  numbers: number[];
  createdAt: string;
  cotaPrice: number;
}

export interface OwnBetRound {
  roundNumber: number;
  concurso: string;
  drawDate: string;
  numbers: number[];
  /** Acertos desta cota apenas nesta rodada. */
  hits: number;
}

export interface OwnBet {
  betId: string;
  poolId: string;
  poolName: string;
  contest: string;
  drawDate: string;
  numbers: number[];
  cotaPrice: number;
  createdAt: string;
  poolStatus: string;
  isPublished: boolean;
  /** União das dezenas distintas já sorteadas em todas as rodadas. */
  officialNumbers: number[];
  /** Acertos acumulados por dezenas distintas, de 0 até `goal`. */
  hits: number;
  /** Meta de acertos do bolão (6). */
  goal: number;
  /** Rodadas já publicadas no bolão. */
  roundsPublished: number;
  currentRound: number;
  maxRounds: number;
  /** Histórico de rodadas publicadas, com o desempenho desta cota em cada uma. */
  rounds: OwnBetRound[];
  prizeAmount: number;
}

export interface PoolRound {
  id: string;
  roundNumber: number;
  concurso: string;
  data: string;
  local: string;
  dezenas: number[];
  publishedAt: string;
}

export interface PoolResultWinner {
  name: string;
  numbers: number[];
  hits: number;
  amount: number;
}

export interface PoolResult {
  poolId: string;
  poolName: string;
  status: string;
  currentRound: number;
  maxRounds: number;
  settledAt: string | null;
  contest: string;
  drawDate: string;
  participants: number;
  totalSlots: number;
  prizeTotal: number;
  winnerCount: number;
  winners: PoolResultWinner[];
}

export interface AdminDeletedPool {
  id: string;
  name: string;
  deletedAt: string;
  settledAt: string | null;
  daysUntilPurge: number;
}

export type PixKeyType = 'cpf' | 'email' | 'phone' | 'random';

export interface UserProfile {
  id: string;
  fullName: string | null;
  phone: string | null;
  cpf: string | null;
  avatarUrl: string | null;
  pixKeyType: PixKeyType | null;
  pixKey: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProfileUpdate {
  fullName: string;
  phone: string;
  avatarUrl: string | null;
  pixKeyType?: PixKeyType | null;
  pixKey?: string | null;
}

export type WalletTransactionFilter = 'all' | 'deposit' | 'prize' | 'bet' | 'withdraw';

export interface WalletActivityPage {
  items: UserTransaction[];
  totalCount: number;
  page: number;
  pageSize: number;
}

export interface AdminWithdrawal {
  id: string;
  user: string;
  amount: number;
  date: string;
  pixKey: string;
  pixType: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface AdminUser {
  id: number | string;
  name: string;
  phone: string;
  balance: number;
  bonus: number;
  active: boolean;
  createdAt?: string;
}

export type AdminUserStatus = 'all' | 'active' | 'blocked';

export interface AdminUsersQuery {
  page: number;
  pageSize: number;
  search: string;
  status: AdminUserStatus;
}

export interface AdminUsersPage {
  items: AdminUser[];
  totalCount: number;
  totalPages: number;
  page: number;
  pageSize: number;
}

export interface PrizeSettings {
  housePercentage: number;
  winnerPercentage: number;
}

export interface Quota {
  id: string;
  name: string;
  amount: number;
  isActive: boolean;
  createdAt?: string;
}

export interface QuotaInput {
  name: string;
  amount: number;
}

export type AdminCategoryStatus = 'open' | 'late_registration' | 'closed' | 'completed' | 'inactive';

export interface AdminCategory {
  id: number | string;
  poolId?: string;
  quotaId?: string;
  name: string;
  concurso?: string;
  cota: number;
  vagas: number;
  filled: number;
  drawDate: string;
  minNumbers?: number;
  maxNumbers?: number;
  numbers?: number[];
  housePercentage: number;
  winnerPercentage: number;
  currentRound: number;
  maxRounds: number;
  settledAt?: string;
  poolStatus: AdminCategoryStatus;
  status: 'em_andamento' | 'finalizado' | 'concluido' | 'inativo';
}

export interface AdminCategoriesQuery {
  page: number;
  pageSize: number;
  status: AdminCategoryStatus;
  month: string;
}

export interface AdminCategoriesPage {
  items: AdminCategory[];
  totalCount: number;
  totalPages: number;
  page: number;
  pageSize: number;
}

export interface AdminCategoryInput {
  name: string;
  quotaId: string;
  vagas: number;
  drawDate: string;
  numbersPerBet: number;
  housePercentage: number;
  winnerPercentage: number;
}

export interface AdminRound {
  id: string;
  drawId: string;
  roundNumber: number;
  contest: string;
  drawDate: string;
  numbers: number[];
  isPublished: boolean;
  publishedAt: string;
}

export interface PublishRoundInput {
  poolId: string;
  concurso: string;
  drawDate: string;
  dezenas: number[];
  /** Presente quando a chamada é uma correção de rodada existente. */
  roundId?: string;
}

export interface PublishRoundOutcome {
  settled: boolean;
  message: string;
  roundNumber: number;
  maxRounds: number;
  maxHits: number;
  winnerCount: number;
  gross: number;
  house: number;
  winners: number;
  category: AdminCategory;
}

export interface AdminResultDetail {
  pool: {
    id: string;
    name: string;
    buyIn: number;
    filledSlots: number;
    totalSlots: number;
    housePercentage: number;
    winnerPercentage: number;
    status: string;
    createdAt?: string;
    currentRound: number;
    maxRounds: number;
    settledAt?: string;
  };
  rounds: AdminRound[];
  draw: {
    id: string;
    contest: string;
    drawDate: string;
    numbers: number[];
  };
  settlement: {
    id: string;
    grossAmount: number;
    houseAmount: number;
    winnersAmount: number;
    winnerCount: number;
    status: string;
    createdAt?: string;
  };
  participantsCount: number;
  betsCount: number;
  winners: AdminResultWinner[];
}

export interface AdminResultWinner {
  awardId: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  pixKeyType: string;
  pixKey: string;
  hits: number;
  amount: number;
  numbers: number[];
  playedAt: string;
  awardedAt: string;
}

export interface AdminPoolParticipant {
  betId: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  numbers: number[];
  cotaPrice: number;
  createdAt: string;
  hits: number;
  prizeAmount: number;
}

export interface AdminPoolDetail {
  pool: {
    id: string;
    name: string;
    categoryName: string;
    buyIn: number;
    filledSlots: number;
    totalSlots: number;
    prizeEstimate: number;
    housePercentage: number;
    winnerPercentage: number;
    status: string;
    createdAt?: string;
    currentRound: number;
    maxRounds: number;
    settledAt?: string;
  };
  rounds: AdminRound[];
  draw: {
    id: string;
    contest: string;
    drawDate: string;
    numbers: number[];
    isPublished: boolean;
  } | null;
  settlement: {
    id: string;
    grossAmount: number;
    houseAmount: number;
    winnersAmount: number;
    winnerCount: number;
    status: string;
    createdAt?: string;
  } | null;
  totals: {
    participantsCount: number;
    betsCount: number;
    grossAmount: number;
  };
  participants: AdminPoolParticipant[];
}

export interface AdminUserDetailProfile {
  id: string;
  fullName: string | null;
  email: string;
  phone: string | null;
  cpf: string | null;
  pixKeyType: string | null;
  pixKey: string | null;
  avatarUrl: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface AdminUserDetailWallet {
  total: number;
  withdrawable: number;
  bonus: number;
  createdAt?: string;
}

export interface AdminUserDetailStats {
  betsCount: number;
  totalWagered: number;
  prizesCount: number;
  prizesAmount: number;
  withdrawalsCount: number;
  withdrawalsPaid: number;
  depositsTotal: number;
}

export interface AdminUserBet {
  betId: string;
  poolId: string;
  poolName: string;
  contest: string;
  drawDate: string;
  numbers: number[];
  cotaPrice: number;
  createdAt: string;
  /** Acertos acumulados por dezenas distintas, de 0 até `goal`. */
  hits: number;
  /** Meta de acertos do bolão (6). */
  goal: number;
  /** Rodadas já publicadas no bolão. */
  roundsPublished: number;
  prizeAmount: number;
  poolStatus: string;
}

export interface AdminUserPrize {
  awardId: string;
  poolName: string;
  hits: number;
  amount: number;
  createdAt: string;
}

export interface AdminUserWithdrawal {
  id: string;
  amount: number;
  pixKeyType: string;
  pixKey: string;
  status: string;
  createdAt: string;
  reviewedAt: string | null;
}

export interface AdminUserTransaction {
  id: string;
  entryType: string;
  amount: number;
  status: string;
  createdAt: string;
  title: string;
}

export interface AdminUserDetail {
  profile: AdminUserDetailProfile;
  wallet: AdminUserDetailWallet;
  stats: AdminUserDetailStats;
  bets: AdminUserBet[];
  prizes: AdminUserPrize[];
  withdrawals: AdminUserWithdrawal[];
  transactions: AdminUserTransaction[];
}

export interface PrizeAward {
  id: string;
  poolId: string;
  purchasedBetId: string;
  hits: number;
  amount: number;
  createdAt: string;
}

export interface AdminFinancialMetrics {
  totalArrecadado: number;
  lucroRetido: number;
  lucroPercent: number;
  premiosPagos: number;
  premiosPercent: number;
  apostadoresAtivos: number;
}

export interface TestEmailInput {
  to: string;
  subject: string;
  message: string;
}

export interface TestEmailResult {
  id: string;
  to: string;
}
