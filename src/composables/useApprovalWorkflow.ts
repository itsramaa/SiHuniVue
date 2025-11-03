import { ref, computed } from 'vue'
import { toast } from '@/components/ui/toast'
import type { ApiResponse } from '@/types'

export type ApprovalStatus = 'pending' | 'approved' | 'rejected'
export type ApprovalEntityType = 'contract' | 'payment' | 'document'

export interface ApprovalRequest {
  id: string
  entityType: ApprovalEntityType
  entityId: string
  requestedBy: string
  requestedAt: Date
  status: ApprovalStatus
  comments?: string
  approvedBy?: string
  approvedAt?: Date
  rejectedBy?: string
  rejectedAt?: Date
  rejectionReason?: string
}

export interface ApprovalWorkflowConfig {
  requireApproval: boolean
  approvers: string[]
  autoApprove?: boolean
  autoApproveThreshold?: number
}

/**
 * Composable for handling approval workflows
 * Supports contract, payment, and document approvals
 */
export function useApprovalWorkflow(entityType: ApprovalEntityType) {
  const approvals = ref<ApprovalRequest[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const pendingApprovals = computed(() =>
    approvals.value.filter((a) => a.status === 'pending' && a.entityType === entityType)
  )

  const approvedCount = computed(() =>
    approvals.value.filter((a) => a.status === 'approved' && a.entityType === entityType).length
  )

  const rejectedCount = computed(() =>
    approvals.value.filter((a) => a.status === 'rejected' && a.entityType === entityType).length
  )

  /**
   * Request approval for an entity
   */
  const requestApproval = async (
    entityId: string,
    comments?: string,
  ): Promise<ApprovalRequest | null> => {
    try {
      isLoading.value = true
      error.value = null

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      const approval: ApprovalRequest = {
        id: `approval_${Date.now()}`,
        entityType,
        entityId,
        requestedBy: 'current_user', // In production, get from auth store
        requestedAt: new Date(),
        status: 'pending',
        comments,
      }

      approvals.value.push(approval)

      toast({
        title: 'Success',
        description: 'Permintaan persetujuan berhasil dibuat',
      })

      return approval
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Gagal membuat permintaan persetujuan'
      error.value = errorMsg
      toast({
        title: 'Error',
        description: errorMsg,
        variant: 'destructive',
      })
      return null
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Approve an approval request
   */
  const approve = async (
    approvalId: string,
    comments?: string,
  ): Promise<boolean> => {
    try {
      isLoading.value = true
      error.value = null

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      const approval = approvals.value.find((a) => a.id === approvalId)
      if (approval) {
        approval.status = 'approved'
        approval.approvedBy = 'current_user' // In production, get from auth store
        approval.approvedAt = new Date()
        approval.comments = comments || approval.comments
      }

      toast({
        title: 'Success',
        description: 'Persetujuan berhasil diberikan',
      })

      return true
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Gagal menyetujui'
      error.value = errorMsg
      toast({
        title: 'Error',
        description: errorMsg,
        variant: 'destructive',
      })
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Reject an approval request
   */
  const reject = async (
    approvalId: string,
    reason: string,
  ): Promise<boolean> => {
    try {
      isLoading.value = true
      error.value = null

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      const approval = approvals.value.find((a) => a.id === approvalId)
      if (approval) {
        approval.status = 'rejected'
        approval.rejectedBy = 'current_user' // In production, get from auth store
        approval.rejectedAt = new Date()
        approval.rejectionReason = reason
      }

      toast({
        title: 'Success',
        description: 'Permintaan ditolak',
      })

      return true
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Gagal menolak'
      error.value = errorMsg
      toast({
        title: 'Error',
        description: errorMsg,
        variant: 'destructive',
      })
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Get approval status for an entity
   */
  const getEntityApproval = (entityId: string): ApprovalRequest | undefined => {
    return approvals.value.find(
      (a) => a.entityId === entityId && a.entityType === entityType,
    )
  }

  /**
   * Check if entity requires approval
   */
  const requiresApproval = (entityId: string): boolean => {
    const approval = getEntityApproval(entityId)
    return !approval || approval.status === 'pending'
  }

  /**
   * Check if entity is approved
   */
  const isApproved = (entityId: string): boolean => {
    const approval = getEntityApproval(entityId)
    return approval?.status === 'approved' ?? false
  }

  /**
   * Fetch approvals for an entity type
   */
  const fetchApprovals = async (): Promise<void> => {
    try {
      isLoading.value = true
      error.value = null

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      // In production, fetch from API:
      // const response = await ApprovalService.getApprovalsByType(entityType)
      // approvals.value = response?.data || []
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal memuat approvals'
    } finally {
      isLoading.value = false
    }
  }

  return {
    approvals,
    pendingApprovals,
    approvedCount,
    rejectedCount,
    isLoading,
    error,
    requestApproval,
    approve,
    reject,
    getEntityApproval,
    requiresApproval,
    isApproved,
    fetchApprovals,
  }
}

