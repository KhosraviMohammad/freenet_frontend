import { MissionStatus } from '@/interfaces/mission';

export const STATUS_OPTIONS: { value: MissionStatus; label: string }[] = [
  { value: 'PENDING', label: 'در انتظار' },
  { value: 'CHECKING', label: 'در حال بررسی' },
  { value: 'CHECKING_PAUSED', label: 'در حال بررسی متوقف شده' },
  { value: 'CHECKED', label: 'بررسی شده' },
  { value: 'PAUSED', label: 'متوقف شده' },
  { value: 'COMPLETED', label: 'تکمیل شده' },
  { value: 'CANCELLED', label: 'لغو شده' },
];

export const STATUS_COLORS: Record<MissionStatus, 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'> = {
  PENDING: 'warning',
  CHECKING: 'info',
  CHECKING_PAUSED: 'warning',
  CHECKED: 'info',
  PAUSED: 'default',
  COMPLETED: 'success',
  CANCELLED: 'error',
};

/**
 * Status transitions map
 * Defines which status transitions are allowed from each status
 * Key: current status, Value: array of allowed target statuses
 */
export const STATUS_TRANSITIONS: Record<MissionStatus, MissionStatus[]> = {
  PENDING: ['CHECKING', 'CHECKING_PAUSED', 'CANCELLED'],
  CHECKING: ['CHECKING_PAUSED', 'PENDING', 'CHECKED', 'CANCELLED'],
  CHECKING_PAUSED: ['CHECKING', 'CANCELLED', 'PENDING'],
  CHECKED: ['PAUSED', 'CANCELLED', 'COMPLETED'],
  PAUSED: ['CHECKED', 'CANCELLED', 'COMPLETED'],
  COMPLETED: [], // Final state - no transitions allowed
  CANCELLED: [], // Final state - no transitions allowed
};

/**
 * Get status label by status value
 */
export const getStatusLabel = (status: MissionStatus): string => {
  return STATUS_OPTIONS.find(s => s.value === status)?.label || status;
};

/**
 * Get valid status transitions for a given status
 * @param currentStatus - The current status
 * @returns Array of statuses that can be transitioned to from the current status
 */
export const getValidStatusTransitions = (currentStatus: MissionStatus): MissionStatus[] => {
  return STATUS_TRANSITIONS[currentStatus] || [];
};

/**
 * Check if a status transition is valid
 * @param currentStatus - The current status
 * @param newStatus - The target status
 * @returns True if the transition is valid, false otherwise
 */
export const isValidStatusTransition = (
  currentStatus: MissionStatus,
  newStatus: MissionStatus
): boolean => {
  const validTransitions = getValidStatusTransitions(currentStatus);
  return validTransitions.includes(newStatus);
};

