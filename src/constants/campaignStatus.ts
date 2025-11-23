import { CampaignStatus } from '@/interfaces/campaign';

export const STATUS_OPTIONS: { value: CampaignStatus; label: string }[] = [
  { value: 'PENDING', label: 'در انتظار' },
  { value: 'CHECK', label: 'بررسی' },
  { value: 'CHECKPAUSED', label: 'بررسی متوقف' },
  { value: 'ACTIVE', label: 'فعال' },
  { value: 'PAUSED', label: 'متوقف شده' },
  { value: 'CANCELLED', label: 'لغو شده' },
  { value: 'COMPLETED', label: 'تکمیل شده' },
];

export const STATUS_COLORS: Record<CampaignStatus, 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'> = {
  PENDING: 'warning',
  CHECK: 'info',
  CHECKPAUSED: 'warning',
  ACTIVE: 'success',
  PAUSED: 'default',
  CANCELLED: 'error',
  COMPLETED: 'success',
};

/**
 * Status transitions map
 * Defines which status transitions are allowed from each status
 * Key: current status, Value: array of allowed target statuses
 * Based on backend state machine rules
 */
export const STATUS_TRANSITIONS: Record<CampaignStatus, CampaignStatus[]> = {
  PENDING: ['CHECK', 'CHECKPAUSED', 'CANCELLED'],
  CHECK: ['PENDING', 'CHECKPAUSED', 'CANCELLED'],
  CHECKPAUSED: ['PENDING', 'CHECK', 'CANCELLED'],
  ACTIVE: ['PAUSED', 'COMPLETED', 'CANCELLED'],
  PAUSED: ['ACTIVE', 'CANCELLED'],
  CANCELLED: [], // Final state - no transitions allowed
  COMPLETED: [], // Final state - no transitions allowed
};

/**
 * Get status label by status value
 */
export const getStatusLabel = (status: CampaignStatus): string => {
  return STATUS_OPTIONS.find(s => s.value === status)?.label || status;
};

/**
 * Get valid status transitions for a given status
 * @param currentStatus - The current status
 * @returns Array of statuses that can be transitioned to from the current status
 */
export const getValidStatusTransitions = (currentStatus: CampaignStatus): CampaignStatus[] => {
  return STATUS_TRANSITIONS[currentStatus] || [];
};

/**
 * Check if a status transition is valid
 * @param currentStatus - The current status
 * @param newStatus - The target status
 * @returns True if the transition is valid, false otherwise
 */
export const isValidStatusTransition = (
  currentStatus: CampaignStatus,
  newStatus: CampaignStatus
): boolean => {
  const validTransitions = getValidStatusTransitions(currentStatus);
  return validTransitions.includes(newStatus);
};

