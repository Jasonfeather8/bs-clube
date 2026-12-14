import { useEffect, useState, useMemo } from 'react';
import {
  useAdminMetrics,
  useAdminWithdrawals,
  useApproveWithdrawal,
  useRejectWithdrawal,
  useAdminUsers,
  useToggleUserStatus,
  useAdminCategories,
  useAdminDeletedPools,
  useSoftDeleteCompletedPool,
  usePurgeDeletedPools,
  useAdminResultDetails,
  useAdminPoolParticipants,
  useAdminUserDetails,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
  useToggleCategoryStatus,
  usePublishPoolRound,
  usePrizeSettings,
  useUpdatePrizeSettings,
} from '../../../hooks/useAdmin';
import { AdminCategory, AdminCategoryInput, AdminCategoryStatus, AdminDeletedPool, AdminRound, AdminUser, AdminWithdrawal, PrizeSettings, PublishRoundInput } from '../../../types';

export function useAdminDashboardState() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeView, setActiveView] = useState<'dashboard' | 'users' | 'categories'>('dashboard');
  const [withdrawalModal, setWithdrawalModal] = useState<AdminWithdrawal | null>(null);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isPrizeSettingsModalOpen, setIsPrizeSettingsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<AdminCategory | null>(null);
  const [publishRoundCategory, setPublishRoundCategory] = useState<AdminCategory | null>(null);
  const [correctionRound, setCorrectionRound] = useState<AdminRound | null>(null);
  const [readOnlyResultCategory, setReadOnlyResultCategory] = useState<AdminCategory | null>(null);
  const [poolDetailCategory, setPoolDetailCategory] = useState<AdminCategory | null>(null);
  const [userDetail, setUserDetail] = useState<AdminUser | null>(null);
  const [alertConfig, setAlertConfig] = useState<{ title: string; msg: string; icon: string } | null>(null);
  const [userSearchTerm, setUserSearchTerm] = useState('');
  const [userStatusFilter, setUserStatusFilter] = useState<'all' | 'active' | 'blocked'>('all');
  const [userPage, setUserPage] = useState(1);
  const [categoryStatusFilter, setCategoryStatusFilter] = useState<AdminCategoryStatus>('open');
  const [categoryMonthFilter, setCategoryMonthFilter] = useState('');
  const [categoryPage, setCategoryPage] = useState(1);

  const { data: metrics, isLoading: isMetricsLoading } = useAdminMetrics();
  const { data: withdrawals = [], isLoading: isWithdrawalsLoading } = useAdminWithdrawals();
  const { data: usersPage, isLoading: isUsersLoading } = useAdminUsers({ page: userPage, search: userSearchTerm, status: userStatusFilter });
  const users = usersPage?.items ?? [];
  const totalPages = usersPage?.totalPages ?? 1;
  const totalCount = usersPage?.totalCount ?? 0;
  const { data: categoriesPage, isLoading: isCategoriesLoading } = useAdminCategories({ page: categoryPage, status: categoryStatusFilter, month: categoryMonthFilter });
  const { data: deletedPools = [], isLoading: isDeletedPoolsLoading } = useAdminDeletedPools();
  const { data: resultDetails, isLoading: isResultDetailsLoading, error: resultDetailsError } = useAdminResultDetails(readOnlyResultCategory?.poolId);
  const { data: poolDetail, isLoading: isPoolDetailLoading, error: poolDetailError } = useAdminPoolParticipants(poolDetailCategory?.poolId);
  const { data: userDetails, isLoading: isUserDetailsLoading, error: userDetailsError } = useAdminUserDetails(userDetail?.id);
  const { data: prizeSettings } = usePrizeSettings();
  const categories = categoriesPage?.items ?? [];
  const categoryTotalPages = categoriesPage?.totalPages ?? 1;
  const categoryTotalCount = categoriesPage?.totalCount ?? 0;

  useEffect(() => {
    if (userPage > totalPages) setUserPage(totalPages);
  }, [totalPages, userPage]);

  useEffect(() => {
    if (categoryPage > categoryTotalPages) setCategoryPage(categoryTotalPages);
  }, [categoryPage, categoryTotalPages]);

  const approveWithdrawalMutation = useApproveWithdrawal();
  const rejectWithdrawalMutation = useRejectWithdrawal();
  const toggleUserStatusMutation = useToggleUserStatus();
  const createCategoryMutation = useCreateCategory();
  const updateCategoryMutation = useUpdateCategory();
  const deleteCategoryMutation = useDeleteCategory();
  const toggleCategoryStatusMutation = useToggleCategoryStatus();
  const publishPoolRoundMutation = usePublishPoolRound();
  const updatePrizeSettingsMutation = useUpdatePrizeSettings();
  const softDeleteCompletedPoolMutation = useSoftDeleteCompletedPool();
  const purgeDeletedPoolsMutation = usePurgeDeletedPools();
  const filteredUsers = users;

  const handleUserSearchChange = (term: string) => { setUserSearchTerm(term); setUserPage(1); };
  const handleUserStatusFilterChange = (status: 'all' | 'active' | 'blocked') => { setUserStatusFilter(status); setUserPage(1); };
  const handleCategoryStatusFilterChange = (status: AdminCategoryStatus) => { setCategoryStatusFilter(status); setCategoryPage(1); };
  const handleCategoryMonthFilterChange = (month: string) => { setCategoryMonthFilter(month); setCategoryPage(1); };
  const pendingWithdrawals = useMemo(() => withdrawals.filter((w) => w.status === 'pending'), [withdrawals]);

  const handleApproveWithdrawal = async (id: string) => {
    if (!withdrawalModal) return;
    try {
      await approveWithdrawalMutation.mutateAsync(id);
      setAlertConfig({ title: 'Saque Aprovado', msg: `O saque de R$ ${withdrawalModal.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} para ${withdrawalModal.user} foi confirmado e enviado via Pix.`, icon: 'fa-check-double text-emerald-400' });
      setWithdrawalModal(null);
    } catch (err: any) {
      setAlertConfig({ title: 'Erro no Processamento', msg: err?.message || 'Falha ao aprovar saque.', icon: 'fa-triangle-exclamation text-rose-400' });
    }
  };

  const handleRejectWithdrawal = async (id: string) => {
    if (!withdrawalModal) return;
    try {
      await rejectWithdrawalMutation.mutateAsync(id);
      setAlertConfig({ title: 'Saque Rejeitado', msg: `A solicitação de saque de ${withdrawalModal.user} foi cancelada.`, icon: 'fa-ban text-rose-400' });
      setWithdrawalModal(null);
    } catch (err: any) {
      setAlertConfig({ title: 'Erro', msg: err?.message || 'Falha ao rejeitar saque.', icon: 'fa-triangle-exclamation text-rose-400' });
    }
  };

  const handleToggleUser = async (id: number | string) => {
    try { await toggleUserStatusMutation.mutateAsync(id); } catch (err: any) { console.error('Erro ao alterar status:', err); }
  };

  const handleCreateCategory = async (data: AdminCategoryInput) => {
    try {
      await createCategoryMutation.mutateAsync(data);
      setIsCategoryModalOpen(false);
      setAlertConfig({ title: 'Bolão Salvo', msg: `O bolão "${data.name}" foi adicionado à vitrine com sucesso.`, icon: 'fa-check text-emerald-400' });
    } catch (err: any) {
      setAlertConfig({ title: 'Erro', msg: err?.message || 'Falha ao salvar bolão.', icon: 'fa-triangle-exclamation text-rose-400' });
    }
  };

  const handleUpdateCategory = async (data: AdminCategoryInput) => {
    if (!editingCategory) return;
    try {
      await updateCategoryMutation.mutateAsync({ id: editingCategory.id, data });
      setEditingCategory(null);
      setIsCategoryModalOpen(false);
      setAlertConfig({ title: 'Bolão Atualizado', msg: `O bolão "${data.name}" foi atualizado.`, icon: 'fa-check text-emerald-400' });
    } catch (err: any) {
      setAlertConfig({ title: 'Erro', msg: err?.message || 'Falha ao atualizar bolão.', icon: 'fa-triangle-exclamation text-rose-400' });
    }
  };

  const handleToggleCategoryStatus = async (category: AdminCategory) => {
    const isActive = category.poolStatus === 'inactive';
    try {
      await toggleCategoryStatusMutation.mutateAsync({ id: category.id, isActive });
      setAlertConfig(isActive
        ? { title: 'Bolão Reativado', msg: `O bolão "${category.name}" voltou a aparecer na vitrine.`, icon: 'fa-eye text-emerald-400' }
        : { title: 'Bolão Desativado', msg: `O bolão "${category.name}" foi retirado da vitrine e não aparece mais para os apostadores.`, icon: 'fa-eye-slash text-slate-300' });
    } catch (err: any) {
      setAlertConfig({ title: 'Erro', msg: err?.message || 'Falha ao alterar o status do bolão.', icon: 'fa-triangle-exclamation text-rose-400' });
    }
  };

  const handleDeleteCategory = async (category: AdminCategory) => {
    try {
      await deleteCategoryMutation.mutateAsync(category.id);
      setAlertConfig({ title: 'Bolão Excluído', msg: `O bolão "${category.name}" foi removido definitivamente.`, icon: 'fa-trash text-rose-400' });
    } catch (err: any) {
      setAlertConfig({ title: 'Erro ao Excluir', msg: err?.message || 'Falha ao excluir bolão.', icon: 'fa-triangle-exclamation text-rose-400' });
    }
  };

  const handleSoftDeleteCompletedPool = async (category: AdminCategory) => {
    if (!category.poolId) return;
    try {
      await softDeleteCompletedPoolMutation.mutateAsync(category.poolId);
      setAlertConfig({ title: 'Bolão enviado à lixeira', msg: `O bolão "${category.name}" saiu da vitrine. Os dados ficarão recuperáveis por 7 dias antes do expurgo definitivo.`, icon: 'fa-trash text-rose-400' });
    } catch (err: any) {
      setAlertConfig({ title: 'Erro ao excluir bolão', msg: err?.message || 'Não foi possível enviar o bolão à lixeira.', icon: 'fa-triangle-exclamation text-rose-400' });
    }
  };

  const handlePurgeDeletedPool = async (pool: AdminDeletedPool) => {
    try {
      const purgedCount = await purgeDeletedPoolsMutation.mutateAsync();
      setAlertConfig({ title: 'Expurgo concluído', msg: purgedCount > 0 ? `${purgedCount} bolão(ões) com carência encerrada foram apagados definitivamente.` : `O bolão "${pool.name}" ainda está na carência de 7 dias ou já foi expurgado.`, icon: 'fa-trash-can text-rose-400' });
    } catch (err: any) {
      setAlertConfig({ title: 'Erro no expurgo', msg: err?.message || 'Não foi possível excluir definitivamente os bolões liberados.', icon: 'fa-triangle-exclamation text-rose-400' });
    }
  };

  const handleUpdatePrizeSettings = async (settings: PrizeSettings) => {
    try {
      await updatePrizeSettingsMutation.mutateAsync(settings);
      setIsPrizeSettingsModalOpen(false);
      setAlertConfig({ title: 'Configuração Salva', msg: 'O padrão de rateio foi atualizado para novos bolões.', icon: 'fa-check text-emerald-400' });
    } catch (err: any) {
      setAlertConfig({ title: 'Erro', msg: err?.message || 'Falha ao salvar configuração.', icon: 'fa-triangle-exclamation text-rose-400' });
    }
  };

  const handlePublishRound = async (data: PublishRoundInput) => {
    try {
      const outcome = await publishPoolRoundMutation.mutateAsync(data);
      setPublishRoundCategory(null);
      setCorrectionRound(null);
      setAlertConfig(
        outcome.settled
          ? { title: 'Bolão Apurado', msg: outcome.message, icon: 'fa-trophy text-amber-400' }
          : { title: 'Rodada Publicada', msg: outcome.message, icon: 'fa-bullhorn text-emerald-400' },
      );
    } catch (err: any) {
      setAlertConfig({ title: 'Erro ao publicar rodada', msg: err?.message || 'Falha ao publicar a rodada.', icon: 'fa-triangle-exclamation text-rose-400' });
    }
  };

  return {
    isSidebarOpen, setIsSidebarOpen, isSidebarCollapsed, setIsSidebarCollapsed, activeView, setActiveView,
    withdrawalModal, setWithdrawalModal, isCategoryModalOpen, setIsCategoryModalOpen, isPrizeSettingsModalOpen, setIsPrizeSettingsModalOpen, editingCategory, setEditingCategory,
    publishRoundCategory, setPublishRoundCategory, correctionRound, setCorrectionRound, readOnlyResultCategory, setReadOnlyResultCategory, resultDetails, isResultDetailsLoading, resultDetailsError, alertConfig, setAlertConfig, prizeSettings, userSearchTerm, setUserSearchTerm: handleUserSearchChange,
    poolDetailCategory, setPoolDetailCategory, poolDetail, isPoolDetailLoading, poolDetailError,
    userDetail, setUserDetail, userDetails, isUserDetailsLoading, userDetailsError, isTogglingUserStatus: toggleUserStatusMutation.isPending,
    userStatusFilter, setUserStatusFilter: handleUserStatusFilterChange, page: userPage, totalPages, totalCount, setPage: setUserPage,
    categoryStatusFilter, setCategoryStatusFilter: handleCategoryStatusFilterChange, categoryMonthFilter, setCategoryMonthFilter: handleCategoryMonthFilterChange, categoryPage, categoryTotalPages, categoryTotalCount, setCategoryPage,
    metrics, isMetricsLoading, withdrawals, pendingWithdrawals, isWithdrawalsLoading, users, filteredUsers, isUsersLoading,
    categories, isCategoriesLoading, deletedPools, isDeletedPoolsLoading, isProcessingWithdrawal: approveWithdrawalMutation.isPending || rejectWithdrawalMutation.isPending,
    isCreatingCategory: createCategoryMutation.isPending || updateCategoryMutation.isPending,
    isDeletingCategory: deleteCategoryMutation.isPending,
    isTogglingCategoryStatus: toggleCategoryStatusMutation.isPending,
    isUpdatingPrizeSettings: updatePrizeSettingsMutation.isPending,
    isPublishingRound: publishPoolRoundMutation.isPending,
    isDeletingPool: softDeleteCompletedPoolMutation.isPending,
    isPurgingDeletedPools: purgeDeletedPoolsMutation.isPending,
    handleApproveWithdrawal, handleRejectWithdrawal, handleToggleUser, handleCreateCategory, handleUpdateCategory, handleToggleCategoryStatus, handleDeleteCategory, handleSoftDeleteCompletedPool, handlePurgeDeletedPool, handleUpdatePrizeSettings, handlePublishRound,
  };
}
