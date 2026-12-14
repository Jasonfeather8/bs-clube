import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import { adminService } from '../services/adminService';
import { RESULTS_GAMES_QUERY_KEY, RANKING_GAMES_QUERY_KEY } from './useGames';
import { RANKINGS_QUERY_KEY } from './useRankings';
import { POOL_RESULT_QUERY_KEY } from './usePoolResult';
import { WALLET_BALANCE_KEY } from './useWallet';
import { PRIZE_AWARDS_QUERY_KEY } from './usePrizeAwards';
import { OWN_BETS_KEY } from './useBets';
import { AdminCategoryInput, AdminCategoryStatus, AdminDeletedPool, AdminUserStatus, PrizeSettings, PublishRoundInput } from '../types';

export const ADMIN_METRICS_KEY = ['admin', 'metrics'];
export const ADMIN_WITHDRAWALS_KEY = ['admin', 'withdrawals'];
export const ADMIN_USERS_KEY = ['admin', 'users'];
export const ADMIN_CATEGORIES_KEY = ['admin', 'categories'];
export const ADMIN_DELETED_POOLS_KEY = ['admin', 'deleted-pools'];
export const ADMIN_RESULT_DETAILS_KEY = ['admin', 'result-details'];
export const ADMIN_POOL_PARTICIPANTS_KEY = ['admin', 'pool-participants'];
export const ADMIN_USER_DETAILS_KEY = ['admin', 'user-details'];
export const ADMIN_PRIZE_SETTINGS_KEY = ['admin', 'prize-settings'];

export function usePrizeSettings() {
  const { user, role } = useAuth();
  return useQuery({
    queryKey: ADMIN_PRIZE_SETTINGS_KEY,
    queryFn: () => adminService.getPrizeSettings(),
    enabled: Boolean(user) && role === 'admin',
    staleTime: 1000 * 60 * 5,
  });
}

export function useUpdatePrizeSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (settings: PrizeSettings) => adminService.updatePrizeSettings(settings),
    onSuccess: (settings) => {
      queryClient.setQueryData(ADMIN_PRIZE_SETTINGS_KEY, settings);
      queryClient.invalidateQueries({ queryKey: ADMIN_CATEGORIES_KEY });
    },
  });
}

export function useAdminMetrics() {
  const { user, role } = useAuth();
  return useQuery({
    queryKey: ADMIN_METRICS_KEY,
    queryFn: () => adminService.getMetrics(),
    enabled: Boolean(user) && role === 'admin',
    staleTime: 1000 * 30,
  });
}

export function useAdminWithdrawals() {
  const { user, role } = useAuth();
  return useQuery({
    queryKey: ADMIN_WITHDRAWALS_KEY,
    queryFn: () => adminService.getWithdrawals(),
    enabled: Boolean(user) && role === 'admin',
    staleTime: 1000 * 30,
  });
}

export function useApproveWithdrawal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => adminService.approveWithdrawal(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_WITHDRAWALS_KEY });
      queryClient.invalidateQueries({ queryKey: ADMIN_METRICS_KEY });
    },
  });
}

export function useRejectWithdrawal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => adminService.rejectWithdrawal(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_WITHDRAWALS_KEY });
    },
  });
}

export function useAdminUsers({
  page,
  search,
  status,
}: {
  page: number;
  search: string;
  status: AdminUserStatus;
}) {
  const { user, role } = useAuth();
  const pageSize = 10;
  return useQuery({
    queryKey: [...ADMIN_USERS_KEY, { page, search, status }],
    queryFn: () => adminService.getUsers({ page, pageSize, search, status }),
    enabled: Boolean(user) && role === 'admin',
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 30,
  });
}

export function useToggleUserStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => adminService.toggleUserStatus(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_USERS_KEY });
      queryClient.invalidateQueries({ queryKey: ADMIN_METRICS_KEY });
      queryClient.invalidateQueries({ queryKey: ADMIN_USER_DETAILS_KEY });
    },
  });
}

export function useAdminCategories({ page, status, month }: { page: number; status: AdminCategoryStatus; month: string }) {
  const { user, role } = useAuth();
  const pageSize = 10;
  return useQuery({
    queryKey: [...ADMIN_CATEGORIES_KEY, { page, status, month }],
    queryFn: () => adminService.getCategories({ page, pageSize, status, month }),
    enabled: Boolean(user) && role === 'admin',
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 30,
  });
}

export function useAdminDeletedPools() {
  const { user, role } = useAuth();
  return useQuery({
    queryKey: ADMIN_DELETED_POOLS_KEY,
    queryFn: () => adminService.getDeletedPools(),
    enabled: Boolean(user) && role === 'admin',
    staleTime: 1000 * 30,
  });
}

