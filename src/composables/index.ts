/**
 * Composable exports
 * Centralized export for all composables following DRY principle
 */

export { useAuth } from './useAuth'
export { useForm } from './useForm'
export { usePagination } from './usePagination'
export { useDelete } from './useDelete'
export { useFetchById } from './useFetchById'
export { useDetailView } from './useDetailView'
export { useEntityList } from './useEntityList'
export { useAsyncOperation } from './useAsyncOperation'
export { useConfirmDialog } from './useConfirmDialog'
export { useFormat } from './useFormat'
export { useSEO } from './useSEO'
export { useAdvancedFilter } from './useAdvancedFilter'
export type { FilterOption, FilterPreset, AdvancedFilterConfig } from './useAdvancedFilter'
export { useImportData } from './useImportData'
export type { ImportOptions, ImportResult } from './useImportData'
export { useFileUpload } from './useFileUpload'
export type { UploadOptions, UploadResult } from './useFileUpload'
export { useDashboardFilters } from './useDashboardFilters'
export type { DashboardFilterOptions } from './useDashboardFilters'
export { useBulkActions } from './useBulkActions'
export type { BulkActionOptions } from './useBulkActions'
export { useTrialExpiration } from './useTrialExpiration'
export type { TrialInfo } from './useTrialExpiration'
export { usePaymentFailure } from './usePaymentFailure'
export type { PaymentFailureInfo } from './usePaymentFailure'
export { useNotifications } from './useNotifications'
export type { Notification } from './useNotifications'
export { useDataDuplication } from './useDataDuplication'
export type { DuplicateOptions } from './useDataDuplication'
export { useDataArchiving } from './useDataArchiving'
export type { ArchiveOptions, ArchiveResult } from './useDataArchiving'
export { useApprovalWorkflow } from './useApprovalWorkflow'
export type {
  ApprovalStatus,
  ApprovalEntityType,
  ApprovalRequest,
  ApprovalWorkflowConfig,
} from './useApprovalWorkflow'
export { useAutomatedReminders } from './useAutomatedReminders'
export type {
  ReminderType,
  ReminderChannel,
  ReminderRule,
  Reminder,
} from './useAutomatedReminders'
export { useScheduledReports } from './useScheduledReports'