function invalidateDeletedPoolViews(queryClient: ReturnType<typeof useQueryClient>) {
  [
    ADMIN_CATEGORIES_KEY,
    ADMIN_DELETED_POOLS_KEY,
    ADMIN_METRICS_KEY,
    ['games'],
    RESULTS_GAMES_QUERY_KEY,
    RANKING_GAMES_QUERY_KEY,
    RANKINGS_QUERY_KEY,
    POOL_RESULT_QUERY_KEY,
    OWN_BETS_KEY,
    ADMIN_USER_DETAILS_KEY,
  ].forEach((queryKey) => queryClient.invalidateQueries({ queryKey }));
}

export function useSoftDeleteCompletedPool() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (poolId: string) => adminService.softDeleteCompletedPool(poolId),
    onSuccess: () => invalidateDeletedPoolViews(queryClient),
  });
}

export function usePurgeDeletedPools() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => adminService.purgeDeletedPools(),
    onSuccess: () => invalidateDeletedPoolViews(queryClient),
  });
}

export function useAdminResultDetails(poolId?: string) {
  const { user, role } = useAuth();
  return useQuery({
    queryKey: [...ADMIN_RESULT_DETAILS_KEY, poolId ?? null],
    queryFn: () => adminService.getAdminResultDetails(poolId as string),
    enabled: Boolean(user) && role === 'admin' && Boolean(poolId),
    staleTime: 1000 * 30,
  });
}

export function useAdminPoolParticipants(poolId?: string) {
  const { user, role } = useAuth();
  return useQuery({
    queryKey: [...ADMIN_POOL_PARTICIPANTS_KEY, poolId ?? null],
    queryFn: () => adminService.getPoolParticipants(poolId as string),
    enabled: Boolean(user) && role === 'admin' && Boolean(poolId),
    staleTime: 1000 * 30,
  });
}

export function useAdminUserDetails(userId?: number | string) {
  const { user, role } = useAuth();
  const id = userId != null ? String(userId) : undefined;
  return useQuery({
    queryKey: [...ADMIN_USER_DETAILS_KEY, id ?? null],
    queryFn: () => adminService.getUserDetails(id as string),
    enabled: Boolean(user) && role === 'admin' && Boolean(id),
    staleTime: 1000 * 30,
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: AdminCategoryInput) => adminService.createCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_CATEGORIES_KEY });
      queryClient.invalidateQueries({ queryKey: ['games'] });
      queryClient.invalidateQueries({ queryKey: RESULTS_GAMES_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['draws'] });
    },
  });
}

export function useUpdateCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number | string; data: AdminCategoryInput }) =>
      adminService.updateCategory(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_CATEGORIES_KEY });
      queryClient.invalidateQueries({ queryKey: ['games'] });
      queryClient.invalidateQueries({ queryKey: RESULTS_GAMES_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['draws'] });
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => adminService.deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_CATEGORIES_KEY });
      queryClient.invalidateQueries({ queryKey: ADMIN_METRICS_KEY });
      queryClient.invalidateQueries({ queryKey: ['games'] });
      queryClient.invalidateQueries({ queryKey: RESULTS_GAMES_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['draws'] });
    },
  });
}

export function useToggleCategoryStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isActive }: { id: number | string; isActive: boolean }) =>
      adminService.setCategoryActive(id, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_CATEGORIES_KEY });
      queryClient.invalidateQueries({ queryKey: ADMIN_METRICS_KEY });
      queryClient.invalidateQueries({ queryKey: ['games'] });
      queryClient.invalidateQueries({ queryKey: RESULTS_GAMES_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['draws'] });
    },
  });
}

export function usePublishPoolRound() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: PublishRoundInput) => adminService.publishPoolRound(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_CATEGORIES_KEY });
      queryClient.invalidateQueries({ queryKey: ADMIN_RESULT_DETAILS_KEY });
      queryClient.invalidateQueries({ queryKey: ADMIN_METRICS_KEY });
      queryClient.invalidateQueries({ queryKey: ['games'] });
      queryClient.invalidateQueries({ queryKey: RESULTS_GAMES_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['draws'] });
      queryClient.invalidateQueries({ queryKey: RANKINGS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: WALLET_BALANCE_KEY });
      queryClient.invalidateQueries({ queryKey: ['wallet', 'transactions'] });
      queryClient.invalidateQueries({ queryKey: PRIZE_AWARDS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: OWN_BETS_KEY });
      queryClient.invalidateQueries({ queryKey: ADMIN_USER_DETAILS_KEY });
      queryClient.invalidateQueries({ queryKey: ADMIN_POOL_PARTICIPANTS_KEY });
    },
  });
}
